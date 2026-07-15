package kr.spring.notice.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import kr.spring.member.vo.PrincipalDetails;
import kr.spring.notice.service.NoticeService;
import kr.spring.notice.vo.AdminNoticeVO;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin/customer/notice")
public class RestNoticeController {

    private final NoticeService noticeService;

    /*
     * 공지사항 등록
     *
     * POST /admin/customer/notice/write
     */
    @PostMapping("/write")
    public Map<String, String> writeNotice(
    		AdminNoticeVO noticeVO,
            @AuthenticationPrincipal PrincipalDetails principal) {

        Map<String, String> map = new HashMap<>();

        if (principal == null) {
            map.put("result", "notLoggedIn");
            return map;
        }

        /*
         * NOTICE.MEM_NUM에는 로그인한 관리자의
         * USERS.USER_NUM 값을 저장
         */
        Long memNum =
                principal.getMemberVO().getUserNum();

        noticeVO.setMemNum(memNum);

        noticeService.insertNotice(noticeVO);

        map.put("result", "success");

        return map;
    }


    /*
     * 공지사항 수정
     *
     * POST /admin/customer/notice/update
     */
    @PostMapping("/update")
    public Map<String, String> updateNotice(
    		AdminNoticeVO noticeVO) {

        Map<String, String> map = new HashMap<>();

        AdminNoticeVO dbNotice =
                noticeService.selectNotice(
                        noticeVO.getNoticeNum()
                );

        if (dbNotice == null) {
            map.put("result", "notFound");
            return map;
        }

        noticeService.updateNotice(noticeVO);

        map.put("result", "success");

        return map;
    }


    /*
     * 공지사항 삭제
     *
     * POST /admin/customer/notice/delete
     */
    @PostMapping("/delete")
    public Map<String, String> deleteNotice(
            @RequestParam("noticeNum") Long noticeNum) {

        Map<String, String> map = new HashMap<>();

        AdminNoticeVO notice =
                noticeService.selectNotice(noticeNum);

        if (notice == null) {
            map.put("result", "notFound");
            return map;
        }

        noticeService.deleteNotice(noticeNum);

        map.put("result", "success");

        return map;
    }
}