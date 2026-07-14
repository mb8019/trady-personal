package kr.spring.adminreport.vo;

import lombok.Data;

@Data
public class AdminReportVO {

	// ==========================================
	// 1. DB 테이블 (REPORTS) 기본 컬럼 매핑
	// ==========================================
	private int reportNum; // 신고 번호 (REPORT_NUM, PK)
	private String targetType; // 신고 대상 유형 (TARGET_TYPE - 예: USER, POST, REPLY 등)
	private int targetNum; // 신고 대상 식별 번호 (TARGET_NUM)
	private int userNum; // 신고자 회원 번호 (USER_NUM)
	private String reasonCode; // 신고 사유 코드 (REASON_CODE)
	private String detail; // 신고 상세 내용 (DETAIL)

	// ★ 주의: STATUS가 NUMBER가 아니라 VARCHAR2(20)으로 되어 있음! 그래서 String으로 받음
	private String status; // 처리 상태 (STATUS - 기본값 '0': 미처리)
	private String createdAt; // 신고 일시 (CREATED_AT - 쿼리에서 TO_CHAR로 문자열 변환 예정)
	private String image; // 첨부 이미지 파일명/경로 (IMAGE)
	
	// ★ 방금 추가한 관리자 처리 메모 컬럼!
	private String processMemo; // 처리 메모 (PROCESS_MEMO)

	// ==========================================
	// 2. 관리자 화면 출력용 추가 필드 (JOIN 데이터용)
	// ==========================================
	// DB REPORTS 테이블엔 없지만, 목록에 띄워주기 위해 USERS 테이블 등과 조인해서 가져올 데이터들
	private String reporterId; // 신고자 아이디
	private String reporterNickname; // 신고자 닉네임

	// (선택) 만약 타겟이 '게시글'이라면 게시글 제목도 띄워주면 좋음
	private String targetTitle; // 신고당한 게시글 제목 또는 피신고자 닉네임
}