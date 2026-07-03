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

@Controller
@RequestMapping("/admin")
public class AdminMemberController {

	@Autowired
	private AdminMemberService service;

	// 최종 주소: /admin/member
	// 1. @RequestParam(required = false)를 사용하여 검색 파라미터가 없어도 에러가 나지 않게 함
	@GetMapping("/member")
	public String adminMember(
			@RequestParam(required = false) String searchType,
			@RequestParam(required = false) String keyword,
			Model model) {
		
		// 2. 전체 회원 수 가져오기 (헤더의 8,256명 자리에 들어갈 값)
		model.addAttribute("totalCount", service.getTotalCount());

		// 3. 검색 조건이 포함된 회원 리스트 가져오기
		model.addAttribute("list", service.getMemberList(searchType, keyword));
		
		// 4. 검색어 유지 (검색 후에도 입력창에 검색어 남겨두기)
		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/admin/adminMember";
	}
	
	// 🎯 여기부터가 수정된 배치 처리 메서드!
	@PostMapping("/updateStatusBatch")
	@ResponseBody
	public Map<String, Object> updateStatusBatch(@RequestBody Map<String, Object> params) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        // 1. HTML에서 보낸 JSON 리스트와 상태값을 받아옴
	        @SuppressWarnings("unchecked") // 타입 캐스팅 경고 숨기기 (선택 사항)
	        List<Integer> userNums = (List<Integer>) params.get("userNums");
	        int status = Integer.parseInt(params.get("status").toString());
	        
	        // 2. 서비스 호출 전 방어 로직 추가!
	        // JS에서 넘어온 리스트가 비어있지 않을 때만 실행
	        if (userNums != null && !userNums.isEmpty()) {
	            for (Integer userNum : userNums) {
	                // 🚨 핵심: 리스트 안에 혹시 모를 null 값이 껴있으면 무시하도록 if문 추가!
	                if (userNum != null) { 
	                    service.changeMemberStatus(userNum, status);
	                }
	            }
	        }
	        
	        response.put("success", true);
	        response.put("message", "상태가 성공적으로 변경되었습니다.");
	    } catch (Exception e) {
	        // 에러가 나더라도 브라우저에 500 에러를 띄우지 않고, JSON으로 예쁘게 메시지만 전달함
	        response.put("success", false);
	        response.put("message", "처리 중 오류 발생: " + e.getMessage());
	        e.printStackTrace(); // 콘솔창에 실제 에러 원인 출력 (디버깅용)
	    }
	    return response;
	}
}