package kr.spring.notice.controller;

import java.util.List;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import kr.spring.notice.service.NoticeService;
import kr.spring.notice.vo.AdminNoticeVO;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("/admin/customer/notice")
public class NoticeController {

    private final NoticeService noticeService;

    /*
     * 공지사항 관리 목록 화면
     *
     * GET /admin/customer/notice
     */
    @GetMapping
    public String noticeList(
            @RequestParam(value = "keyfield", required = false)
            String keyfield,

            @RequestParam(value = "keyword", required = false)
            String keyword,

            Model model) {

    	AdminNoticeVO noticeVO = new AdminNoticeVO();

        noticeVO.setKeyfield(keyfield);
        noticeVO.setKeyword(keyword);

        // 공지사항 목록
        List<AdminNoticeVO> noticeList =
                noticeService.selectNoticeList(noticeVO);

        // 전체 공지사항 수
        int noticeCount =
                noticeService.selectNoticeCount(noticeVO);

        // 중요 공지사항 수
        int importantCount =
                noticeService.selectImportantCount();

        model.addAttribute("noticeList", noticeList);
        model.addAttribute("noticeCount", noticeCount);
        model.addAttribute("importantCount", importantCount);

        // 검색값 유지
        model.addAttribute("keyfield", keyfield);
        model.addAttribute("keyword", keyword);

        // 사이드바 활성 메뉴
        model.addAttribute("activeMenu", "notice");

        return "thviews/admin/adminNotice";
    }


    /*
     * 공지사항 등록 화면
     *
     * GET /admin/customer/notice/write
     */
    @GetMapping("/write")
    public String noticeWriteForm(Model model) {

        model.addAttribute("noticeVO", new AdminNoticeVO());
        model.addAttribute("activeMenu", "notice");

        return "thviews/admin/adminNoticeWrite";
    }


    /*
     * 공지사항 상세 화면
     *
     * GET /admin/customer/notice/detail?noticeNum=1
     */
    @GetMapping("/detail")
    public String noticeDetail(
            @RequestParam("noticeNum") Long noticeNum,
            Model model) {

        // 조회수 증가
        noticeService.updateHit(noticeNum);

        // 상세 조회
        AdminNoticeVO notice =
                noticeService.selectNotice(noticeNum);

        if (notice == null) {
            return "redirect:/admin/customer/notice";
        }

        model.addAttribute("notice", notice);
        model.addAttribute("activeMenu", "notice");

        return "thviews/admin/adminNoticeDetail";
    }


    /*
     * 공지사항 수정 화면
     *
     * GET /admin/customer/notice/update?noticeNum=1
     */
    @GetMapping("/update")
    public String noticeUpdateForm(
            @RequestParam("noticeNum") Long noticeNum,
            Model model) {

    	AdminNoticeVO notice =
                noticeService.selectNotice(noticeNum);

        if (notice == null) {
            return "redirect:/admin/customer/notice";
        }

        model.addAttribute("notice", notice);
        model.addAttribute("activeMenu", "notice");

        return "thviews/admin/adminNoticeUpdate";
    }
   
}