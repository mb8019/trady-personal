package kr.spring.board.dao;

import kr.spring.board.vo.*;
import kr.spring.board.dao.*;
import kr.spring.board.service.*;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface BoardMapper {
    List<BoardVO> findList(@Param("type") String type);
    List<BoardVO> findMyPosts(@Param("userNum") Long userNum);
    BoardVO findByNum(Long boardNum);
    int insert(BoardVO board);
    int update(BoardVO board);
    int increaseView(Long boardNum);
    int softDelete(Long boardNum);

    // 댓글
    List<BoardReplyVO> findReplies(Long boardNum);
    int insertReply(BoardReplyVO reply);
    int deleteReply(Long replyNum);
}
