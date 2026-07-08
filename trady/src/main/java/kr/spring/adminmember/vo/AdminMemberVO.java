package kr.spring.adminmember.vo;

import lombok.Data;

@Data
public class AdminMemberVO {
    // 화면(리스트)에 뿌려줄 필수 데이터
    private int userNum;         // 회원 번호 (PK)
    private String nickname;     // 닉네임
    private String email;        // 이메일
    
    // 오라클 DATE 타입이지만 화면 출력을 위해 String으로 받음 (매퍼에서 TO_CHAR 처리)
    private String createdAt;    // 가입일 
    private String lastLogin;    // 최근 로그인 (★ 시나리오 A 반영 완료)
    
    private double point;        // 포인트
    private int status;          // 상태 (1:정상, 2:정지, 9:탈퇴)
}