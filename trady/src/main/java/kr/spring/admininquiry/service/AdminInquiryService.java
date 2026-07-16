package kr.spring.admininquiry.service;

import java.util.List;

import kr.spring.admininquiry.vo.AdminInquiryVO;

public interface AdminInquiryService {

    // 문의 목록
    List<AdminInquiryVO> selectInquiryList(AdminInquiryVO inquiry);

    // 문의 개수
    int selectRowCount(AdminInquiryVO inquiry);

    // 문의 상세
    AdminInquiryVO selectInquiry(Long inqNum);

    // 답변 등록
    void updateReply(AdminInquiryVO inquiry);

    // 문의 삭제
    void deleteInquiry(Long inqNum);
}