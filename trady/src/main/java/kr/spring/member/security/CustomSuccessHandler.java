package kr.spring.member.security;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired; // ★ 추가됨
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.FlashMap;
import org.springframework.web.servlet.FlashMapManager;
import org.springframework.web.servlet.support.SessionFlashMapManager;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import kr.spring.adminmember.dao.AdminMemberMapper; // ★ 추가됨
import kr.spring.member.vo.MemberVO;
import kr.spring.member.vo.PrincipalDetails;
import kr.spring.member.vo.UserRole;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
//인증(로그인)에 성공한 후, 리다이렉트할 URL을 지정하거나 처리 로직을 직접 작성할 때 사용
public class CustomSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

	// ★ 추가됨: 우리가 만든 AdminMemberMapper 주입
	@Autowired
	private AdminMemberMapper adminMemberMapper;

	/**
	 * 로그인할 수 없는 회원이면 로그인 화면에 보여줄 오류 코드, 로그인할 수 있으면 null
	 * - 관리자 화면의 정지 · 강제탈퇴는 ROLE이 아니라 STATUS(2 정지, 9 탈퇴)만 바꾸므로 둘 다 확인
	 */
	public static String blockReason(MemberVO user) {
		Integer status = user.getStatus();
		if (UserRole.INACTIVE.getValue().equals(user.getRole()) || Integer.valueOf(9).equals(status)) {
			return "error_withdrawn";
		}
		if (UserRole.SUSPENDED.getValue().equals(user.getRole()) || Integer.valueOf(2).equals(status)) {
			return "error_suspended";
		}
		return null;
	}

	@Override
	public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
			Authentication authentication) throws IOException, ServletException {
		MemberVO user = ((PrincipalDetails) authentication.getPrincipal()).getMemberVO();
		log.debug("[Login Check 2] CustomSuccessHandler : " + user);

		// 정지 기간이 이미 끝났으면 새벽 자동 복구를 기다리지 않고 바로 풀어 줌
		if (Integer.valueOf(2).equals(user.getStatus()) && adminMemberMapper.restoreIfSuspendEnded(user.getUserNum()) > 0) {
			user.setStatus(1);
		}

		String blocked = blockReason(user);
		if (blocked != null) {// 정지 · 탈퇴 회원
			log.debug("[Login Check 2] 로그인 제한 회원 : " + user.getUserId() + " " + blocked);
			// 로그아웃 처리 (로그인 유지 쿠키도 삭제)
			new SecurityContextLogoutHandler().logout(request, response, authentication);
			Cookie rememberMe = new Cookie("remember-me", null);
			rememberMe.setMaxAge(0);
			rememberMe.setPath(request.getContextPath().isEmpty() ? "/" : request.getContextPath());
			response.addCookie(rememberMe);

			FlashMap flashMap = new FlashMap();
			flashMap.put("error", blocked);
			if ("error_suspended".equals(blocked)) {
				flashMap.put("suspendEnd", adminMemberMapper.selectSuspendEnd(user.getUserNum()));
			}
			FlashMapManager flashMapManager = new SessionFlashMapManager();
			flashMapManager.saveOutputFlashMap(flashMap, request, response);

			getRedirectStrategy().sendRedirect(request, response, "/member/login");
			return;
		}

		// ★ 추가됨: 로그인 성공 시 최근 로그인 시간 업데이트 (userId 파라미터 전달)
		adminMemberMapper.updateLastLogin(user.getUserId());

		if (user.getRole().equals(UserRole.ADMIN.getValue())) {// 관리자
			setDefaultTargetUrl("/adminMain");
		} else {
			// 루트로 이동시 생략 가능
			setDefaultTargetUrl("/");
		}
		super.onAuthenticationSuccess(request, response, authentication);
	}
}
