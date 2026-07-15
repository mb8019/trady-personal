package kr.spring.faq.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.faq.dao.FaqMapper;
import kr.spring.faq.vo.AdminFaqVO;
import lombok.RequiredArgsConstructor;  

@Service
@RequiredArgsConstructor
@Transactional
public class FaqServiceImpl implements FaqService {

    private final FaqMapper faqMapper;

    /*
     * FAQ 목록 조회
     */
    @Override
    @Transactional(readOnly = true)
    public List<AdminFaqVO> selectFaqList(AdminFaqVO faqVO) {
        return faqMapper.selectFaqList(faqVO);
    }

    /*
     * FAQ 개수 조회
     */
    @Override
    @Transactional(readOnly = true)
    public int selectFaqCount(AdminFaqVO faqVO) {
        return faqMapper.selectFaqCount(faqVO);
    }

    /*
     * FAQ 한 건 조회
     */
    @Override
    @Transactional(readOnly = true)
    public AdminFaqVO selectFaq(Long faqId) {
        return faqMapper.selectFaq(faqId);
    }

    /*
     * FAQ 등록
     */
    @Override
    public void insertFaq(AdminFaqVO faqVO) {
        faqMapper.insertFaq(faqVO);
    }

    /*
     * FAQ 수정
     */
    @Override
    public void updateFaq(AdminFaqVO faqVO) {
        faqMapper.updateFaq(faqVO);
    }

    /*
     * FAQ 삭제
     */
    @Override
    public void deleteFaq(Long faqId) {
        faqMapper.deleteFaq(faqId);
    }
}