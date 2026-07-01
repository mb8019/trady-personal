package kr.spring.review.controller;

import kr.spring.review.vo.*;
import kr.spring.review.dao.*;
import kr.spring.review.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * 거래 후기 컨트롤러
 */
@Controller
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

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
    public String apiWrite(@RequestBody ReviewVO review) {
        reviewService.write(review);
        return "ok";
    }
}
