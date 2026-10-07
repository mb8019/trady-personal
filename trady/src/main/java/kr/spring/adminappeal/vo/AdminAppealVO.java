package kr.spring.adminappeal.vo;

import lombok.Data;

@Data
public class AdminAppealVO {
	private Long appealNum; // APPEAL_NUM (PK)
	private Long sancNum; // SANC_NUM (제재 번호 FK)
	private Long userNum; // USER_NUM (회원 번호 FK)
	private String title; // TITLE (이의제기 제목)
	private String content; // CONTENT (이의제기 내용)
	private String status; // STATUS (처리 상태, 기본값 '0')
	private String reply; // REPLY (관리자 답변 내용)
	private String createdAt; // CREATED_AT (작성일)
	private String updatedAt; // UPDATED_AT (수정일)

	// 목록 조회 시 USERS 조인 결과 (화면에 작성자 표시용)
	private String userId; // USER_ID
	private String nickname; // NICKNAME
}
