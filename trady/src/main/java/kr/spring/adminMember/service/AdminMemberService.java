package kr.spring.adminMember.service;

import java.util.List;
import kr.spring.adminMember.dao.AdminMemberMapper;
import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.adminMember.vo.AdminMemberSearchVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminMemberService {

    private final AdminMemberMapper adminMemberMapper;

    public List<AdminMemberVO> getMemberList(AdminMemberSearchVO searchVO) {
        if (searchVO == null) {
            searchVO = new AdminMemberSearchVO();
        }
        return adminMemberMapper.selectMemberList(searchVO);
    }
}