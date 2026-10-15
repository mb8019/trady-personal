package kr.spring.faq.controller;

import java.util.List;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import kr.spring.faq.service.FaqService;
import kr.spring.faq.vo.AdminFaqVO;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("/admin/customer/faq")
public class FaqController {

    private final FaqService faqService;

    /*
     * FAQ 관리 목록 화면
     *
     * GET /admin/customer/faq
     */
    @GetMapping
    public String faqList(
            @RequestParam(value = "keyfield", required = false)
            String keyfield,

            @RequestParam(value = "keyword", required = false)
            String keyword,

            Model model) {

        AdminFaqVO faqVO = new AdminFaqVO();

        // 검색 조건 저장
        faqVO.setKeyfield(keyfield);
        faqVO.setKeyword(keyword);

        // FAQ 목록
        List<AdminFaqVO> faqList =
                faqService.selectFaqList(faqVO);

        // 검색 조건을 반영한 FAQ 개수
        int faqCount =
                faqService.selectFaqCount(faqVO);

        model.addAttribute("faqList", faqList);
        model.addAttribute("faqCount", faqCount);

        // 검색값 유지
        model.addAttribute("keyfield", keyfield);
        model.addAttribute("keyword", keyword);

        // 관리자 사이드바 활성화
        model.addAttribute("activeMenu", "faq");

        return "thviews/admin/adminFaq";
    }


    /*
     * FAQ 등록 화면
     *
     * GET /admin/customer/faq/write
     */
    @GetMapping("/write")
    public String faqWriteForm(Model model) {

        // 등록은 목록 화면의 '자주 묻는 질문 추가' 창에서 처리 (별도 등록 화면 템플릿은 없음) → 목록으로 이동
        return "redirect:/admin/customer/faq";
    }


    /*
     * FAQ 수정 화면
     *
     * GET /admin/customer/faq/update?faqId=1
     */
    @GetMapping("/update")
    public String faqUpdateForm(
            @RequestParam("faqId") Long faqId,
            Model model) {

        AdminFaqVO faq =
                faqService.selectFaq(faqId);

        if (faq == null) {
            return "redirect:/admin/customer/faq";
        }

        // 수정도 목록 화면에서 바로 처리 (별도 수정 화면 템플릿은 없음) → 목록으로 이동
        return "redirect:/admin/customer/faq";
    }
}