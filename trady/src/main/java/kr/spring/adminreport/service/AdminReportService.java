package kr.spring.adminreport.service;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import kr.spring.adminreport.dao.AdminReportMapper;
import kr.spring.adminreport.vo.AdminReportVO;

@Service
@RequiredArgsConstructor
public class AdminReportService {

    private final AdminReportMapper adminReportMapper;

    public List<AdminReportVO> getUnprocessedReportList() {
        return adminReportMapper.selectUnprocessedReportList();
    }
}
