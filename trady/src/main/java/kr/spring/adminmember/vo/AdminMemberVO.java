package kr.spring.adminmember.vo;

import lombok.Data;

@Data
public class AdminMemberVO {
    // ==========================================
    // 1. 기존 데이터 (회원 목록용)
    // ==========================================
    private int userNum;         // 회원 번호 (PK)
    private String nickname;     // 닉네임
    private String email;        // 이메일
    private String createdAt;    // 가입일 (TO_CHAR 처리)
    private String lastLogin;    // 최근 로그인 (TO_CHAR 처리)
    private double point;        // 포인트
    private Integer status;      // 상태 (1:정상, 2:정지, 9:탈퇴) // int -> Integer 권장

    // ==========================================
    // 2. ★ 추가된 데이터 (상세 보기용 - USERS 테이블 참조)
    // ==========================================
    private String userId;       // 아이디 (USER_ID)
    private String userName;     // 회원 이름 (USER_NAME)
    private String phone;        // 전화번호 (PHONE)
    private String role;         // 권한 (ROLE) - 예: ROLE_USER
    private String photo;        // 프로필 사진 (PHOTO)
    private String address1;     // 기본 주소 (ADDRESS_1)
    private String address2;     // 상세 주소 (ADDRESS_2)
    private String region;       // 지역 (REGION)
    
    // ※ 주의: PASSWORD 필드는 관리자 페이지라도 보안상 VO에 담지 않거나, 담더라도 절대 화면에 뿌리면 안 됨!
}