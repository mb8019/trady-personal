package kr.spring.member.controller;
 
import kr.spring.member.vo.MemberVO;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MemberUserController {

    @GetMapping("/member/login")
    public String loginForm() {
        return "thviews/member/login";
    }

    @GetMapping("/member/register")
    public String registerForm(Model model) {
        model.addAttribute("memberVO", new MemberVO());
        return "thviews/member/register";
    }

    @GetMapping("/member/mypage")
    public String mypage() {
        return "thviews/member/mypage";
    }
}