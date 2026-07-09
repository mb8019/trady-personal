package kr.spring.adminmember.dao;

import java.util.List;
import org.apache.ibatis.annotations.Param;

import kr.spring.adminmember.vo.AdminMemberVO;
import kr.spring.adminsanctions.vo.AdminSanctionVO;
import kr.spring.adminmember.vo.AdminMemberSearchVO;
import kr.spring.util.PagingUtil;

public interface AdminMemberMapper {

	// 1. 페이징 계산을 위한 전체/검색 회원 수 조회 (필수)
	int selectMemberCount(@Param("search") AdminMemberSearchVO searchVO);

	// 2. 회원 목록 조회
	List<AdminMemberVO> selectMemberList(@Param("search") AdminMemberSearchVO searchVO,
			@Param("page") PagingUtil pagingUtil);

	// ==========================================
	// 1. USERS 테이블: 상태 일괄 변경 (이제 status만 바꿈!)
	// ==========================================
	int updateMemberStatus(@Param("userNums") List<Integer> userNums, @Param("status") int status);

	// ==========================================
	// 2. SANCTIONS 테이블: 상태 변경 이력 통합 저장 (파라미터 2개 추가됨!)
	// ==========================================
	void insertStatusHistory(@Param("userNum") int userNum, @Param("suspendDays") int suspendDays,
			@Param("reason") String reason, @Param("status") int status, // ★ 추가됨: 상태값 (1, 2, 9)
			@Param("statusName") String statusName // ★ 추가됨: 액션 유형명 (정상복구, 정지, 강제탈퇴)
	);

	// ==========================================
	// ★ 추가됨: 회원 상세 정보 조회 (회원 번호로 1명만 딱 가져오기)
	// ==========================================
	AdminMemberVO selectMemberDetail(int userNum);

	// ==========================================
	// ★ 추가: 특정 회원의 제재 이력 목록 조회
	// ==========================================
	List<AdminSanctionVO> selectSanctionHistory(int userNum);

	// 스케줄러가 매일 새벽에 호출할 자동 복구 메서드
	int autoRestoreStatus();

	// ★ 추가됨: 최근 로그인 시간 업데이트
	void updateLastLogin(@Param("userId") String userId);
}