package kr.spring.review.dao;

import kr.spring.review.vo.*;
import kr.spring.review.dao.*;
import kr.spring.review.service.*;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface ReviewMapper {
    List<ReviewVO> findByTarget(Long targetNum);  // 판매자가 받은 후기
    List<ReviewVO> findByWriter(Long buyerNum);   // 내가 쓴 후기
    int insert(ReviewVO review);
    int softDelete(Long reviewNum);
    Double avgScore(Long targetNum);              // 평점 평균

    // 등록 보조
    Long findUserNumById(@Param("userId") String userId);
}
