package kr.spring.main.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import kr.spring.member.vo.PrincipalDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.security.web.authentication.rememberme.TokenBasedRememberMeServices;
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
    private final TokenBasedRememberMeServices rememberMeServices;

    @GetMapping({"/", "/index.html"})
    public String index() { return "thviews/main/index"; }

    @GetMapping("/event.html")
    public String event() { return "thviews/main/event"; }

    /** 회사소개 · 이용약관 · 개인정보처리방침 (푸터, 회원가입 약관 동의에서 연결) */
    @GetMapping("/policy.html")
    public String policy() { return "thviews/main/policy"; }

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
     * 로그아웃(헤더 메뉴) — 세션 · 로그인 정보 · '로그인 유지' 쿠키를 지우고 메인으로 리다이렉트.
     * 쿠키를 남기면 다음 요청에서 바로 다시 자동 로그인되므로 함께 삭제.
     */
    @GetMapping("/logout")
    public String logout(HttpServletRequest request, HttpServletResponse response, Authentication authentication) {
        rememberMeServices.logout(request, response, authentication);
        new SecurityContextLogoutHandler().logout(request, response, authentication);
        return "redirect:/index.html";
    }
}
