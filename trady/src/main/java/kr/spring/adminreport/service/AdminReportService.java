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

	// ★ 1. 메소드명 변경 (getReportList) 및 Mapper 바뀐 이름 호출
	public List<AdminReportVO> getReportList(Map<String, Object> map) {
		return adminReportMapper.selectReportList(map); 
	}

	// 전체 개수 조회 (이건 그대로 유지)
	public int getRowCount(Map<String, Object> map) {
		return adminReportMapper.selectRowCount(map);
	}

	// ★ 2. 리턴 타입 int로 변경 및 Mapper 호출
	public int modifyReportStatus(AdminReportVO adminReportVO) {
		return adminReportMapper.updateReportStatus(adminReportVO);
	}
}