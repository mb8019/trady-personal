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

		return http

				.csrf(csrf -> csrf.ignoringRequestMatchers("/api/**"))

				.authorizeHttpRequests(authorize -> authorize

						// 관리자 페이지
						.requestMatchers("/adminMain/**").hasAuthority("ROLE_ADMIN")

						// 비로그인 접근 허용
						.requestMatchers("/assets/**", "/", "/main/**", "/member/**", "/index.html",

								"/item-list.html", "/item-detail.html", "/seller.html",

								"/board-list.html", "/board-main-list.html", "/board-free-list.html",
								"/board-info-list.html", "/board-review-list.html", "/board-question-list.html",
								"/board-category-list.html", "/board-detail.html",

								"/event.html", "/notice-list.html", "/faq-list.html",

								"/api/**")
						.permitAll()

						// 나머지는 로그인 필요
						.anyRequest().authenticated())

				.formLogin(login -> login

						.loginPage("/member/login")

						.successHandler(authenticationSuccessHandler)

						.failureHandler(authenticationFailureHandler)

						.usernameParameter("userId")

						.passwordParameter("password"))

				.logout(logout -> logout

						.logoutUrl("/member/logout")

						.logoutSuccessUrl("/")

						.invalidateHttpSession(true)

						.deleteCookies("remember-me", "JSESSIONID"))

				.exceptionHandling(error -> error

						.authenticationEntryPoint((req, res, e) -> {
							req.getRequestDispatcher("/main/resultError").forward(req, res);
						})

						.accessDeniedHandler(customAccessDeniedHandler))

				.build();
	}
}