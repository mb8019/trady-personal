package kr.spring.review.service;

import kr.spring.review.dao.ReviewMapper;
import kr.spring.review.vo.ReviewVO;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewMapper reviewMapper;

    public List<ReviewVO> received(Long userNum) {
        return reviewMapper.findReceived(userNum);
    }

    public List<ReviewVO> writable(Long userNum) {
        return reviewMapper.findWritable(userNum);
    }
    public Long findUserNumById(String id){
        return reviewMapper.findUserNumById(id);
    }
    /**
     * 후기 작성 — itemNum 에서 writerNum 의 실제 거래 상대(target)를 서버가 계산해서 사용.
     * - 그 거래(TRADE)에 writerNum 이 판매자/구매자로 참여하지 않았으면 실패(null 상대 = 자기 자신 리뷰/무관한 거래 차단)
     * - 이미 그 거래에 후기를 남겼으면 실패(중복 방지)
     * @return 성공 시 후기 대상(target)의 USER_NUM, 실패 시 null
     */
    @Transactional
    public Long write(Long itemNum, Long writerNum, int score, String content) {
        Long target = reviewMapper.findCounterpart(itemNum, writerNum);
        if (target == null) return null;                 // 참여하지 않은 거래(= 자기 상품에 자기가 쓰는 것도 여기서 걸러짐)
        if (reviewMapper.countMyReview(itemNum, writerNum) > 0) return null;   // 중복 작성 방지

        ReviewVO r = new ReviewVO();
        r.setItemNum(itemNum);
        r.setBuyerNum(writerNum);
        r.setTargetNum(target);
        r.setScore(Math.max(1, Math.min(5, score)));
        r.setContent(content);
        reviewMapper.insert(r);
        return target;
    }
    
}
