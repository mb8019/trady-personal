package kr.spring.main.controller;

import jakarta.servlet.http.HttpSession;
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import kr.spring.member.vo.PrincipalDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * 메인/공통 화면 컨트롤러
 */
@Controller
@RequiredArgsConstructor
public class MainController {

    private final MemberService memberService;

    @GetMapping({"/", "/index.html"})
    public String index() { return "thviews/main/index"; }

    @GetMapping("/event.html")
    public String event() { return "thviews/main/event"; }

    /** 마이페이지 — 로그인 사용자 member 를 모델에 담아 userNum 이 화면(JS)으로 전달되게 함 */
    @GetMapping("/mypage.html")
    public String mypage(@AuthenticationPrincipal PrincipalDetails principal, Model model) {
        if (principal != null && principal.getMemberVO() != null) {
            MemberVO member = memberService.selectMemberForMyPage(principal.getMemberVO().getUserNum());
            model.addAttribute("member", member);
        }
        return "thviews/member/mypage";
    }

    /**
     * 로그아웃 — 세션 무효화 후 메인으로 리다이렉트.
     * ※ Spring Security 를 쓰는 경우엔 이 매핑 대신 시큐리티의 logout 설정을 사용하세요.
     */
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/index.html";
    }
}
