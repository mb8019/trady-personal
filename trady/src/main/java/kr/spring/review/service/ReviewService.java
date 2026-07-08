package kr.spring.review.service;

import kr.spring.review.vo.*;
import kr.spring.review.dao.*;
import kr.spring.review.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * 거래 후기 서비스
 */
@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewMapper reviewMapper;

    public List<ReviewVO> received(Long targetNum) {
        return reviewMapper.findByTarget(targetNum);
    }

    public List<ReviewVO> written(Long buyerNum) {
        return reviewMapper.findByWriter(buyerNum);
    }

    public void write(ReviewVO review) {
        reviewMapper.insert(review);
    }

    public void remove(Long reviewNum) {
        reviewMapper.softDelete(reviewNum);
    }

    public double avgScore(Long targetNum) {
        Double avg = reviewMapper.avgScore(targetNum);
        return avg == null ? 0d : avg;
    }

    public Long findUserNumById(String userId) {
        return reviewMapper.findUserNumById(userId);
    }
}
