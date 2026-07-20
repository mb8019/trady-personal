package kr.spring.admininquiry.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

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

        model.addAttribute("inquiry",
                adminInquiryService.selectInquiry(inqNum));

        return "thviews/admin/adminInquiryDetail";
    }

    // =========================
    // 답변 등록
    // =========================
    @PostMapping("/reply")
    public String reply(AdminInquiryVO inquiryVO) {

        adminInquiryService.updateReply(inquiryVO);

        return "redirect:/admin/inquiry/detail?inqNum="
                + inquiryVO.getInqNum();
    }

    // =========================
    // 문의 삭제
    // =========================
    @GetMapping("/delete")
    public String delete(@RequestParam Long inqNum) {

        adminInquiryService.deleteInquiry(inqNum);

        return "redirect:/admin/inquiry/list";
    }

}