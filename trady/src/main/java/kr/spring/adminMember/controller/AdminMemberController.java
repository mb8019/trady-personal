package kr.spring.adminMember.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.adminMember.service.AdminMemberService;
import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.util.PagingUtil;
import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/admin")
@RequiredArgsConstructor // 💡 생성자 주입 방식으로 더 깔끔하게!
public class AdminMemberController {

	private final AdminMemberService service; 

	// 1. [회원 목록 조회] (필터링 + 검색 + 페이징)
	@GetMapping("/member")
	public String adminMember(
			@RequestParam(required = false, defaultValue = "0") Integer status, // 💡 상태 필터 추가
			@RequestParam(required = false, defaultValue = "1") int pageNum,
			@RequestParam(required = false) String searchType,
			@RequestParam(required = false) String keyword,
			Model model) {
		
		int count = service.getTotalCount(status, searchType, keyword);
		
		// PagingUtil 호출 시 상태값(status)도 URL에 포함되도록 주의!
		PagingUtil page = new PagingUtil(searchType, keyword, pageNum, count, 10, 10, "/admin/member");

		List<AdminMemberVO> list = service.getMemberList(status, searchType, keyword, page.getStartRow(), page.getEndRow());
		
		model.addAttribute("list", list);
		model.addAttribute("pageHtml", page.getPage().toString());
		model.addAttribute("status", status); // 💡 화면에 현재 필터 상태 유지용
		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/admin/adminMember";
	}
	
	// 2. [회원 상세 조회] 
	@GetMapping("/memberDetail")
	public String memberDetail(@RequestParam int userNum, Model model) {
		AdminMemberVO member = service.getMemberDetail(userNum);
		model.addAttribute("member", member);
		return "thviews/admin/memberDetail";
	}
	
	// 3. [회원 제재 처리] (정지)
	@PostMapping("/suspendMember")
	@ResponseBody
	public Map<String, Object> suspendMember(@RequestBody AdminMemberVO vo) {
		Map<String, Object> response = new HashMap<>();
		try {
			service.suspendMember(vo); // 서비스의 상태 변경 + 이력 저장 로직 호출
			response.put("success", true);
		} catch (Exception e) {
			response.put("success", false);
			response.put("message", e.getMessage());
		}
		return response;
	}
	
	// 4. [회원 탈퇴 처리]
	@PostMapping("/withdrawMember")
	@ResponseBody
	public Map<String, Object> withdrawMember(@RequestBody AdminMemberVO vo) {
		Map<String, Object> response = new HashMap<>();
		try {
			service.withdrawMember(vo);
			response.put("success", true);
		} catch (Exception e) {
			response.put("success", false);
			response.put("message", e.getMessage());
		}
		return response;
	}

	// 5. [기존 유지] 배치 상태 변경 (여러 명 한 번에 정지/해제할 때 사용)
	@PostMapping("/updateStatusBatch")
	@ResponseBody
	public Map<String, Object> updateStatusBatch(@RequestBody Map<String, Object> params) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        @SuppressWarnings("unchecked")
	        List<Integer> userNums = (List<Integer>) params.get("userNums");
	        int status = Integer.parseInt(params.get("status").toString());
	        
	        if (userNums != null) {
	            for (Integer userNum : userNums) {
	                service.activateMember(userNum); // 서비스의 활성화 메서드 활용
	            }
	        }
	        response.put("success", true);
	    } catch (Exception e) {
	        response.put("success", false);
	    }
	    return response;
	}
}