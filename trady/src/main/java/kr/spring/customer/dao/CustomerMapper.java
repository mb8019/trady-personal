package kr.spring.customer.dao;

import kr.spring.customer.vo.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface CustomerMapper {

    /* ===== 공지사항 (BOARDS: TYPE='NOTICE') ===== */
    List<NoticeVO> findNotices();
    NoticeVO findNotice(Long boardNum);
    int increaseNoticeView(Long boardNum);

    /* ===== FAQ ===== */
    List<FaqVO> findFaqs(@Param("category") String category);

    /* ===== 1:1 문의 (INQUIRIES) ===== */
    List<InquiryVO> findInquiries(@Param("userNum") Long userNum);
    InquiryVO findInquiry(Long inqNum);
    int insertInquiry(InquiryVO inquiry);
    int answerInquiry(InquiryVO inquiry);   // 관리자 답변
    int deleteInquiry(Long inqNum);
}
