package kr.spring.adminsanctions.vo;

import lombok.Data;

@Data
public class AdminSanctionVO {
	// 1. DB (SANCTIONS) 테이블 기본 컬럼
	private int sancNum;      // SANC_NUM (PK)
	private int userNum;      // USER_NUM (회원 번호)
	private String reason;    // REASON (제재 사유)
	private Integer period;   // PERIOD (정지 기간, 일 - 영구제재 등 null 대비)
	private String startDate; // START_DATE (시작일 - TO_CHAR 변환)
	private String endDate;   // END_DATE (해제 예정일 - TO_CHAR 변환)
	private String createdAt; // CREATED_AT (처리일시 - TO_CHAR 변환)
	private String actionType;// ACTION_TYPE (제재 종류)
	
	// ★ [신규 추가] 방금 DB에 추가한 컬럼 매핑
	private Integer adminNum; // ADMIN_NUM (처리자 번호 - null 허용)
	private Integer reportNum;// REPORT_NUM (관련 신고 번호 - null 허용)

	// 2. 화면 출력용 조인(JOIN) 데이터
	private String userNickname;  // 피제재자 닉네임 (USERS 테이블 조인)
	private String adminNickname; // 처리자(관리자) 닉네임 (USERS 테이블 조인용)
}