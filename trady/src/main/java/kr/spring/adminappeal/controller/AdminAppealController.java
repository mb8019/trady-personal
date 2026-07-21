package kr.spring.adminappeal.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.adminappeal.service.AdminAppealService;
import kr.spring.adminappeal.vo.AdminAppealVO;
import kr.spring.util.PagingUtil;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class AdminAppealController {

	private final AdminAppealService adminAppealService;

	/**
	 * 1. 정지 회원의 이의 제기 목록 조회 (R 기능) - 페이징, 상태 필터(미처리/처리완료), 검색 키워드 지원
	 */
    @GetMapping("/admin/objection/list")
    public String appealList(
            @RequestParam(value = "pageNum", defaultValue = "1") int pageNum,
            @RequestParam(value = "size", defaultValue = "10") int size,
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "keyword", required = false) String keyword,
            @RequestParam(value = "startDate", required = false) String startDate, // ★ 추가
            @RequestParam(value = "endDate", required = false) String endDate, // ★ 추가
            Model model) {

        // 1. 검색 및 필터 조건을 Map에 적재
        Map<String, Object> map = new HashMap<>();
        map.put("status", status);
        map.put("keyword", keyword);
        map.put("startDate", startDate); // ★ 추가
        map.put("endDate", endDate);     // ★ 추가

        // 2. 조건에 맞는 전체 데이터 개수 조회
        int count = adminAppealService.getAppealRowCount(map);

        // ... (아래 페이징 및 모델 담는 코드는 기존과 동일) ...
        PagingUtil page = new PagingUtil(pageNum, count, size, 10, "list");
        map.put("start", page.getStartRow());
        map.put("end", page.getEndRow());
        
        List<AdminAppealVO> list = adminAppealService.getAppealList(map);
        
        model.addAttribute("list", list);
        model.addAttribute("page", page);
        model.addAttribute("searchParam", map);
        model.addAttribute("size", size);
        model.addAttribute("status", status);
        model.addAttribute("count", count);

        return "thviews/admin/adminAppealList";
    }

	/**
	 * 2. 이의 제기 검토 후 제재유지/해제 처리 및 관리자 답변 수정 (STATUS U 기능) - 화면에서 AJAX로 요청을 받아 JSON
	 * 형태로 결과 반환
	 */
	@PostMapping("/admin/objection/updateStatus")
	@ResponseBody
	public Map<String, Object> updateStatus(AdminAppealVO vo) {
		Map<String, Object> mapJson = new HashMap<>();

		try {
			// 서비스 레이어를 통해 DB 업데이트 수행 (성공 시 1 이상 반환)
			int result = adminAppealService.modifyAppealStatus(vo);

			if (result > 0) {
				mapJson.put("result", "success");
			} else {
				mapJson.put("result", "fail");
			}
		} catch (Exception e) {
			e.printStackTrace();
			mapJson.put("result", "fail");
		}

		return mapJson;
	}
}