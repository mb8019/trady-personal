package kr.spring.customer.dao;

import kr.spring.customer.vo.*;
import kr.spring.faq.vo.AdminFaqVO;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface CustomerMapper {

    // 공지사항 목록
    List<NoticeVO> findNotices();
	NoticeVO findNotice(Long noticeNum);
	int increaseNoticeHit(Long noticeNum);

    /* ===== FAQ ===== */
    List<AdminFaqVO> selectFaqList();
   

    /* ===== 1:1 문의 (INQUIRIES) ===== */
    List<InquiryVO> findInquiries(@Param("userNum") Long userNum);
    InquiryVO findInquiry(Long inqNum);
    int insertInquiry(InquiryVO inquiry);
    int answerInquiry(InquiryVO inquiry);   // 관리자 답변
    int deleteInquiry(Long inqNum);
}
