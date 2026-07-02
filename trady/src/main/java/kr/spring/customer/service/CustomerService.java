package kr.spring.customer.service;

import kr.spring.customer.vo.*;
import kr.spring.customer.dao.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

/**
 * 고객센터 서비스 — 공지사항 / FAQ / 1:1 문의
 */
@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerMapper customerMapper;

    /* ===== 공지사항 ===== */
    public List<NoticeVO> notices() {
        return customerMapper.findNotices();
    }

    @Transactional
    public NoticeVO notice(Long boardNum) {
        customerMapper.increaseNoticeView(boardNum);
        return customerMapper.findNotice(boardNum);
    }

    /* ===== FAQ ===== */
    public List<FaqVO> faqs(String category) {
        return customerMapper.findFaqs(category);
    }

    /* ===== 1:1 문의 ===== */
    public List<InquiryVO> inquiries(Long userNum) {
        return customerMapper.findInquiries(userNum);
    }

    public InquiryVO inquiry(Long inqNum) {
        return customerMapper.findInquiry(inqNum);
    }

    public void writeInquiry(InquiryVO inquiry) {
        customerMapper.insertInquiry(inquiry);
    }

    public void answerInquiry(InquiryVO inquiry) {
        customerMapper.answerInquiry(inquiry);
    }

    public void removeInquiry(Long inqNum) {
        customerMapper.deleteInquiry(inqNum);
    }
}
