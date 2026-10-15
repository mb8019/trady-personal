package kr.spring.review.controller;

import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.bannedword.service.BannedWordService;
import kr.spring.notification.service.NotificationService;
import kr.spring.review.service.ReviewService;
import kr.spring.review.vo.ReviewVO;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;
    private final NotificationService notificationService;
    private final BannedWordService bannedWordService;

    // 화면 파일(review-list · review-write)이 없어 500이 나던 주소: 후기를 실제로 보는 곳 · 쓰는 곳으로 연결
    @GetMapping("/review-list.html")
    public String list() {
        return "redirect:/mypage.html?tab=reviews";
    }

    @GetMapping("/review-write.html")
    public String write() {
        return "redirect:/chat.html";
    }

    @GetMapping("/api/reviews/received")
    @ResponseBody
    public List<ReviewVO> apiReceived(@RequestParam Long targetNum) {
        return reviewService.received(targetNum);
    }

    @PostMapping("/api/reviews")
    @ResponseBody
    public Map<String, Object> apiWrite(@RequestBody ReviewVO review, Principal principal) {
        Map<String, Object> res = new HashMap<>();

        if (principal == null) {
            res.put("ok", false);
            res.put("msg", "로그인이 필요합니다.");
            return res;
        }

        Long writerNum = reviewService.findUserNumById(principal.getName());
        if (writerNum == null) {
            res.put("ok", false);
            res.put("msg", "회원 정보를 찾을 수 없습니다.");
            return res;
        }
        if (review.getItemNum() == null || review.getContent() == null || review.getContent().trim().isEmpty()) {
            res.put("ok", false);
            res.put("msg", "상품과 후기 내용을 확인해 주세요.");
            return res;
        }

        String banned = bannedWordService.findBannedWord(review.getContent());
        if (banned != null) {
            res.put("ok", false);
            res.put("msg", BannedWordService.message(banned));
            return res;
        }

        try {
            // 대상 회원은 클라이언트 값이 아니라 거래 정보에서 계산한다.
            Long targetNum = reviewService.write(
                    review.getItemNum(), writerNum, review.getScore(), review.getContent().trim());
            if (targetNum == null) {
                res.put("ok", false);
                res.put("msg", "거래 완료 내역이 없거나 이미 후기를 작성했습니다.");
                return res;
            }

            // 알림 실패가 이미 저장된 후기를 실패로 표시하지 않게 한다.
            try {
                notificationService.notify(targetNum, "새 거래 후기", "/mypage.html?tab=reviews", "새로운 거래 후기가 등록되었습니다.");
            } catch (Exception ignored) {
                // 후기 등록 자체는 성공했으므로 알림 오류만 무시한다.
            }
            res.put("ok", true);
        } catch (Exception e) {
            res.put("ok", false);
            res.put("msg", "후기 등록 중 오류가 발생했습니다.");
        }
        return res;
    }
}
