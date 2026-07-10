package kr.spring.adminreport.dao;

import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import kr.spring.adminreport.vo.AdminReportVO;

@Mapper
public interface AdminReportMapper {
	// 미처리 신고 목록 조회
	List<AdminReportVO> selectUnprocessedReportList();
} 