package kr.spring.adminreport.service;

import java.util.List;
import java.util.Map;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import kr.spring.adminreport.dao.AdminReportMapper;
import kr.spring.adminreport.vo.AdminReportVO;

@Service
@RequiredArgsConstructor
public class AdminReportService {

	private final AdminReportMapper adminReportMapper;

	// ★ 파라미터 없는 메서드는 삭제하고, Map을 받는 이 메서드만 유지!
	public List<AdminReportVO> getUnprocessedReportList(Map<String, Object> map) {
		return adminReportMapper.selectUnprocessedReportList(map);
	}

	// 전체 개수 조회
	public int getRowCount(Map<String, Object> map) {
		return adminReportMapper.selectRowCount(map);
	}

	// 기존 코드 아래에 추가
	public void modifyReportStatus(AdminReportVO adminReportVO) {
		adminReportMapper.updateReportStatus(adminReportVO);
	}
}