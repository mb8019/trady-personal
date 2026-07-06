package kr.spring.board.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.board.dao.BoardMapper;
import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;
import lombok.RequiredArgsConstructor;

/**
 * 커뮤니티(게시판) 서비스
 */
@Service
@RequiredArgsConstructor
public class BoardService {

    private final BoardMapper boardMapper;


    /* 게시판 종류별 게시글 목록 */
    public List<BoardVO> list(String type) {
        return boardMapper.findList(type);
    }


    /* 게시글 검색 목록 */
    public List<BoardVO> searchList(
            String type,
            String searchType,
            String keyword) {

        return boardMapper.findSearchList(
                type,
                searchType,
                keyword
        );
    }


    /* 로그인한 회원이 작성한 게시글 목록 */
    public List<BoardVO> myPosts(Long userNum) {
        return boardMapper.findListByUserNum(userNum);
    }


    /* 게시글 상세 조회 및 조회수 증가 */
    @Transactional
    public BoardVO detail(Long boardNum) {

        boardMapper.increaseView(boardNum);

        return boardMapper.findByNum(boardNum);
    }


    /* 게시글 작성 */
    public void write(BoardVO board) {
        boardMapper.insert(board);
    }


    /* 게시글 수정 */
    public void modify(BoardVO board) {
        boardMapper.update(board);
    }


    /* 게시글 삭제 */
    public void remove(Long boardNum) {
        boardMapper.softDelete(boardNum);
    }


    /* 댓글 목록 */
    public List<BoardReplyVO> replies(Long boardNum) {
        return boardMapper.findReplies(boardNum);
    }


    /* 댓글 작성 */
    public void addReply(BoardReplyVO reply) {
        boardMapper.insertReply(reply);
    }


    /* 댓글 삭제 */
    public void removeReply(Long replyNum) {
        boardMapper.deleteReply(replyNum);
    }
}