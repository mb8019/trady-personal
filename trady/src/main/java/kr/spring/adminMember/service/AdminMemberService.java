package kr.spring.adminMember.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.adminMember.dao.AdminMemberMapper;
import kr.spring.adminMember.vo.AdminMemberVO;

@Transactional
@Service
public class AdminMemberService {

	@Autowired
	private AdminMemberMapper mapper;

	// 1. 전체 회원 수 가져오기 (헤더의 8,256명 자리에 넣을 용도)
	public int getTotalCount() {
		return mapper.countTotalMembers();
	}

	// 2. 검색 조건이 포함된 회원 목록 가져오기
	// 컨트롤러에서 받아온 searchType과 keyword를 매퍼로 토스해줌
	public List<AdminMemberVO> getMemberList(String searchType, String keyword) {
		return mapper.findAllMembers(searchType, keyword);
	}

	// 3. 회원 상태 변경
	public void changeMemberStatus(int userNum, int status) {
		mapper.updateStatus(userNum, status);
	}
}