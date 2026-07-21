package kr.spring.customer.service;

import java.util.List;

import kr.spring.customer.vo.FaqVO;
import kr.spring.customer.vo.InquiryVO;
import kr.spring.customer.vo.NoticeVO;
import kr.spring.faq.vo.AdminFaqVO;

public interface CustomerService {

    /* ===== 공지사항 ===== */

	 // 공지사항 목록
    List<NoticeVO> findNotices();
	NoticeVO findNotice(Long noticeNum);
	int increaseNoticeHit(Long noticeNum);



    /* ===== FAQ ===== */

  
    List<AdminFaqVO> selectFaqList();

    /* ===== 1:1 문의 ===== */

    // 내 문의 목록
    List<InquiryVO> findInquiries(Long userNum);

    // 문의 상세
    InquiryVO findInquiry(Long inqNum);

    // 문의 등록
    int insertInquiry(InquiryVO inquiry);

    // 문의 삭제
    int deleteInquiry(Long inqNum);
}