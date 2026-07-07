package kr.spring.adminMember.service;

import java.util.List;
import kr.spring.adminMember.dao.AdminMemberMapper;
import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.adminMember.vo.AdminMemberSearchVO;
import kr.spring.util.PagingUtil; // 추가
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminMemberService {

    private final AdminMemberMapper adminMemberMapper;

    // 1. 페이징 계산을 위해 총 회원 수를 구하는 메서드 추가
    public int getMemberCount(AdminMemberSearchVO searchVO) {
        if (searchVO == null) {
            searchVO = new AdminMemberSearchVO();
        }
        return adminMemberMapper.selectMemberCount(searchVO);
    }

    // 2. 실제 회원 목록을 가져오는 메서드 (매퍼의 형태에 맞게 수정)
    public List<AdminMemberVO> getMemberList(AdminMemberSearchVO searchVO, PagingUtil pagingUtil) {
        if (searchVO == null) {
            searchVO = new AdminMemberSearchVO();
        }
        // 매퍼한테 검색 조건(searchVO)과 페이징 정보(pagingUtil)를 둘 다 넘겨줌!
        return adminMemberMapper.selectMemberList(searchVO, pagingUtil);
    }
}