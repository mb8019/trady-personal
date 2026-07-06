package kr.spring.adminMember.controller;

import kr.spring.adminMember.service.AdminMemberService;
import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.adminMember.vo.AdminMemberSearchVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Controller
@RequiredArgsConstructor
public class AdminMemberController {

    private final AdminMemberService adminMemberService;

    @GetMapping("/admin/member")
    public String memberList(AdminMemberSearchVO searchVO, Model model) {
        
        List<AdminMemberVO> list = adminMemberService.getMemberList(searchVO);
        
        model.addAttribute("list", list);
        model.addAttribute("searchVO", searchVO);
        
        return "thviews/admin/memberList";
    }
}