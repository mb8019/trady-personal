package kr.spring.board.service;

import kr.spring.board.vo.*;
import kr.spring.board.dao.*;
import kr.spring.board.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

/**
 * 커뮤니티(게시판) 서비스
 */
@Service
@RequiredArgsConstructor
public class BoardService {

    private final BoardMapper boardMapper;

    public List<BoardVO> list(String type) {
        return boardMapper.findList(type);
    }

    /* 내가 작성한 게시글 목록 */
    public List<BoardVO> myPosts(Long userNum) {
        return boardMapper.findMyPosts(userNum);
    }

    @Transactional
    public BoardVO detail(Long boardNum) {
        boardMapper.increaseView(boardNum);
        return boardMapper.findByNum(boardNum);
    }

    public void write(BoardVO board) {
        boardMapper.insert(board);
    }

    public void modify(BoardVO board) {
        boardMapper.update(board);
    }

    public void remove(Long boardNum) {
        boardMapper.softDelete(boardNum);
    }

    // 댓글
    public List<BoardReplyVO> replies(Long boardNum) {
        return boardMapper.findReplies(boardNum);
    }

    public void addReply(BoardReplyVO reply) {
        boardMapper.insertReply(reply);
    }

    public void removeReply(Long replyNum) {
        boardMapper.deleteReply(replyNum);
    }
}
