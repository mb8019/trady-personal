package kr.spring.trade.service;

import kr.spring.trade.vo.TradeVO;
import kr.spring.trade.dao.TradeMapper;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TradeService {

    private final TradeMapper tradeMapper;

    public void upsert(Long itemNum, Long sellerNum, Long buyerNum, int status) {
        tradeMapper.upsert(itemNum, sellerNum, buyerNum, status);
    }

    public List<TradeVO> mine(Long userNum) {
        return tradeMapper.findMine(userNum);
    }
}
