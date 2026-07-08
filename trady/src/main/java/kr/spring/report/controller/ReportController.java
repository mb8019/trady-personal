package kr.spring.report.controller;

import kr.spring.report.vo.*;
import kr.spring.report.dao.*;
import kr.spring.report.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 신고 컨트롤러 — 판매글 / 사용자 / 후기 / 게시글 신고
 */
@Controller
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @PostMapping("/api/reports")
    @ResponseBody
    public Map<String, Object> apiReport(@RequestBody ReportVO report, Principal principal) {
        Map<String, Object> res = new HashMap<>();
        if (principal == null) {
            res.put("ok", false);
            res.put("msg", "로그인이 필요합니다.");
            return res;
        }
        // 신고자 = 로그인 사용자 (클라이언트 값 신뢰하지 않음)
        Long userNum = reportService.findUserNumById(principal.getName());
        if (userNum == null) {
            res.put("ok", false);
            res.put("msg", "회원 정보를 찾을 수 없습니다.");
            return res;
        }
        report.setUserNum(userNum);
        // 신고 대상 표시명은 별도 컬럼이 없어 상세 내용 앞에 병합해 저장 (관리자 화면에서 확인용)
        if (report.getTargetName() != null && !report.getTargetName().isBlank()) {
            String prefix = "[대상: " + report.getTargetName() + "] ";
            report.setDetail(prefix + (report.getDetail() == null ? "" : report.getDetail()));
        }
        reportService.report(report);
        res.put("ok", true);
        return res;
    }

    @GetMapping("/api/reports")
    @ResponseBody
    public List<ReportVO> apiList() {
        return reportService.list();   // 관리자용
    }
}
