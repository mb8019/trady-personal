package kr.spring.adminsanctions.vo;

import lombok.Data;

@Data
public class AdminSanctionVO {
	private int sanctionId; // 제재 번호 (PK)
	private int userNum; // 회원 번호
	private String statusName; // 제재 종류 (정상복구, 정지, 강제탈퇴)
	private int suspendDays; // 정지 기간 (일)
	private String reason; // 제재 사유
	private String createdAt; // 제재일시 (TO_CHAR로 문자열 변환용)
}
