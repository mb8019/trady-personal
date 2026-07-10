package kr.spring.board.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import kr.spring.board.vo.BoardFav;
import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;

@Mapper
public interface BoardMapper {

	List<BoardVO> findList(@Param("type") String type);

	List<BoardVO> findSearchList(@Param("type") String type, @Param("searchType") String searchType,
			@Param("keyword") String keyword);

	List<BoardVO> findCategoryList(@Param("category") String category);

	List<BoardVO> findCategorySearchList(@Param("category") String category, @Param("searchType") String searchType,
			@Param("keyword") String keyword);

	List<BoardVO> findSearchAll(@Param("searchType") String searchType, @Param("keyword") String keyword);

	List<BoardVO> findPreviewList(@Param("category") String category);

	List<BoardVO> findPopularList();

	List<BoardVO> findListByUserNum(@Param("userNum") Long userNum);

	BoardVO findByNum(@Param("boardNum") Long boardNum);

	int insert(BoardVO board);

	int update(BoardVO board);

	int increaseView(@Param("boardNum") Long boardNum);

	int softDelete(BoardVO board);

	List<BoardReplyVO> findReplies(@Param("boardNum") Long boardNum);

	int insertReply(BoardReplyVO reply);

	int updateReply(BoardReplyVO reply);

	int deleteReply(BoardReplyVO reply);

	int countLikes(@Param("boardNum") Long boardNum);

	int countLikeByUser(BoardFav boardFav);

	int insertLike(BoardFav boardFav);

	int deleteLike(BoardFav boardFav);
	

	String findUserRegion(@Param("userNum") Long userNum);

	List<BoardVO> findQuestionList(@Param("region") String region);

	List<BoardVO> findQuestionSearchList(@Param("region") String region, @Param("searchType") String searchType,
			@Param("keyword") String keyword);

	List<BoardVO> findQuestionPreview(@Param("region") String region);
}