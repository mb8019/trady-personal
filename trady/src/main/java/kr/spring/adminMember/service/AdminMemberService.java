package kr.spring.adminMember.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.adminMember.dao.AdminMemberMapper;
import kr.spring.adminMember.vo.AdminMemberVO;
import lombok.RequiredArgsConstructor;

// 💡 @Transactional: 데이터 수정/입력 시 여러 테이블(USERS, SUSPENSIONS 등)을 건드려야 하므로 필수!
@Transactional
@Service
@RequiredArgsConstructor // 롬복을 사용해 생성자 주입 방식으로 변경 (권장)
public class AdminMemberService {

	private final AdminMemberMapper mapper;

	// =========================================================
	// 1. 회원 목록 조회 (상태 + 검색 + 페이징)
	// =========================================================
	
	// 전체 회원 수 (상태 필터 추가)
	public int getTotalCount(Integer status, String searchType, String keyword) {
		return mapper.countTotalMembers(status, searchType, keyword);
	}

	// 회원 목록 리스트 (상태 필터 추가)
	public List<AdminMemberVO> getMemberList(Integer status, String searchType, String keyword, int startRow, int endRow) {
		return mapper.findAllMembers(status, searchType, keyword, startRow, endRow);
	}

	// =========================================================
	// 2. 회원 상세 조회
	// =========================================================
	
	// 상세 프로필 + 거래 요약 + 신고 이력 (Mapper에서 서브쿼리로 한 번에 가져옴)
	public AdminMemberVO getMemberDetail(int userNum) {
		return mapper.getMemberDetail(userNum);
	}

	// =========================================================
	// 3. 회원 제재 및 탈퇴 (상태 변경 + 이력 저장)
	// =========================================================

	// 정지 처리: 상태 변경 + 정지 이력 저장
	public void suspendMember(AdminMemberVO vo) {
		// 1. 상태 변경 (2: 정지)
		mapper.updateStatus(vo.getUserNum(), 2);
		// 2. 사유 및 기간 이력 저장
		mapper.insertSuspendHistory(vo);
	}

	// 탈퇴 처리: 상태 변경 + 탈퇴 이력 저장
	public void withdrawMember(AdminMemberVO vo) {
		// 1. 상태 변경 (9: 탈퇴)
		mapper.updateStatus(vo.getUserNum(), 9);
		// 2. 탈퇴 사유 이력 저장
		mapper.insertWithdrawHistory(vo);
	}
    
    // 단순 상태 복구용 메서드 (필요시 사용)
    public void activateMember(int userNum) {
        mapper.updateStatus(userNum, 1); // 1: 정상
    }
}