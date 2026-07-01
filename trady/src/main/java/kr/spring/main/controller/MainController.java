package kr.spring.main.controller;

import jakarta.servlet.http.HttpSession;
import kr.spring.member.vo.PrincipalDetails;
import kr.spring.member.vo.UserRole;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * 메인/공통 화면 컨트롤러
 * (마이페이지·로그인은 기존 member 도메인에서 처리하는 것을 권장 — 여기서는 뷰/로그아웃만 연결)
 */
@Controller
public class MainController {

    @GetMapping({"/", "/index.html"})
    public String index(@AuthenticationPrincipal 
            PrincipalDetails principal) {
    	if(principal!=null && 
				principal.getMemberVO().getRole()
				  .equals(UserRole.ADMIN.getValue())) {
			return "redirect:/adminMain";
		}
    	
    	return "thviews/main/index"; }

    @GetMapping("/event.html")
    public String event() { return "thviews/main/event"; }

    @GetMapping("/mypage.html")
    public String mypage() { return "thviews/member/mypage"; }

    /**
     * 로그아웃 — 세션 무효화 후 메인으로 리다이렉트.
     * ※ Spring Security 를 쓰는 경우엔 이 매핑 대신 시큐리티의 logout 설정을 사용하세요
     *    (SecurityConfig 에서 .logout(l -> l.logoutUrl("/logout").logoutSuccessUrl("/")) ).
     */
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();          // 로그인 세션 제거
        return "redirect:/index.html"; // 메인으로 이동
    }
}
