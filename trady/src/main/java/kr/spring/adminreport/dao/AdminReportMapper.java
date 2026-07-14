package kr.spring.adminreport.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import kr.spring.adminreport.vo.AdminReportVO;

@Mapper
public interface AdminReportMapper {

	// ★ 검색과 페이징을 위해 Map을 받는 이 메서드 하나만 있으면 돼!
	List<AdminReportVO> selectUnprocessedReportList(Map<String, Object> map);

	// 전체 데이터 개수를 가져오는 메서드
	int selectRowCount(Map<String, Object> map);

	// ★ [신규 추가] 신고 상태 및 처리 메모 업데이트
	void updateReportStatus(AdminReportVO adminReportVO); 	
}