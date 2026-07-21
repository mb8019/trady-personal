package kr.spring.customer.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import kr.spring.customer.service.CustomerService;
import kr.spring.customer.vo.InquiryVO;
import kr.spring.faq.vo.AdminFaqVO;
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("/customer")
public class CustomerController {

    private final CustomerService customerService;
    private final MemberService memberService;
   

    /*
     * 문의 작성 페이지
     */
    @GetMapping("/inquiry/write")
    public String inquiryWriteForm() {

        return "thviews/customer/inquiry-write";
    }


    /*
     * 문의 등록
     */
    @PostMapping("/inquiry/write")
    @ResponseBody
    public Map<String, String> writeInquiry(
            InquiryVO inquiry,
            Authentication authentication) {

        Map<String, String> map = new HashMap<>();

        // 로그인하지 않은 경우
        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {

            map.put("result", "logout");
            return map;
        }

        // Spring Security에 저장된 로그인 아이디
        String userId = authentication.getName();

        // 아이디로 회원 정보 조회
        MemberVO member =
                memberService.selectMemberByUserId(userId);

        if (member == null) {

            map.put("result", "memberNotFound");
            return map;
        }

        // 로그인 회원번호를 문의 VO에 저장
        inquiry.setUserNum(member.getUserNum());

        // 문의 등록
        customerService.insertInquiry(inquiry);

        map.put("result", "success");

        return map;
    }


    /*
     * 내 문의 목록
     */
    @GetMapping("/inquiry/list")
    public String inquiryList(
            Authentication authentication,
            Model model) {

        // 로그인하지 않은 경우 로그인 페이지로 이동
        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {

            return "redirect:/member/login";
        }

        // 로그인한 사용자의 아이디
        String userId = authentication.getName();

        // 아이디로 회원 정보 조회
        MemberVO member =
                memberService.selectMemberByUserId(userId);

        // 회원 정보를 찾지 못한 경우
        if (member == null) {

            return "redirect:/member/login";
        }

        // 로그인 회원 번호
        Long userNum = member.getUserNum();

        // 로그인한 사용자가 작성한 문의 목록
        List<InquiryVO> list =
                customerService.findInquiries(userNum);

        // HTML에서 사용할 데이터 전달
        model.addAttribute("list", list);

        return "thviews/customer/inquiry-list";
    }
    /*
     * 문의 상세
     */
    @GetMapping("/inquiry/detail")
    public String inquiryDetail(
            @RequestParam("inqNum") Long inqNum,
            Authentication authentication,
            Model model) {

        // 로그인하지 않은 경우
        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {

            return "redirect:/member/login";
        }

        // 로그인 아이디
        String userId = authentication.getName();

        // 회원 조회
        MemberVO member =
                memberService.selectMemberByUserId(userId);

        if (member == null) {
            return "redirect:/member/login";
        }

        // 문의 조회
        InquiryVO inquiry =
                customerService.findInquiry(inqNum);

        // 존재하지 않는 문의
        if (inquiry == null) {
            return "redirect:/customer/inquiry/list";
        }

        // 자신의 문의만 조회 가능
        if (!member.getUserNum().equals(inquiry.getUserNum())) {
            return "redirect:/customer/inquiry/list";
        }

        model.addAttribute("inquiry", inquiry);

        return "thviews/customer/inquiry-detail";
    }
    
//    /*
//     * FAQ 목록
//     */
   @GetMapping("/faq")
   public String faq(Model model) {

        model.addAttribute(
            "faqList",
          customerService.selectFaqList()
       );

      return "thviews/customer/faq-list";
   }

//   공지사항 목록
   @GetMapping("/notice/list")
   public String noticeList(Model model) {

       model.addAttribute("list",
               customerService.findNotices());

       return "thviews/customer/notice-list";
   }
// 공지사항 상세
   @GetMapping("/notice/detail")
   public String noticeDetail(@RequestParam Long noticeNum,
                              Model model) {

       customerService.increaseNoticeHit(noticeNum);

       model.addAttribute("notice",
               customerService.findNotice(noticeNum));

       return "thviews/customer/notice-detail";
   }
    
}