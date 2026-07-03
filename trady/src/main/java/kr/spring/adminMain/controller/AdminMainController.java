package kr.spring.adminMain.controller;

import kr.spring.adminMain.service.AdminMainService;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequiredArgsConstructor
public class AdminMainController {

	private final AdminMainService adminService; 

	@GetMapping("/adminMain")
	public String adminMain(Model model) {

		int pendingInquiryCount = adminService.getPendingInquiryCount();
		model.addAttribute("inquiryCount", pendingInquiryCount);
		model.addAttribute("reportCount", adminService.getPendingReportCount());

		int todayNewMembers = adminService.getTodayNewMemberCount();
		model.addAttribute("todayNewMembers", todayNewMembers);

		// 1. 회원 수 데이터 먼저 가져오기
		int totalMembers = adminService.getTotalMemberCount();
		int normalCount = adminService.getNormalCount();
		int suspendedCount = adminService.getSuspendedCount();
		int withdrawnCount = adminService.getWithdrawnCount();

		model.addAttribute("totalMembers", totalMembers);
		model.addAttribute("normalCount", normalCount);
		model.addAttribute("suspendedCount", suspendedCount);
		model.addAttribute("withdrawnCount", withdrawnCount);

		// 💡 2. 여기가 아까 빠졌던 핵심! (비율 계산 로직)
		double normalRatio = 0.0;
		double suspendedRatio = 0.0;
		double withdrawnRatio = 0.0;

		if (totalMembers > 0) {
			// (해당 회원 / 전체 회원) * 100 한 뒤, 소수점 첫째 자리까지만 예쁘게 자름
			normalRatio = Math.round((double) normalCount / totalMembers * 1000) / 10.0;
			suspendedRatio = Math.round((double) suspendedCount / totalMembers * 1000) / 10.0;
			withdrawnRatio = Math.round((double) withdrawnCount / totalMembers * 1000) / 10.0;
		}

		// 💡 3. 계산된 비율을 모델에 담아서 HTML로 토스! (이게 있어야 null이 안 뜸)
		model.addAttribute("normalRatio", normalRatio);
		model.addAttribute("suspendedRatio", suspendedRatio);
		model.addAttribute("withdrawnRatio", withdrawnRatio);

		int todayProductCount = adminService.getTodayNewProductCount();
		model.addAttribute("todayProductCount", todayProductCount);
		
		List<Map<String, Object>> categoryStats = adminService.getCategoryStats();
	    model.addAttribute("categoryStats", categoryStats);

		return "thviews/admin/adminMain";
	}
}