package kr.spring.adminmember.service;

import java.util.List;
import kr.spring.adminmember.dao.AdminMemberMapper;
import kr.spring.adminmember.vo.AdminMemberVO;
import kr.spring.adminsanctions.vo.AdminSanctionVO;
import kr.spring.adminmember.vo.AdminMemberSearchVO;
import kr.spring.util.PagingUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AdminMemberService {

	private final AdminMemberMapper adminMemberMapper;

	public int getMemberCount(AdminMemberSearchVO searchVO) {
		if (searchVO == null) {
			searchVO = new AdminMemberSearchVO();
		}
		return adminMemberMapper.selectMemberCount(searchVO);
	}

	public List<AdminMemberVO> getMemberList(AdminMemberSearchVO searchVO, PagingUtil pagingUtil) {
		if (searchVO == null) {
			searchVO = new AdminMemberSearchVO();
		}
		return adminMemberMapper.selectMemberList(searchVO, pagingUtil);
	}

	// ==========================================
	// ★ 최신 버전: 선택한 회원들의 상태 일괄 변경 및 [모든] 제재 이력 저장
	// ==========================================
	@Transactional
	public void updateMemberStatus(List<Integer> userNums, int status, int suspendDays, String reason, Long adminNum) {

		// 방어 로직: 체크된 회원이 없으면 종료
		if (userNums == null || userNums.isEmpty()) {
			return;
		}

		// 1. [USERS 테이블] 상태 일괄 업데이트 (파라미터 2개만 넘김)
		adminMemberMapper.updateMemberStatus(userNums, status);

		// 진행 중이던 정지는 지금 끝난 것으로 기록 (복구 · 재정지 후에도 예전 정지 기간 때문에 자동 복구가 늦어지지 않도록)
		adminMemberMapper.closeOpenSuspensions(userNums);

		// 2. [SANCTIONS 테이블] 이력 기록용 액션 이름 만들기
		// 삼항 연산자를 써서 status 값에 따라 이름을 딱딱 정해줌!
		String statusName = (status == 1) ? "정상복구" : (status == 2) ? "정지" : "강제탈퇴";

		// 3. [SANCTIONS 테이블] 정지/탈퇴/복구 '무조건' 이력 남기기 (if문 삭제됨!)
		for (int userNum : userNums) {
			// 파라미터 5개 꽉꽉 채워서 매퍼로 토스!
			adminMemberMapper.insertStatusHistory(userNum, suspendDays, reason, status, statusName, adminNum);
		}
	}

	// ==========================================
	// ★ 추가됨: 회원 상세 정보 조회 (컨트롤러로 데이터 전달)
	// ==========================================
	public AdminMemberVO getMemberDetail(int userNum) {
		return adminMemberMapper.selectMemberDetail(userNum);
	}

	public List<AdminSanctionVO> getSanctionHistory(int userNum) {
		return adminMemberMapper.selectSanctionHistory(userNum);
	}

	@Transactional
	public int autoRestoreStatus() {
		return adminMemberMapper.autoRestoreStatus();
	}
}