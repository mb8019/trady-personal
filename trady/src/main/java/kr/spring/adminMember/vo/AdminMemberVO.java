package kr.spring.adminMember.vo;

import lombok.Data;

@Data
public class AdminMemberVO {
    // 1. 회원 식별 및 기본 정보
    private int userNum;         // USER_NUM (PK)
    private String userId;       // USER_ID
    private String userName;     // USER_NAME
    private String nickname;     // NICKNAME
    private String email;        // EMAIL
    private String phone;        // PHONE
    
    // 2. 부가 정보
    private String role;         // ROLE (예: ROLE_USER, ROLE_ADMIN)
    private String photo;        // PHOTO (프로필 사진 경로)
    private String address1;     // ADDRESS_1
    private String address2;     // ADDRESS_2
    private String region;       // REGION
    
    // 3. 상태 및 운영 정보
    private int status;          // STATUS (1:정상, 2:정지, 9:탈퇴)
    private String createdAt;    // CREATED_AT (DATE -> String으로 변환하여 조회)
    private double point;        // POINT (NUMBER 2,1)
}