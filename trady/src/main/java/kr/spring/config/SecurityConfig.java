package kr.spring.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;

import kr.spring.member.security.CustomAccessDeniedHandler;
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

								"/api/**")
						.permitAll()

						// 나머지 요청은 로그인 필요
						.anyRequest().authenticated())

				.formLogin(login -> login.loginPage("/member/login").successHandler(authenticationSuccessHandler)
						.failureHandler(authenticationFailureHandler).usernameParameter("userId")
						.passwordParameter("password").permitAll())

				.logout(logout -> logout.logoutUrl("/member/logout").logoutSuccessUrl("/").invalidateHttpSession(true)
						.deleteCookies("remember-me", "JSESSIONID"))

				// 로그인이 필요한 화면에 비로그인으로 들어오면 오류 화면 대신 로그인 화면으로 이동
				.exceptionHandling(error -> error.authenticationEntryPoint((request, response, exception) -> {
					response.sendRedirect(request.getContextPath() + "/member/login");
				}).accessDeniedHandler(customAccessDeniedHandler))

				.build();
	}
}