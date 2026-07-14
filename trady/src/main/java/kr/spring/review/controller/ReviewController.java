package kr.spring.review.controller;

import kr.spring.review.vo.*;
import kr.spring.review.dao.*;
import kr.spring.review.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 거래 후기 컨트롤러
 */
@Controller
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;
    private final kr.spring.notification.service.NotificationService notificationService;

    @GetMapping("/review-list.html")
    public String list() { return "thviews/member/review-list"; }

    @GetMapping("/review-write.html")
    public String write() { return "thviews/member/review-write"; }

    /* ===== 데이터 API ===== */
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
        // 작성자 = 로그인 사용자 (클라이언트 값 신뢰하지 않음)
        Long buyerNum = reviewService.findUserNumById(principal.getName());
        if (buyerNum == null) {
            res.put("ok", false);
            res.put("msg", "회원 정보를 찾을 수 없습니다.");
            return res;
        }
        // 본인에게는 후기 작성 불가
        if (review.getTargetNum() != null && review.getTargetNum().equals(buyerNum)) {
            res.put("ok", false);
            res.put("msg", "본인에게는 거래 후기를 작성할 수 없습니다.");
            return res;
        }
        review.setBuyerNum(buyerNum);
        reviewService.write(
        	    review.getItemNum(),
        	    buyerNum,
        	    review.getScore(),
        	    review.getContent()
        	);
        // 후기 대상자에게 "새 거래 후기" 알림 생성
        notificationService.notify(review.getTargetNum(), "새 거래 후기", "/mypage.html?tab=reviews", "새로운 거래 후기가 도착했어요.");
        res.put("ok", true);
        return res;
    }
}
