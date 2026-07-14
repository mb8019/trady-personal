package kr.spring.adminsanctions.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.adminsanctions.service.AdminSanctionsService;
import kr.spring.adminsanctions.vo.AdminSanctionVO;
import kr.spring.util.PagingUtil; // 프로젝트에 있는 페이징 유틸 경로에 맞게 Import 확인!

@Controller
public class AdminSanctionsController {

	@Autowired
	private AdminSanctionsService adminSanctionsService;

	// ==========================================
	// 1. [화면] 제재 중인 회원 목록 (페이징 포함)
	// ==========================================
	@GetMapping("/admin/sanction/list")
	public String getSanctionList(
			@RequestParam(value = "pageNum", defaultValue = "1") int currentPage,
			@RequestParam(value = "size", defaultValue = "10") int size,
			Model model) {

		Map<String, Object> map = new HashMap<>();

		// 1) 총 제재 인원수 카운트
		int count = adminSanctionsService.getActiveSanctionCount(map);

		// 2) 페이징 처리 유틸 생성 (현재페이지, 총데이터수, 페이지당데이터수, 블럭수, 호출URL)
		PagingUtil page = new PagingUtil(currentPage, count, size, 10, "list");

		// 3) DB에서 끊어올 구간(startRow, endRow)을 Map에 세팅
		map.put("start", page.getStartRow());
		map.put("end", page.getEndRow());

		// 4) 서비스 호출해서 리스트 가져오기 (데이터가 있을 때만)
		List<AdminSanctionVO> list = null;
		if (count > 0) {
			list = adminSanctionsService.getActiveSanctionList(map);
		}

		// 5) 화면(Thymeleaf 등)으로 데이터 던져주기
		model.addAttribute("count", count);
		model.addAttribute("list", list);
		model.addAttribute("page", page.getPage());
		model.addAttribute("size", size);

		// ★ 타임리프(HTML) 파일이 있는 경로를 리턴! (예: templates/admin/adminSanctionList.html)
		return "thviews/admin/adminSanctions"; 
	}

	// ==========================================
	// 2. [Ajax] 특정 회원의 제재 이력 조회 (모달창용)
	// ==========================================
	@GetMapping("/admin/sanction/history")
	@ResponseBody
	public List<AdminSanctionVO> getSanctionHistory(@RequestParam("userNum") int userNum) {
		// 해당 유저의 과거 전과(?) 기록을 리스트로 뽑아옴
		// @ResponseBody가 붙어있어서 HTML 화면을 찾는 게 아니라, JSON 데이터로 자동 변환해서 JS로 던져줌!
		return adminSanctionsService.getSanctionHistory(userNum);
	}
}