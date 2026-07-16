package kr.spring.faq.service;

import java.util.List;

import kr.spring.faq.vo.AdminFaqVO;

public interface FaqService {

    // FAQ 목록
    List<AdminFaqVO> selectFaqList(AdminFaqVO faqVO);

    // FAQ 개수
    int selectFaqCount(AdminFaqVO faqVO);

    // FAQ 한 건 조회
    AdminFaqVO selectFaq(Long faqId);

    // FAQ 등록
    void insertFaq(AdminFaqVO faqVO);

    // FAQ 수정
    void updateFaq(AdminFaqVO faqVO);

    // FAQ 삭제
    void deleteFaq(Long faqId);
}