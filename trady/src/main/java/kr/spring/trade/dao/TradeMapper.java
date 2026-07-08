package kr.spring.trade.dao;

import kr.spring.trade.vo.TradeVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface TradeMapper {
    /** 거래 완료 기록 upsert (이미 있으면 갱신, 없으면 추가) */
    int upsert(@Param("itemNum") Long itemNum, @Param("sellerNum") Long sellerNum,
               @Param("buyerNum") Long buyerNum, @Param("status") int status);

    /** 내 거래 내역 (구매 + 판매) */
    List<TradeVO> findMine(@Param("userNum") Long userNum);
}
