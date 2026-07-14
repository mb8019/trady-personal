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

	@GetMapping("/admin/report/unprocessed")
	public String unprocessedList(@RequestParam(value = "pageNum", defaultValue = "1") int pageNum,
			@RequestParam(value = "size", defaultValue = "10") int size, // ★ 1. size 파라미터 추가!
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

		// 3. 페이징 처리 (★ 2. 하드코딩 10 대신 size 변수 투입!)
		PagingUtil page = new PagingUtil(pageNum, count, size, 10, "unprocessed");
		map.put("start", page.getStartRow());
		map.put("end", page.getEndRow());

		// 4. 데이터 조회
		List<AdminReportVO> list = adminReportService.getUnprocessedReportList(map);

		// 5. 모델에 데이터 담기
		model.addAttribute("list", list);
		model.addAttribute("page", page);
		model.addAttribute("searchParam", map);
		model.addAttribute("size", size); // ★ 3. 콤보박스 선택 유지용으로 size 담기

		return "thviews/admin/adminReport";
	}

	@PostMapping("/admin/report/updateStatus")
	@ResponseBody
	public Map<String, Object> updateStatus(AdminReportVO vo) {
		Map<String, Object> mapJson = new HashMap<>();

		try {
			// 1. 서비스 호출해서 DB 업데이트 실행
			adminReportService.modifyReportStatus(vo);

			// 2. 성공 시 응답 데이터 세팅
			mapJson.put("result", "success");
		} catch (Exception e) {
			e.printStackTrace();
			// 3. 실패 시 에러 응답 세팅
			mapJson.put("result", "fail");
		}

		return mapJson;
	}
}