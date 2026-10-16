package kr.spring.recommend.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import kr.spring.recommend.vo.RecommendItemVO;
import kr.spring.recommend.vo.RecommendSellerVO;

@Mapper
public interface RecommendMapper {

    // 상품 한 개 (삭제 · 숨김 상품은 null)
    RecommendItemVO selectItem(Long itemNum);

    // 같은 대분류의 비교 대상 상품 (판매중 · 예약중 · 거래완료, 삭제 · 숨김 제외)
    List<RecommendItemVO> selectSameGroup(Long topCateNum);

    // 회원의 가입일 · 거래 완료(판매/구매) 수
    RecommendSellerVO selectMemberStats(Long userNum);

    // 내가 지금 판매 중인 상품 (판매중 · 예약중)
    List<RecommendItemVO> selectOnSale(@Param("userNum") Long userNum);
}
