package kr.spring.recommend.controller;

import java.security.Principal;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.item.service.ItemService;
import kr.spring.recommend.service.RecommendService;
import lombok.RequiredArgsConstructor;

/**
 * AI 추천 (상품 상세 · 마이페이지에 보여 주는 거래 데이터 기반 분석)
 */
@Controller
@RequiredArgsConstructor
public class RecommendController {

    private final RecommendService recommendService;
    private final ItemService itemService;

    /** 상품 상세: 판매자 신뢰도(구매자에게만) + 평균가 대비 가격 */
    @GetMapping("/api/items/{itemNum}/ai")
    @ResponseBody
    public Map<String, Object> itemAdvice(@PathVariable Long itemNum, Principal principal) {
        Long viewerNum = principal == null ? null : itemService.findUserNumById(principal.getName());
        return recommendService.itemAdvice(itemNum, viewerNum);
    }

    /** 마이페이지: 판매 · 구매 수와 판매 중인 물건의 평균 대비 가격 */
    @GetMapping("/api/mypage/ai")
    @ResponseBody
    public ResponseEntity<?> myAdvice(Principal principal) {
        Long userNum = principal == null ? null : itemService.findUserNumById(principal.getName());
        if (userNum == null) {
            return ResponseEntity.status(401).body(Map.of("ok", false));
        }
        return ResponseEntity.ok(recommendService.myAdvice(userNum));
    }
}
