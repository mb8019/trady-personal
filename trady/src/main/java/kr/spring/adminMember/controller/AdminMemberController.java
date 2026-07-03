package kr.spring.adminMember.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.adminMember.service.AdminMemberService;
import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.util.PagingUtil; // 💡 PagingUtil 임포트 필수!

@Controller
@RequestMapping("/admin")
public class AdminMemberController {

	@Autowired
	private AdminMemberService service;

	// 최종 주소: /admin/member
	@GetMapping("/member")
	public String adminMember(
			@RequestParam(required = false, defaultValue = "1") int pageNum, // 💡 현재 페이지 번호 (기본값 1)
			@RequestParam(required = false) String searchType,
			@RequestParam(required = false) String keyword,
			Model model) {
		
		// 1. 검색 조건에 맞는 회원 수 가져오기 (페이징 계산용)
		int count = service.getTotalCount(searchType, keyword);
		
		// 2. PagingUtil 객체 생성 (한 페이지당 10개 항목, 블럭당 10페이지)
		// 생성자 파라미터: currentPage, count, rowCount, pageCount, pageUrl
		PagingUtil page = new PagingUtil(searchType, keyword, pageNum, count, 10, 10, "/admin/member");

		// 3. 페이징 구간에 맞는 회원 리스트 조회 (startRow와 endRow 사용)
		List<AdminMemberVO> list = service.getMemberList(searchType, keyword, page.getStartRow(), page.getEndRow());
		
		// 4. 데이터를 통째로 Model에 담아서 Thymeleaf로 토스!
		model.addAttribute("totalCount", count); // 💡 상단 카드에는 검색/전체 필터링된 총 인원 표시
		model.addAttribute("list", list);
		
		// 💡 페이징 버튼 HTML 문자열을 화면에 전달하기 위해 반드시 필요!
		model.addAttribute("pageHtml", page.getPage().toString());
		
		// 검색어 유지를 위해 기존 키값 바인딩
		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/admin/adminMember";
	}
	
	// 🎯 배치 처리 메서드 (기존 완벽한 로직 그대로 유지!)
	@PostMapping("/updateStatusBatch")
	@ResponseBody
	public Map<String, Object> updateStatusBatch(@RequestBody Map<String, Object> params) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        @SuppressWarnings("unchecked")
	        List<Integer> userNums = (List<Integer>) params.get("userNums");
	        int status = Integer.parseInt(params.get("status").toString());
	        
	        if (userNums != null && !userNums.isEmpty()) {
	            for (Integer userNum : userNums) {
	                if (userNum != null) { 
	                    service.changeMemberStatus(userNum, status);
	                }
	            }
	        }
	        
	        response.put("success", true);
	        response.put("message", "상태가 성공적으로 변경되었습니다.");
	    } catch (Exception e) {
	        response.put("success", false);
	        response.put("message", "처리 중 오류 발생: " + e.getMessage());
	        e.printStackTrace();
	    }
	    return response;
	}
}