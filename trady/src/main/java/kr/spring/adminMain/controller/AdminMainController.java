package kr.spring.adminMain.controller;

import kr.spring.adminMain.service.AdminMainService;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

// 💡 @Controller: 스프링에게 "이 클래스는 웹 요청(URL)을 처리하고 HTML 화면을 반환하는 컨트롤러야!"라고 알려줌
// 💡 @RequiredArgsConstructor: final이 붙은 서비스 객체를 스프링이 알아서 연결(주입)해 주도록 만드는 마법의 어노테이션
@Controller
@RequiredArgsConstructor
public class AdminMainController {

	// 💡 컨트롤러가 일을 시킬 서비스(Service) 객체. 
	// 컨트롤러는 DB(Mapper)를 직접 건드리지 않고 무조건 서비스를 통해서만 데이터를 가져와야 해! (MVC 패턴의 정석)
	private final AdminMainService adminService; 

	// 💡 브라우저 주소창에 '/adminMain'을 입력하고 들어왔을 때 (GET 요청) 이 메서드가 실행됨
	// Model 파라미터: 자바에서 구한 데이터를 HTML(Thymeleaf)로 실어 나르는 '택배 상자' 역할
	@GetMapping("/adminMain")
	public String adminMain(Model model) {

		// ---------------------------------------------------------
		// 1. [운영 현황 데이터 세팅]
		// ---------------------------------------------------------
		// 서비스에게 미처리 문의 개수와 신고 개수를 가져오라고 시킨 뒤, Model(택배 상자)에 담음
		int pendingInquiryCount = adminService.getPendingInquiryCount();
		model.addAttribute("inquiryCount", pendingInquiryCount);
		model.addAttribute("reportCount", adminService.getPendingReportCount());

		// ---------------------------------------------------------
		// 2. [회원 통계 기초 데이터 세팅]
		// ---------------------------------------------------------
		// 오늘 신규 가입자 수를 가져와서 Model에 담음
		int todayNewMembers = adminService.getTodayNewMemberCount();
		model.addAttribute("todayNewMembers", todayNewMembers);

		// 비율 계산을 위해 전체 일반 유저 수, 정상, 정지, 탈퇴 유저 수를 각각 가져옴
		int totalMembers = adminService.getTotalMemberCount();
		int normalCount = adminService.getNormalCount();
		int suspendedCount = adminService.getSuspendedCount();
		int withdrawnCount = adminService.getWithdrawnCount();

		// 가져온 숫자들을 화면(HTML)에 그대로 찍어주기 위해 Model에 담음
		model.addAttribute("totalMembers", totalMembers);
		model.addAttribute("normalCount", normalCount);
		model.addAttribute("suspendedCount", suspendedCount);
		model.addAttribute("withdrawnCount", withdrawnCount);

		// ---------------------------------------------------------
		// 3. [회원 통계 비율(%) 계산 로직]
		// ---------------------------------------------------------
		// 초기값을 0.0으로 세팅 (회원이 아예 없을 때 에러 나는 것을 방지)
		double normalRatio = 0.0;
		double suspendedRatio = 0.0;
		double withdrawnRatio = 0.0;

		// 💡 방어 로직: 전체 회원이 1명 이상일 때만 비율을 계산해! (0으로 나누면 뻗어버림)
		if (totalMembers > 0) {
			// 💡 공식: (해당 상태 회원 / 전체 회원) * 100
			// Math.round(값 * 10.0) / 10.0 을 사용해서 소수점 첫째 자리까지만 예쁘게 남기고 반올림 처리함
			normalRatio = Math.round((double) normalCount / totalMembers * 1000) / 10.0;
			suspendedRatio = Math.round((double) suspendedCount / totalMembers * 1000) / 10.0;
			withdrawnRatio = Math.round((double) withdrawnCount / totalMembers * 1000) / 10.0;
		}

		// 계산이 끝난 최종 비율(%) 데이터들을 화면에 뿌려주기 위해 Model에 담음
		model.addAttribute("normalRatio", normalRatio);
		model.addAttribute("suspendedRatio", suspendedRatio);
		model.addAttribute("withdrawnRatio", withdrawnRatio);

		// ---------------------------------------------------------
		// 4. [상품 및 카테고리 통계 세팅]
		// ---------------------------------------------------------
		// 오늘 새로 등록된 상품 개수를 가져옴
		int todayProductCount = adminService.getTodayNewProductCount();
		model.addAttribute("todayProductCount", todayProductCount);
		
		// 대시보드 차트를 그리기 위한 카테고리별 통계 데이터(List<Map>)를 가져와서 Model에 담음
		List<Map<String, Object>> categoryStats = adminService.getCategoryStats();
	    model.addAttribute("categoryStats", categoryStats);

		// 💡 최종 도착지: src/main/resources/templates/thviews/admin/adminMain.html 파일로 이동해서 화면을 렌더링해라!
		return "thviews/admin/adminMain";
	}
}