package kr.spring.adminappeal.service;

import java.util.List;
import java.util.Map;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import kr.spring.adminappeal.dao.AdminAppealMapper;
import kr.spring.adminappeal.vo.AdminAppealVO;

@Service
@RequiredArgsConstructor
public class AdminAppealService {

	private final AdminAppealMapper adminAppealMapper;

	/**
	 * 1. 정지 회원의 이의 제기 목록 조회 (페이징, 검색, 상태 필터 적용)
	 */
	public List<AdminAppealVO> getAppealList(Map<String, Object> map) {
		return adminAppealMapper.selectAppealList(map);
	}

	/**
	 * 2. 페이징 처리를 위한 총 이의 제기 갯수 조회
	 */
	public int getAppealRowCount(Map<String, Object> map) {
		return adminAppealMapper.selectAppealRowCount(map);
	}

	/**
	 * 3. 이의 제기 검토 후 제재유지 혹은 해제 처리 및 관리자 답변 수정 (STATUS U)
	 */
	public int modifyAppealStatus(AdminAppealVO adminAppealVO) {
		return adminAppealMapper.updateAppealStatus(adminAppealVO);
	}
}