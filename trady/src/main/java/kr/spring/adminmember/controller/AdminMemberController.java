package kr.spring.adminmember.controller;

import kr.spring.adminmember.service.AdminMemberService;
import kr.spring.adminmember.vo.AdminMemberVO;
import kr.spring.adminmember.vo.AdminMemberSearchVO;
import kr.spring.util.PagingUtil;
import lombok.RequiredArgsConstructor;

// ★ 추가된 임포트들 (없으면 에러 남!)
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
@RequiredArgsConstructor
public class AdminMemberController {

	private final AdminMemberService adminMemberService;

	// 1. 회원 리스트 조회
	@GetMapping("/admin/member")
	public String memberList(AdminMemberSearchVO searchVO,
			@RequestParam(value = "pageNum", defaultValue = "1") int currentPage, Model model) {

		int count = adminMemberService.getMemberCount(searchVO);

		String addKey = "";
		if (searchVO.getStatus() != null) {
			addKey = "&status=" + searchVO.getStatus();
		}

		PagingUtil page = new PagingUtil(searchVO.getSearchType(), searchVO.getKeyword(), currentPage, count, 10, 10,
				"member", addKey);

		List<AdminMemberVO> list = adminMemberService.getMemberList(searchVO, page);

		model.addAttribute("count", count);
		model.addAttribute("list", list);
		model.addAttribute("searchVO", searchVO);
		model.addAttribute("page", page.getPage());

		return "thviews/admin/adminMember"; // 파일명 thviews/admin/adminMember.html 확인!
	}

	// 2. 선택 회원 상태 일괄 변경 (정지/탈퇴)
		@PostMapping("/admin/member/updateStatus") // URL 매핑 원래 쓰던 대로 유지!
		@ResponseBody
		public ResponseEntity<Map<String, Object>> updateStatus(
				@RequestParam(value = "userNums") List<Integer> userNums,
				@RequestParam(value = "status") int status,
				@RequestParam(value = "suspendDays", defaultValue = "0") int suspendDays, // ★ 추가됨
				@RequestParam(value = "reason", required = false) String reason) {        // ★ 추가됨

			Map<String, Object> response = new HashMap<>();
			try {
				// ★ 서비스 계층 호출 (파라미터 4개 모두 넘겨주기!)
				adminMemberService.updateMemberStatus(userNums, status, suspendDays, reason);

				response.put("success", true);
				response.put("message", "상태 변경 성공");
				return ResponseEntity.ok(response);

			} catch (Exception e) {
				e.printStackTrace();
				response.put("success", false);
				response.put("message", "서버 오류 발생함: " + e.getMessage()); // 에러 메시지도 같이 보내주면 디버깅하기 좋아!
				return ResponseEntity.status(500).body(response);
			}
		}
}