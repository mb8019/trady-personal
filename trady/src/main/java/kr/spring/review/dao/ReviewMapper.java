package kr.spring.review.dao;

import kr.spring.review.vo.ReviewVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface ReviewMapper {
    /** 내가 받은 후기 (TARGET_NUM = 나) */
    List<ReviewVO> findReceived(@Param("userNum") Long userNum);

    /** 내가 참여한 완료된 거래 중 아직 상대방에게 후기를 안 남긴 거래 목록
     *  (TRADE.STATUS=1 이고, 나=SELLER_NUM 또는 BUYER_NUM 이고, REVIEWS 에 내가 쓴 행이 없는 ITEM_NUM) */
    List<ReviewVO> findWritable(@Param("userNum") Long userNum);

    /** 이 거래(itemNum)에 내가 이미 후기를 남겼는지 */
    int countMyReview(@Param("itemNum") Long itemNum, @Param("writerNum") Long writerNum);

    /** 이 거래(itemNum)에서 writerNum 의 상대방(TARGET) USER_NUM 조회 — 서버가 직접 계산(클라이언트 값 안 믿음) */
    Long findCounterpart(@Param("itemNum") Long itemNum, @Param("writerNum") Long writerNum);

    int insert(ReviewVO review);

	Long findUserNumById(String id);
}
