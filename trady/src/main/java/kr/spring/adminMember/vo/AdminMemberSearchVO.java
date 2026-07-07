package kr.spring.adminMember.vo;

import lombok.Data;

@Data
public class AdminMemberSearchVO {
    // 순수하게 검색 및 필터링 조건만 담당함
    private String searchType; // 검색 구분 (id, name, nickname 등)
    private String keyword;    // 검색어
    
    // 전체 검색 시 null이 들어올 수 있도록 Integer 객체 타입 사용
    private Integer status;    // 상태 필터 (1:정상, 2:정지, 9:탈퇴)
}