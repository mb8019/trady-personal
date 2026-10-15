package kr.spring.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.authentication.rememberme.TokenBasedRememberMeServices;

import kr.spring.member.security.CustomAccessDeniedHandler;
import kr.spring.member.security.CustomSuccessHandler;
import kr.spring.member.security.UserSecurityService;
import kr.spring.member.vo.PrincipalDetails;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

	@Autowired
	private AuthenticationSuccessHandler authenticationSuccessHandler;

	@Autowired
	private AuthenticationFailureHandler authenticationFailureHandler;

	@Autowired
	private CustomAccessDeniedHandler customAccessDeniedHandler;

	@Autowired
	private UserSecurityService userSecurityService;

	// 로그인 유지 쿠키 서명 키: 따로 정하지 않으면 서버에만 있는 DB 비밀번호를 사용 (재배포 후에도 유지됨)
	@Value("${trady.remember-me-key:${SPRING_DATASOURCE_PASSWORD:trady-remember-me}}")
	private String rememberMeKey;

	// 로그인 화면의 '로그인 유지' 체크박스(name="remember") → 2주 동안 자동 로그인
	@Bean
	TokenBasedRememberMeServices rememberMeServices() {
		TokenBasedRememberMeServices services = new TokenBasedRememberMeServices(rememberMeKey, userSecurityService);
		services.setParameter("remember");
		services.setTokenValiditySeconds(14 * 24 * 60 * 60);
		// 다른 사이트에서 보낸 요청(POST)에는 쿠키가 실리지 않도록 (/api/** 는 CSRF 토큰 검사를 생략하므로)
		services.setCookieCustomizer(cookie -> cookie.setAttribute("SameSite", "Lax"));
		// 자동 로그인 때도 정지 · 탈퇴 회원은 막음 (일반 로그인은 CustomSuccessHandler에서 확인)
		services.setUserDetailsChecker(user -> {
			if (CustomSuccessHandler.blockReason(((PrincipalDetails) user).getMemberVO()) != null) {
				throw new LockedException("blocked member");
			}
		});
		return services;
	}

	@Bean
	SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

		return http.csrf(csrf -> csrf.ignoringRequestMatchers("/api/**"))

				.authorizeHttpRequests(authorize -> authorize

						// 관리자 페이지 · 관리자 API: ROLE_ADMIN 권한 필요 (아래 /api/** 허용보다 먼저 검사)
						.requestMatchers("/adminMain/**", "/admin/**", "/api/admin/**").hasAuthority("ROLE_ADMIN")

						// 비로그인 접근 허용
						.requestMatchers("/customer/notice/**","/customer/faq", "/assets/**", "/", "/main/**", "/member/**", "/index.html",

								"/item-list.html", "/item-detail.html", "/seller.html",

								"/board-list.html", "/board-main-list.html", "/board-free-list.html",
								"/board-info-list.html", "/board-review-list.html", "/board-question-list.html",
								"/board-category-list.html", "/board-detail.html",

								"/event.html", "/notice-list.html", "/faq-list.html", "/accessDenied",

								// 오류 화면 · 아이콘 · 이용약관 (없는 파일이 로그인 화면으로 넘어가지 않고 404로 응답되도록 /error 허용)
								"/error", "/favicon.ico", "/policy.html",

								"/api/**")
						.permitAll()

						// 나머지 요청은 로그인 필요
						.anyRequest().authenticated())

				.formLogin(login -> login.loginPage("/member/login").successHandler(authenticationSuccessHandler)
						.failureHandler(authenticationFailureHandler).usernameParameter("userId")
						.passwordParameter("password").permitAll())

				.rememberMe(remember -> remember.rememberMeServices(rememberMeServices()))

				.logout(logout -> logout.logoutUrl("/member/logout").logoutSuccessUrl("/").invalidateHttpSession(true)
						.deleteCookies("remember-me", "JSESSIONID"))

				// 로그인이 필요한 화면에 비로그인으로 들어오면 오류 화면 대신 로그인 화면으로 이동
				.exceptionHandling(error -> error.authenticationEntryPoint((request, response, exception) -> {
					response.sendRedirect(request.getContextPath() + "/member/login");
				}).accessDeniedHandler(customAccessDeniedHandler))

				.build();
	}
}