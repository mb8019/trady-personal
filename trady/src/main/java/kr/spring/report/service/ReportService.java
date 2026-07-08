package kr.spring.report.service;

import kr.spring.report.vo.*;
import kr.spring.report.dao.*;
import kr.spring.report.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * 신고 서비스
 */
@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportMapper reportMapper;

    public List<ReportVO> list() {
        return reportMapper.findAll();
    }

    public ReportVO get(Long reportNum) {
        return reportMapper.findByNum(reportNum);
    }

    public void report(ReportVO report) {
        reportMapper.insert(report);
    }

    public void process(Long reportNum) {
        reportMapper.updateStatus(reportNum, 1);   // 처리완료
    }

    public Long findUserNumById(String userId) {
        return reportMapper.findUserNumById(userId);
    }
}
