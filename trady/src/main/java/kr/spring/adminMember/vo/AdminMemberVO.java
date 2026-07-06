package kr.spring.adminMember.vo;

import lombok.Data;

// 💡 @Data: 롬복(Lombok)이 Getter, Setter, 기본 생성자, toString 등을 전부 자동으로 만들어줌!
@Data
public class AdminMemberVO {

	// =========================================================
	// 1. [DB 매핑 필드] USERS 테이블의 실제 컬럼과 1:1 대응
	// =========================================================

	// -- [기본 식별 및 계정 정보] --
	private int userNum;         // [PK] 회원 고유번호 (시퀀스)
	private String userId;       // [UNIQUE] 로그인 아이디
	private String password;     // 암호화된 비밀번호
	private String userName;     // 사용자 실명
	private String nickname;     // [UNIQUE] 활동 닉네임
	private String email;        // [UNIQUE] 이메일 주소
	private String phone;        // [UNIQUE] 휴대폰 번호

	// -- [주소 및 부가 정보] (가입 시 필수가 아닐 수 있는 Null 허용 값들) --
	private String photo;        // 프로필 사진 파일 경로
	private String address1;     // 기본 주소
	private String address2;     // 상세 주소
	private String region;       // 활동 지역명 (예: 서울, 경기 등)

	// -- [상태 및 권한] --
	private String role;         // 권한 (일반:'ROLE_USER', 관리자:'ROLE_ADMIN')
	private int status;          // 상태 (1:정상, 2:정지, 9:탈퇴)

	// -- [숫자 및 날짜] --
	private double point;        // 보유 포인트 (또는 평점 등)
	private String createdAt;    // 가입 일시 (화면 출력용이므로 String 포맷 사용)


	// =========================================================
	// 2. [커스텀 DTO 필드] 화면(View) ↔ 서버 간 데이터 전송용
	// =========================================================
	// 💡 이 필드들은 DB의 USERS 테이블 컬럼에는 존재하지 않지만,
	// 관리자 기능(통계 조회, 제재 처리 등)을 원활하게 하기 위해 추가된 핵심 데이터들임.

	// -- [통계 요약 데이터] (상세 조회 시 JOIN이나 서브쿼리로 값을 채워 넣음) --
	private int reportCount;       // 누적 신고 당한 총 횟수
	private int buyCount;          // 구매 완료 횟수 (거래내역 요약)
	private int sellCount;         // 판매 완료 횟수 (거래내역 요약)
	
	// -- [관리자 액션 데이터] (HTML Form에서 관리자가 입력한 값을 서버로 받아옴) --
	private String suspendReason;  // 입력받은 '정지(제재) 사유'
	private int suspendDays;       // 선택한 '정지 기간' (예: 7, 15, 30 -> 이후 DB 날짜 계산에 활용)
	private String withdrawReason; // 입력받은 '강제 탈퇴 사유'

}