package kr.spring.adminMember.controller;

import kr.spring.adminMember.service.AdminMemberService;
import kr.spring.adminMember.vo.AdminMemberVO;
import kr.spring.adminMember.vo.AdminMemberSearchVO;
import kr.spring.util.PagingUtil; // PagingUtil 임포트 필수!
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam; // RequestParam 임포트 필수!

import java.util.List;

@Controller
@RequiredArgsConstructor
public class AdminMemberController {

    private final AdminMemberService adminMemberService;

    @GetMapping("/admin/member")
    public String memberList(
            AdminMemberSearchVO searchVO, 
            @RequestParam(value = "pageNum", defaultValue = "1") int currentPage, // 현재 페이지 번호 받기 (기본값 1)
            Model model) {
        
        // 1. 총 데이터 개수 구하기 (페이징 계산의 핵심 재료)
        int count = adminMemberService.getMemberCount(searchVO);
        
        // 2. 상태(status) 유지용 addKey 만들기 
        // 2페이지로 넘어갈 때 '정지' 상태 필터가 풀리는 걸 방지하기 위해 URL 뒤에 &status=2 를 붙여줌
        String addKey = "";
        if (searchVO.getStatus() != null) {
            addKey = "&status=" + searchVO.getStatus();
        }

        // 3. 페이징 처리 객체 생성 (네가 만든 PagingUtil 생성자 활용)
        // rowCount(한 화면에 10개), pageCount(하단 버튼 10개), pageUrl("member")
        PagingUtil page = new PagingUtil(
            searchVO.getSearchType(), 
            searchVO.getKeyword(), 
            currentPage, 
            count, 
            10, 
            10, 
            "member", 
            addKey
        );

        // 4. 실제 목록 데이터 가져오기 (매퍼에 던질 바구니 2개 투척!)
        List<AdminMemberVO> list = adminMemberService.getMemberList(searchVO, page);
        
        // 5. 화면(Thymeleaf)에 던져줄 데이터 모델에 담기
        model.addAttribute("count", count);             // 전체 회원 수 (시안의 '전체 회원 수 8,256명' 출력용)
        model.addAttribute("list", list);               // 회원 목록 데이터
        model.addAttribute("searchVO", searchVO);       // 검색 조건 (검색창에 친 글자 그대로 남겨두기 위함)
        model.addAttribute("page", page.getPage());     // 하단 페이징 버튼 HTML 덩어리
        
        // 🚨 주의: 아까 에러 났을 때처럼 파일명 오타 주의! (memberList.html 이면 thviews/admin/memberList 로 맞춰야 함)
        return "thviews/admin/adminMember"; 
    }
}