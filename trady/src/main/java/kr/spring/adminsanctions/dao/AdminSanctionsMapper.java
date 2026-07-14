package kr.spring.adminsanctions.dao;

import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;

import kr.spring.adminsanctions.vo.AdminSanctionVO;

@Mapper
public interface AdminSanctionsMapper {

	// 1. [필수 추가] 현재 제재 중인 회원 총 인원수 (페이징 카운트용)
	int selectActiveSanctionCount(Map<String, Object> map);

	// 2. 현재 제재(정지) 중인 회원 목록 페이징 조회
	List<AdminSanctionVO> selectActiveSanctionList(Map<String, Object> map);

	// 3. 특정 회원의 전체 제재 이력 조회
	List<AdminSanctionVO> selectSanctionHistory(int userNum);

}