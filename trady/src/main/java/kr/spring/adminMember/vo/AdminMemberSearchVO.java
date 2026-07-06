package kr.spring.adminMember.vo;

import lombok.Data;

@Data
public class AdminMemberSearchVO {
    // 1. 검색 구분 (id, name, nickname)
    private String searchType; 
    
    // 2. 검색어
    private String keyword;    
    
    // 3. 상태 필터링 (1:정상, 2:정지, 9:탈퇴)
    private Integer status;    
}