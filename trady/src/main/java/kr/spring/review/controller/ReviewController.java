package kr.spring.review.controller;

import kr.spring.review.service.ReviewService;
import kr.spring.review.vo.ReviewVO;
import kr.spring.item.service.ItemService;
import kr.spring.notification.service.NotificationService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;
    private final ItemService itemService;   // 로그인 사용자의 실제 USER_NUM 조회용 (기존 방식과 동일)
    private final NotificationService notificationService;

    private Long myNum(Principal principal) {
        if (principal == null) return null;
        return itemService.findUserNumById(principal.getName());
    }

    /** 내가 받은 후기 */
    @GetMapping("/api/reviews/mine")
    @ResponseBody
    public List<ReviewVO> apiMine(Principal principal) {
        Long userNum = myNum(principal);
        if (userNum == null) return Collections.emptyList();
        return reviewService.received(userNum);
    }

    /** 후기를 아직 안 남긴, 내가 참여한 완료된 거래 목록 */
    @GetMapping("/api/reviews/writable")
    @ResponseBody
    public List<ReviewVO> apiWritable(Principal principal) {
        Long userNum = myNum(principal);
        if (userNum == null) return Collections.emptyList();
        return reviewService.writable(userNum);
    }

    /** 후기 작성 — 상대(target)는 서버가 그 거래(TRADE)에서 직접 계산 (클라이언트 값 신뢰 안 함) */
    @PostMapping("/api/reviews")
    @ResponseBody
    public Map<String, Object> apiWrite(@RequestBody Map<String, Object> body, Principal principal) {
        Map<String, Object> res = new HashMap<>();
        Long userNum = myNum(principal);
        if (userNum == null) { res.put("ok", false); res.put("msg", "로그인이 필요합니다."); return res; }

        Long itemNum = body.get("itemNum") == null ? null : Long.valueOf(String.valueOf(body.get("itemNum")));
        int score = body.get("score") == null ? 5 : Integer.parseInt(String.valueOf(body.get("score")));
        String content = String.valueOf(body.getOrDefault("content", "")).trim();
        if (itemNum == null || content.isEmpty()) { res.put("ok", false); res.put("msg", "내용을 입력해 주세요."); return res; }

        Long target = reviewService.write(itemNum, userNum, score, content);
        res.put("ok", target != null);
        if (target == null) { res.put("msg", "이 거래의 상대방에게만, 한 번만 후기를 남길 수 있습니다."); return res; }
        notificationService.notify(target, "새 후기 도착", "/mypage?tab=reviews", "거래 후기가 도착했어요.");
        return res;
    }
}
