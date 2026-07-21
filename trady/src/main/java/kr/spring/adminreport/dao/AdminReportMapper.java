package kr.spring.adminreport.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import kr.spring.adminreport.vo.AdminReportVO;

@Mapper
public interface AdminReportMapper {

	// ★ 1. 메소드 이름 변경 (XML의 select id 와 완벽히 일치시킴)
	List<AdminReportVO> selectReportList(Map<String, Object> map);

	// 전체 데이터 개수를 가져오는 메서드
	int selectRowCount(Map<String, Object> map);

	// ★ 2. 리턴 타입 변경 (void -> int)
	// (업데이트 성공 시 1, 실패 시 0을 반환하도록 설계하는 게 정석)
	int updateReportStatus(AdminReportVO adminReportVO);
}