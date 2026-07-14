package kr.spring.adminsanctions.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.adminsanctions.dao.AdminSanctionsMapper;
import kr.spring.adminsanctions.vo.AdminSanctionVO;

// 1. 스프링에게 "이 클래스는 비즈니스 로직을 처리하는 서비스 계층이야!"라고 알려줌
@Service
// 2. 에러 나면 DB 롤백시켜주는 안전장치
@Transactional
public class AdminSanctionsService {

	// 3. 매퍼(DAO) 객체를 스프링이 알아서 주입(가져오게) 해줌
	@Autowired
	private AdminSanctionsMapper adminSanctionsMapper;

	/**
	 * [페이징용] 현재 제재 중인 회원 총 인원수 카운트
	 */
	public int getActiveSanctionCount(Map<String, Object> map) {
		return adminSanctionsMapper.selectActiveSanctionCount(map);
	}

	/**
	 * 현재 제재 중인 회원 목록 조회
	 */
	public List<AdminSanctionVO> getActiveSanctionList(Map<String, Object> map) {
		return adminSanctionsMapper.selectActiveSanctionList(map);
	}

	/**
	 * 특정 회원의 전체 제재 이력 조회 (모달창용)
	 */
	public List<AdminSanctionVO> getSanctionHistory(int userNum) {
		return adminSanctionsMapper.selectSanctionHistory(userNum);
	}
}