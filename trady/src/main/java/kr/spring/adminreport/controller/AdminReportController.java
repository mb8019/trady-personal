package kr.spring.adminreport.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import kr.spring.adminreport.service.AdminReportService;
import kr.spring.adminreport.vo.AdminReportVO;
import kr.spring.util.PagingUtil; // ★ 네 프로젝트의 PagingUtil 경로 확인해 줘!
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class AdminReportController {

	private final AdminReportService adminReportService;

	// ★ 모든 파라미터를 받는 통합 메서드 하나만 유지
	@GetMapping("/admin/report/unprocessed")
	public String unprocessedList(@RequestParam(value = "pageNum", defaultValue = "1") int pageNum,
			@RequestParam(value = "targetType", required = false) String targetType,
			@RequestParam(value = "startDate", required = false) String startDate,
			@RequestParam(value = "endDate", required = false) String endDate,
			@RequestParam(value = "keyword", required = false) String keyword, Model model) {

		// 1. 검색 조건을 Map에 담기
		Map<String, Object> map = new HashMap<>();
		map.put("targetType", targetType);
		map.put("startDate", startDate);
		map.put("endDate", endDate);
		map.put("keyword", keyword);

		// 2. 총 데이터 개수 구하기
		int count = adminReportService.getRowCount(map);

		// 3. 페이징 처리 (한 페이지에 10개, 페이지 블록 10개)
		PagingUtil page = new PagingUtil(pageNum, count, 10, 10, "unprocessed");
		map.put("start", page.getStartRow());
		map.put("end", page.getEndRow());

		// 4. 데이터 조회
		List<AdminReportVO> list = adminReportService.getUnprocessedReportList(map);

		// 5. 모델에 데이터 담기
		model.addAttribute("list", list);
		model.addAttribute("page", page);
		model.addAttribute("searchParam", map);

		return "thviews/admin/adminReport";
	}
}