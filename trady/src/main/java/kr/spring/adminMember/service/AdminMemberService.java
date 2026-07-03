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

	// 1. 전체 회원 수 가져오기
	// 💡 변경점: 이제 검색을 했을 때는 '검색된' 회원 수만 세야 하니까 파라미터 추가됨!
	public int getTotalCount(String searchType, String keyword) {
		return mapper.countTotalMembers(searchType, keyword);
	}

	// 2. 검색 조건 + 페이징 구간이 포함된 회원 목록 가져오기
	// 💡 변경점: 컨트롤러가 PagingUtil로 계산해 준 시작 번호(startRow)와 끝 번호(endRow)를 매퍼로 토스!
	public List<AdminMemberVO> getMemberList(String searchType, String keyword, int startRow, int endRow) {
		return mapper.findAllMembers(searchType, keyword, startRow, endRow);
	}

	// 3. 회원 상태 변경 (이건 건드릴 필요 없이 완벽!)
	public void changeMemberStatus(int userNum, int status) {
		mapper.updateStatus(userNum, status);
	}
}