package kr.spring.board.controller;

import kr.spring.board.vo.*;
import kr.spring.board.dao.*;
import kr.spring.board.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * 커뮤니티(게시판) 컨트롤러
 */
@Controller
@RequiredArgsConstructor
public class BoardController {

    private final BoardService boardService;

    /* ===== 화면 ===== */
    @GetMapping("/board-list.html")
    public String list() { return "thviews/board/board-list"; }

    @GetMapping("/board-detail.html")
    public String detail() { return "thviews/board/board-detail"; }

    @GetMapping("/board-write.html")
    public String write() { return "thviews/board/board-write"; }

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

    @PostMapping("/api/boards")
    @ResponseBody
    public String apiWrite(@RequestBody BoardVO board) {
        // 커뮤니티 글은 TYPE=FREE 로 고정 (NOTICE 는 관리자 공지)
        if (board.getType() == null || board.getType().isEmpty()) board.setType("FREE");
        // TODO(보안): userNum 은 세션/인증 사용자에서 설정하는 것을 권장
        //   예) board.setUserNum(loginMember.getUserNum());
        boardService.write(board);
        return "ok";
    }

    @DeleteMapping("/api/boards/{boardNum}")
    @ResponseBody
    public String apiDelete(@PathVariable Long boardNum) {
        boardService.remove(boardNum);   // IS_DELETED = 1 (소프트 삭제)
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
