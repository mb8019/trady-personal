package kr.spring.config;

import org.springframework.boot.autoconfigure.web.servlet.error.ErrorViewResolver;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import kr.spring.util.FileUtil;

//자바코드 기반 설정 클래스
@Configuration
public class AppConfig implements WebMvcConfigurer{
	
	//Spring MVC에서 별도의 Controller 클래스 없이 특정 URL 요청을 바로 View로 연결
    public void addViewControllers(ViewControllerRegistry registry) {
        registry.addViewController("/main/resultView").setViewName("thviews/common/resultView");
        registry.addViewController("/main/resultError").setViewName("thviews/common/resultError");
        // 권한 없는 화면 접근 시 CustomAccessDeniedHandler가 보내는 안내 화면
        registry.addViewController("/accessDenied").setViewName("thviews/common/accessDenied");
    }

    // 없는 주소(404) · 서버 오류(500) 화면: 타임리프는 thviews/ 아래 화면만 처리하므로(view-names) 기본 "error" 대신 직접 지정
    @Bean
    ErrorViewResolver tradyErrorViewResolver() {
        return (request, status, model) -> new ModelAndView("thviews/common/error", model, status);
    }

    // 업로드 사진: 서버의 고정 폴더(재배포해도 유지) → 앱에 포함된 예시 사진 → 예전 webapp 폴더 순서로 찾음
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/assets/upload/**")
                .addResourceLocations(FileUtil.getUploadDir().toURI().toString(),
                        "classpath:/static/assets/upload/", "/assets/upload/");
    }
    
}
