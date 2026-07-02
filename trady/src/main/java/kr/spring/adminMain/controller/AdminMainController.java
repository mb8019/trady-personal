package kr.spring.adminMain.controller;

import kr.spring.adminMain.service.AdminMainService; // 💡 1. 임포트 추가!
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequiredArgsConstructor
public class AdminMainController {

    private final AdminMainService adminService; // 💡 2. 이게 인식되려면 위에서 임포트가 되어야 함

    @GetMapping("/adminMain")
    public String adminMain(Model model) {
        int pendingInquiryCount = adminService.getPendingInquiryCount();
        
        model.addAttribute("inquiryCount", pendingInquiryCount);
        
        return "thviews/admin/adminMain";
    }
}