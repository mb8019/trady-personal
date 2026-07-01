package kr.spring.report.controller;

import kr.spring.report.vo.*;
import kr.spring.report.dao.*;
import kr.spring.report.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * 신고 컨트롤러
 */
@Controller
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @PostMapping("/api/reports")
    @ResponseBody
    public String apiReport(@RequestBody ReportVO report) {
        reportService.report(report);
        return "ok";
    }

    @GetMapping("/api/reports")
    @ResponseBody
    public List<ReportVO> apiList() {
        return reportService.list();   // 관리자용
    }
}
