package kr.spring.faq.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import kr.spring.faq.vo.AdminFaqVO;

@Mapper
public interface FaqMapper {

    // FAQ 목록 조회
    List<AdminFaqVO> selectFaqList(AdminFaqVO faqVO);

    // 검색 조건에 해당하는 FAQ 개수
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