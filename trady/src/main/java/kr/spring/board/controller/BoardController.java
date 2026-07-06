package kr.spring.board.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import kr.spring.board.service.BoardService;
import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;

/**
 * 커뮤니티(게시판) 컨트롤러
 * - 조원 버전(회원 연동 인증 + 자유게시판/내 글 목록) + 기존 삭제 API 병합본
 */
@Controller
public class BoardController {

    private final BoardService boardService;
    private final MemberService memberService;

    public BoardController(BoardService boardService,
                           @Qualifier("memberServiceImpl") MemberService memberService) {
        this.boardService = boardService;
        this.memberService = memberService;
    }

    /* 로그인 회원 조회 (비로그인이면 null) */
    private MemberVO loginMember(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {
            return null;
        }
        return memberService.selectMemberByUserId(authentication.getName());
    }

    /* ===== 화면 ===== */

    /* 커뮤니티 메인: 인기글 + 공지사항 */
    @GetMapping({ "/board-list.html", "/board-main-list.html" })
    public String mainList() {
        return "thviews/board/board-main-list";
    }

    /* 자유게시판 목록 */
    @GetMapping("/board-free-list.html")
    public String freeList(Authentication authentication, Model model) {
        MemberVO loginMember = loginMember(authentication);
        if (loginMember != null) model.addAttribute("loginMember", loginMember);
        model.addAttribute("boardList", boardService.list("FREE"));
        return "thviews/board/board-free-list";
    }

    /* 내가 작성한 게시글 목록 */
    @GetMapping("/board/my-posts")
    public String myPosts(Authentication authentication, Model model) {
        MemberVO loginMember = loginMember(authentication);
        if (loginMember == null) return "redirect:/member/login";
        model.addAttribute("loginMember", loginMember);
        model.addAttribute("myPostList", boardService.myPosts(loginMember.getUserNum()));
        model.addAttribute("myPostsMode", true);
        return "thviews/board/board-free-list";
    }

    @GetMapping("/board-detail.html")
    public String detail() {
        return "thviews/board/board-detail";
    }

    @GetMapping("/board-write.html")
    public String write() {
        return "thviews/board/board-write";
    }

    /* ===== 데이터 API ===== */
    @GetMapping("/api/boards")
    @ResponseBody
    public List<BoardVO> apiList(@RequestParam(required = false) String type) {
        return boardService.list(type);
    }

    @GetMapping("/api/boards/{boardNum}")
    @ResponseBody
    public BoardVO apiDetail(@PathVariable Long boardNum) {
        return boardService.detail(boardNum);
    }

    /* 게시글 작성 — 로그인 회원을 작성자로 지정 */
    @PostMapping("/api/boards")
    @ResponseBody
    public String apiWrite(@RequestBody BoardVO board, Authentication authentication) {
        MemberVO loginMember = loginMember(authentication);
        if (loginMember == null) return "loginRequired";
        // 커뮤니티 글은 TYPE=FREE 로 고정 (NOTICE 는 관리자 공지)
        if (board.getType() == null || board.getType().isEmpty()) board.setType("FREE");
        board.setUserNum(loginMember.getUserNum());
        boardService.write(board);
        return "ok";
    }

    /* 게시글 삭제 (소프트 삭제, IS_DELETED = 1) */
    @DeleteMapping("/api/boards/{boardNum}")
    @ResponseBody
    public String apiDelete(@PathVariable Long boardNum) {
        boardService.remove(boardNum);
        return "ok";
    }

    @GetMapping("/api/boards/{boardNum}/replies")
    @ResponseBody
    public List<BoardReplyVO> apiReplies(@PathVariable Long boardNum) {
        return boardService.replies(boardNum);
    }

    @PostMapping("/api/boards/{boardNum}/replies")
    @ResponseBody
    public String apiAddReply(@PathVariable Long boardNum, @RequestBody BoardReplyVO reply) {
        reply.setBoardNum(boardNum);
        boardService.addReply(reply);
        return "ok";
    }
}
