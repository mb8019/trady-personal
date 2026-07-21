package kr.spring.adminreport.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.adminreport.service.AdminReportService;
import kr.spring.adminreport.vo.AdminReportVO;
import kr.spring.util.PagingUtil;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class AdminReportController {

	private final AdminReportService adminReportService;

	// ★ 1. 매핑 URL 변경 (선택사항이지만, 이제 미처리 전용이 아니니까 범용적으로 바꿈)
	// ★ 1. 매핑 URL 변경 (선택사항이지만, 이제 미처리 전용이 아니니까 범용적으로 바꿈)
	@GetMapping("/admin/report/unprocessed")
	public String reportList(@RequestParam(value = "pageNum", defaultValue = "1") int pageNum,
			@RequestParam(value = "size", defaultValue = "10") int size,
			@RequestParam(value = "targetType", required = false) String targetType,
			@RequestParam(value = "startDate", required = false) String startDate,
			@RequestParam(value = "endDate", required = false) String endDate,
			@RequestParam(value = "keyword", required = false) String keyword,
			@RequestParam(value = "status", required = false) String status, // ★ 2. 화면에서 넘어올 상태값(status) 파라미터 추가!
			Model model) {

		// 1. 검색 조건을 Map에 담기
		Map<String, Object> map = new HashMap<>();
		map.put("targetType", targetType);
		map.put("startDate", startDate);
		map.put("endDate", endDate);
		map.put("keyword", keyword);
		map.put("status", status); // ★ 3. DB 쿼리(XML)로 넘어가도록 Map에 status 탑재!

		// 2. 총 데이터 개수 구하기
		int count = adminReportService.getRowCount(map);

		// 3. 페이징 처리 (★ 수정: URL 파라미터를 "unprocessed"로 맞춰야 페이지 이동 시 404 안 뜸!)
		PagingUtil page = new PagingUtil(pageNum, count, size, 10, "unprocessed");
		map.put("start", page.getStartRow());
		map.put("end", page.getEndRow());

		// 4. 데이터 조회 (★ 4. 아까 수정한 Service의 만능 메소드명으로 호출)
		List<AdminReportVO> list = adminReportService.getReportList(map);

		// 5. 모델에 데이터 담기
		model.addAttribute("list", list);
		model.addAttribute("page", page);
		model.addAttribute("searchParam", map);
		model.addAttribute("size", size);
		model.addAttribute("status", status); // ★ 5. 타임리프(View)에서 필터 버튼 색깔 유지하려고 같이 넘겨줌

		// ★ 6. 누락됐던 총 건수 추가! 이거 있어야 화면에 "총 3건" 이라고 뜸
		model.addAttribute("count", count);

		return "thviews/admin/adminReport";
	}

	@PostMapping("/admin/report/updateStatus")
	@ResponseBody
	public Map<String, Object> updateStatus(AdminReportVO vo) {
		Map<String, Object> mapJson = new HashMap<>();

		try {
			// ★ 6. 리턴 타입을 int로 바꿨으니까, 정확히 1줄이 업데이트됐는지 팩트 체크!
			int result = adminReportService.modifyReportStatus(vo);

			if (result > 0) {
				mapJson.put("result", "success");
			} else {
				mapJson.put("result", "fail"); // 업데이트된 데이터가 0건일 때 방어 로직
			}
		} catch (Exception e) {
			e.printStackTrace();
			mapJson.put("result", "fail");
		}

		return mapJson;
	}
}