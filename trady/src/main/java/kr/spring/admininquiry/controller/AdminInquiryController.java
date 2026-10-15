package kr.spring.admininquiry.controller;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import kr.spring.admininquiry.service.AdminInquiryService;
import kr.spring.admininquiry.vo.AdminInquiryVO;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("/admin/inquiry")
public class AdminInquiryController {

    private final AdminInquiryService adminInquiryService;

    // =========================
    // 문의 목록
    // =========================
    @GetMapping("/list")
    public String inquiryList(AdminInquiryVO inquiryVO, Model model) {

        model.addAttribute("count",
                adminInquiryService.selectRowCount(inquiryVO));

        model.addAttribute("list",
                adminInquiryService.selectInquiryList(inquiryVO));

        return "thviews/admin/adminInquiry";
    }

    // =========================
    // 문의 상세
    // =========================
    @GetMapping("/detail")
    public String inquiryDetail(@RequestParam Long inqNum,
                                Model model) {

        AdminInquiryVO inquiry = adminInquiryService.selectInquiry(inqNum);
        if (inquiry == null) {
            // 없는(삭제된) 문의: 화면 오류(500) 대신 404
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        model.addAttribute("inquiry", inquiry);

        return "thviews/admin/adminInquiryDetail";
    }

    // =========================
    // 답변 등록
    // =========================
    @PostMapping("/reply")
    public String reply(AdminInquiryVO inquiryVO) {

        // 빈 답변으로 '답변 완료' 처리되지 않도록 내용이 있을 때만 저장
        if (inquiryVO.getReplyContent() != null && !inquiryVO.getReplyContent().isBlank()) {
            adminInquiryService.updateReply(inquiryVO);
        }

        return "redirect:/admin/inquiry/detail?inqNum="
                + inquiryVO.getInqNum();
    }

    // =========================
    // 문의 삭제
    // =========================
    // 링크(GET)로 지우면 다른 사이트의 이미지 주소 등으로도 삭제될 수 있어 POST + CSRF 토큰으로만 처리
    @PostMapping("/delete")
    public String delete(@RequestParam Long inqNum) {

        adminInquiryService.deleteInquiry(inqNum);

        return "redirect:/admin/inquiry/list";
    }

}