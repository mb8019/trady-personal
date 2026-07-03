package kr.spring.adminMember.vo;

import lombok.Data;

@Data
public class AdminMemberVO {

	// 1. 기본 식별 및 계정 정보
	private int userNum; // DB: USER_NUM (NUMBER)
	private String userId; // DB: USER_ID (VARCHAR2)
	private String password; // DB: PASSWORD (VARCHAR2)
	private String userName; // DB: USER_NAME (VARCHAR2)
	private String nickname; // DB: NICKNAME (VARCHAR2)
	private String email; // DB: EMAIL (VARCHAR2)
	private String phone; // DB: PHONE (VARCHAR2)

	// 2. 주소 및 부가 정보 (Null 허용 컬럼들)
	private String photo; // DB: PHOTO (VARCHAR2)
	private String address1; // DB: ADDRESS_1 (VARCHAR2)
	private String address2; // DB: ADDRESS_2 (VARCHAR2)
	private String region; // DB: REGION (VARCHAR2)

	// 3. 상태 및 권한
	private String role; // DB: ROLE (VARCHAR2)
	private int status; // DB: STATUS (NUMBER)

	// 4. 숫자 및 날짜
	private int point; // DB: POINT (NUMBER)
	private String createdAt; // DB: CREATED_AT (DATE)
}