package kr.spring.member.controller;
 
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import kr.spring.member.vo.PrincipalDetails;
import lombok.RequiredArgsConstructor;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequiredArgsConstructor
public class MemberUserController {

	private final MemberService memberService;
	
	
	
    @GetMapping("/member/login")
    public String loginForm() {
        return "thviews/member/login";
    }

    @GetMapping("/member/register")
    public String registerForm(Model model) {
        model.addAttribute("memberVO", new MemberVO());
        return "thviews/member/register";
    }

    @GetMapping("/mypage")
    public String mypage(@AuthenticationPrincipal PrincipalDetails principal,
                         Model model) {

    	Long userNum = principal.getMemberVO().getUserNum();
    	MemberVO member = memberService.selectMemberForMyPage(userNum);

        model.addAttribute("member", member);

        return "thviews/member/mypage";
    }
}