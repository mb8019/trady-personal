package kr.spring.board.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;

@Mapper
public interface BoardMapper {

    /* 게시판 종류별 게시글 목록 */
    List<BoardVO> findList(
            @Param("type") String type
    );


    /* 게시글 검색 목록 */
    List<BoardVO> findSearchList(
            @Param("type") String type,
            @Param("searchType") String searchType,
            @Param("keyword") String keyword
    );


    /* 로그인한 회원이 작성한 게시글 목록 */
    List<BoardVO> findListByUserNum(
            @Param("userNum") Long userNum
    );


    /* 게시글 상세 */
    BoardVO findByNum(Long boardNum);


    /* 게시글 등록 */
    int insert(BoardVO board);


    /* 게시글 수정 */
    int update(BoardVO board);


    /* 게시글 조회수 증가 */
    int increaseView(Long boardNum);


    /* 게시글 삭제 처리 */
    int softDelete(Long boardNum);


    /* 댓글 목록 */
    List<BoardReplyVO> findReplies(Long boardNum);


    /* 댓글 등록 */
    int insertReply(BoardReplyVO reply);


    /* 댓글 삭제 */
    int deleteReply(Long replyNum);
}