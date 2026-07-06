package kr.spring.adminMember.dao;

import java.util.List;
import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.adminMember.vo.AdminMemberSearchVO;

public interface AdminMemberMapper {
    // 회원 목록 조회 (검색 조건 포함)
    List<AdminMemberVO> selectMemberList(AdminMemberSearchVO searchVO);
}