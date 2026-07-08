package kr.spring.adminmain.controller;

import kr.spring.adminmain.service.AdminMainService;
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

		int totalMembers = adminService.getTotalMemberCount();
		int normalCount = adminService.getNormalCount();
		int suspendedCount = adminService.getSuspendedCount();
		int withdrawnCount = adminService.getWithdrawnCount();

		model.addAttribute("totalMembers", totalMembers);
		model.addAttribute("normalCount", normalCount);
		model.addAttribute("suspendedCount", suspendedCount);
		model.addAttribute("withdrawnCount", withdrawnCount);

		double normalRatio = 0.0;
		double suspendedRatio = 0.0;
		double withdrawnRatio = 0.0;

		if (totalMembers > 0) {
			normalRatio = Math.round((double) normalCount / totalMembers * 1000) / 10.0;
			suspendedRatio = Math.round((double) suspendedCount / totalMembers * 1000) / 10.0;
			withdrawnRatio = Math.round((double) withdrawnCount / totalMembers * 1000) / 10.0;
		}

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