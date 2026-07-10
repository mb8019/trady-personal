package kr.spring.adminreport.controller;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import kr.spring.adminreport.service.AdminReportService;
import kr.spring.adminreport.vo.AdminReportVO;

@Controller
@RequiredArgsConstructor
public class AdminReportController {

    private final AdminReportService adminReportService;

    // 미처리 신고 목록 페이지 이동
    @GetMapping("/admin/report/unprocessed")
    public String unprocessedList(Model model) {
        
        List<AdminReportVO> list = adminReportService.getUnprocessedReportList();
        model.addAttribute("list", list);
        
        // 이동할 HTML 경로 (알맞게 수정해서 쓰셈)
        return "thviews/admin/adminReport"; 
    }
}