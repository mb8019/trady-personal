package kr.spring.adminmember.controller;

import kr.spring.adminmember.service.AdminMemberService;
import kr.spring.adminmember.vo.AdminMemberVO;
import kr.spring.adminsanctions.vo.AdminSanctionVO;
import kr.spring.adminmember.vo.AdminMemberSearchVO;
import kr.spring.member.vo.PrincipalDetails;
import kr.spring.util.PagingUtil;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.server.ResponseStatusException;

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
			// ★ 핵심 수정: page 대신 pageNum으로 변경 (PagingUtil이 만드는 링크와 이름 맞추기)
			@RequestParam(value = "pageNum", defaultValue = "1") int currentPage,
			@RequestParam(value = "size", defaultValue = "10") int size, Model model) {

		int count = adminMemberService.getMemberCount(searchVO);

		// 검색 조건 유지 URL 만들기 (size, pageNum 파라미터가 링크에 섞여 들어감)
		String addKey = "&size=" + size;
		if (searchVO.getStatus() != null) {
			addKey += "&status=" + searchVO.getStatus();
		}
		if (searchVO.getKeyword() != null && !searchVO.getKeyword().isEmpty()) {
			addKey += "&searchType=" + searchVO.getSearchType() + "&keyword=" + searchVO.getKeyword();
		}

		// ★ PagingUtil에 size 전달 (기존 10 대신 size 변수 사용)
		// 10은 한 화면에 보여줄 페이지 블록 개수이므로 그대로 두거나 필요한 대로 설정
		PagingUtil page = new PagingUtil(searchVO.getSearchType(), searchVO.getKeyword(), currentPage, count, size, 10,
				"member", addKey);

		List<AdminMemberVO> list = adminMemberService.getMemberList(searchVO, page);

		model.addAttribute("count", count);
		model.addAttribute("list", list);
		model.addAttribute("searchVO", searchVO);
		model.addAttribute("page", page.getPage());
		model.addAttribute("size", size); // 뷰(HTML)에서 선택값 유지용

		return "thviews/admin/adminMember";
	}

	// 2. 선택 회원 상태 일괄 변경 (정지/탈퇴)
	@PostMapping("/admin/member/updateStatus")
	@ResponseBody
	public ResponseEntity<Map<String, Object>> updateStatus(@RequestParam(value = "userNums") List<Integer> userNums,
			@RequestParam(value = "status") int status,
			@RequestParam(value = "suspendDays", defaultValue = "0") int suspendDays,
			@RequestParam(value = "reason", required = false) String reason,
			@AuthenticationPrincipal PrincipalDetails principal) {

		Map<String, Object> response = new HashMap<>();
		// 화면을 거치지 않은 요청도 막음: 상태는 1(정상) · 2(정지) · 9(탈퇴)만, 정지는 1일 이상
		if ((status != 1 && status != 2 && status != 9) || (status == 2 && suspendDays < 1)) {
			response.put("success", false);
			response.put("message", "처리 상태나 정지 기간을 확인해 주세요.");
			return ResponseEntity.badRequest().body(response);
		}
		// 처리한 관리자 번호를 제재 이력에 남김 (제재 이력 화면의 '처리자')
		Long adminNum = principal == null ? null : principal.getMemberVO().getUserNum();
		try {
			adminMemberService.updateMemberStatus(userNums, status, suspendDays, reason, adminNum);

			response.put("success", true);
			response.put("message", "상태 변경 성공");
			return ResponseEntity.ok(response);

		} catch (Exception e) {
			e.printStackTrace();
			response.put("success", false);
			response.put("message", "서버 오류 발생함: " + e.getMessage());
			return ResponseEntity.status(500).body(response);
		}
	}

	// ==========================================
	// ★ 추가됨: 회원 상세 정보 페이지 이동 및 데이터 전달
	// ==========================================
	@GetMapping("/admin/member/detail")
	public String memberDetail(@RequestParam("userNum") int userNum, Model model) {

		// 1. 서비스 계층 호출: 넘어온 userNum으로 해당 회원 정보 싹 긁어오기
		AdminMemberVO member = adminMemberService.getMemberDetail(userNum);
		if (member == null) {
			// 없는 회원 번호: 화면 오류(500) 대신 '페이지를 찾을 수 없어요'(404)
			throw new ResponseStatusException(HttpStatus.NOT_FOUND);
		}

		// 2. 뷰(HTML)로 데이터 넘기기: "member"라는 이름표를 붙여서 전달
		model.addAttribute("member", member);

		// 3. 이동할 뷰(HTML) 경로 반환 (파일명: adminMemberDetail.html)
		return "thviews/admin/adminMemberDetail";
	}

	// ==========================================
	// ★ 추가: 제재 이력 API (JSON 반환)
	// ==========================================
	@GetMapping("/admin/member/sanctions")
	@ResponseBody // 화면 이동이 아니라 데이터를 바로 던져줌!
	public ResponseEntity<List<AdminSanctionVO>> getSanctions(@RequestParam("userNum") int userNum) {
		List<AdminSanctionVO> list = adminMemberService.getSanctionHistory(userNum);
		return ResponseEntity.ok(list);
	}

}