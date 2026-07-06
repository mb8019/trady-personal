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
        boardService.write(board);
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
