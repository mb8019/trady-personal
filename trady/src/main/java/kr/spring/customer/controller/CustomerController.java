package kr.spring.customer.controller;

import kr.spring.customer.vo.*;
import kr.spring.customer.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

/**
 * 고객센터 컨트롤러 — 공지사항 / 자주 묻는 질문(FAQ) / 1:1 문의
 */
@Controller
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerService customerService;

    /* ===== 화면 ===== */
    @GetMapping("/notice-list.html")
    public String noticeList() { return "thviews/customer/notice-list"; }

    @GetMapping("/faq-list.html")
    public String faqList() { return "thviews/customer/faq-list"; }

    // 1:1 문의는 로그인 사용자만 이용 — 직접 URL 접근까지 서버에서 최종 차단
    @GetMapping("/inquiry-list.html")
    public String inquiryList(Principal principal) {
        if (principal == null) return "redirect:/member/login";
        return "thviews/customer/inquiry-list";
    }

    @GetMapping("/inquiry-write.html")
    public String inquiryWrite(Principal principal) {
        if (principal == null) return "redirect:/member/login";
        return "thviews/customer/inquiry-write";
    }

    @GetMapping("/inquiry-detail.html")
    public String inquiryDetail(Principal principal) {
        if (principal == null) return "redirect:/member/login";
        return "thviews/customer/inquiry-detail";
    }

    /* ===== 데이터 API ===== */

    // 공지사항
    @GetMapping("/api/notices")
    @ResponseBody
    public List<NoticeVO> apiNotices() { return customerService.notices(); }

    @GetMapping("/api/notices/{boardNum}")
    @ResponseBody
    public NoticeVO apiNotice(@PathVariable Long boardNum) { return customerService.notice(boardNum); }

    // FAQ
    @GetMapping("/api/faqs")
    @ResponseBody
    public List<FaqVO> apiFaqs(@RequestParam(required = false) String category) {
        return customerService.faqs(category);
    }

    // 1:1 문의
    @GetMapping("/api/inquiries")
    @ResponseBody
    public List<InquiryVO> apiInquiries(@RequestParam(required = false) Long userNum) {
        return customerService.inquiries(userNum);
    }

    @GetMapping("/api/inquiries/{inqNum}")
    @ResponseBody
    public InquiryVO apiInquiry(@PathVariable Long inqNum) {
        return customerService.inquiry(inqNum);
    }

    @PostMapping("/api/inquiries")
    @ResponseBody
    public String apiWriteInquiry(@RequestBody InquiryVO inquiry) {
        customerService.writeInquiry(inquiry);
        return "ok";
    }

    @DeleteMapping("/api/inquiries/{inqNum}")
    @ResponseBody
    public String apiDeleteInquiry(@PathVariable Long inqNum) {
        customerService.removeInquiry(inqNum);
        return "ok";
    }
}
