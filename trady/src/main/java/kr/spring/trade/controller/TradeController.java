package kr.spring.trade.controller;

import kr.spring.trade.vo.TradeVO;
import kr.spring.trade.service.TradeService;
import kr.spring.item.service.ItemService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.Collections;
import java.util.List;

/**
 * 거래 내역(TRADE) 조회 API — 마이페이지 "거래 내역" 화면에서 사용 예정
 */
@Controller
@RequiredArgsConstructor
public class TradeController {

    private final TradeService tradeService;
    private final ItemService itemService;

    @GetMapping("/api/trades/mine")
    @ResponseBody
    public List<TradeVO> apiMine(Principal principal) {
        if (principal == null) return Collections.emptyList();
        Long myNum = itemService.findUserNumById(principal.getName());
        if (myNum == null) return Collections.emptyList();
        return tradeService.mine(myNum);
    }
}
