package kr.spring.adminMember.dao;

import java.util.List;
import org.apache.ibatis.annotations.Param; // 이거 꼭 임포트해야 함!

import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.adminMember.vo.AdminMemberSearchVO;
import kr.spring.util.PagingUtil; // PagingUtil 임포트

public interface AdminMemberMapper {
    
    // 1. 페이징 계산을 위한 전체/검색 회원 수 조회 (필수)
    // - PagingUtil이 총 페이지 수를 계산하려면 전체 인원수가 꼭 필요함.
	int selectMemberCount(@Param("search") AdminMemberSearchVO searchVO);

    // 2. 회원 목록 조회 (검색 바구니 + 페이징 바구니 둘 다 받음)
    // - @Param을 써서 XML에 넘어갈 변수 이름을 "search"와 "page"로 명확하게 지어줌.
    List<AdminMemberVO> selectMemberList(
        @Param("search") AdminMemberSearchVO searchVO,
        @Param("page") PagingUtil pagingUtil
    );
    
}