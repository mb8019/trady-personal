package kr.spring.board.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import kr.spring.board.vo.BoardFav;
import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;

@Mapper
public interface BoardMapper {

	/*
	 * ================================================== 기본 게시글 목록 / 검색
	 * ==================================================
	 */

	List<BoardVO> findList(@Param("type") String type);

	List<BoardVO> findSearchList(@Param("type") String type, @Param("searchType") String searchType,
			@Param("keyword") String keyword);

	List<BoardVO> findCategoryList(@Param("category") String category);

	List<BoardVO> findCategorySearchList(@Param("category") String category, @Param("searchType") String searchType,
			@Param("keyword") String keyword);

	List<BoardVO> findSearchAll(@Param("searchType") String searchType, @Param("keyword") String keyword);

	/*
	 * ================================================== 커뮤니티 메인 미리보기
	 * ==================================================
	 */

	List<BoardVO> findPreviewList(@Param("category") String category);

	/** 기존 코드 호환용 인기글 목록 */
	List<BoardVO> findPopularList();

	/** 최근 게시글 미리보기 */
	List<BoardVO> findRecentList(@Param("limit") int limit);

	/*
	 * ================================================== 인기글 페이징
	 *
	 * tab 값 예시: today / week / region category가 null 또는 빈 문자열이면 전체 카테고리 region은 지역
	 * 인기 탭일 때만 사용 ==================================================
	 */

	List<BoardVO> findPopularPage(@Param("tab") String tab, @Param("category") String category,
			@Param("region") String region, @Param("searchType") String searchType, @Param("keyword") String keyword,
			@Param("offset") int offset, @Param("size") int size);

	int countPopularList(@Param("tab") String tab, @Param("category") String category, @Param("region") String region,
			@Param("searchType") String searchType, @Param("keyword") String keyword);

	/*
	 * ================================================== 내 활동 - 작성한 글
	 * ==================================================
	 */

	/** 기존 내가 작성한 글 목록 */
	List<BoardVO> findListByUserNum(@Param("userNum") Long userNum);

	List<BoardVO> findPostsByUserNumPage(@Param("userNum") Long userNum, @Param("offset") int offset,
			@Param("size") int size);

	int countPostsByUserNum(@Param("userNum") Long userNum);

	/*
	 * ================================================== 내 활동 - 댓글 단 글
	 *
	 * 댓글 개수가 아니라 사용자가 댓글을 단 게시글을 중복 없이 조회
	 * ==================================================
	 */

	List<BoardVO> findRepliedPostsByUserNumPage(@Param("userNum") Long userNum, @Param("offset") int offset,
			@Param("size") int size);

	int countRepliedPostsByUserNum(@Param("userNum") Long userNum);

	/*
	 * ================================================== 내 활동 - 좋아요한 글
	 * ==================================================
	 */

	List<BoardVO> findLikedPostsByUserNumPage(@Param("userNum") Long userNum, @Param("offset") int offset,
			@Param("size") int size);

	int countLikedPostsByUserNum(@Param("userNum") Long userNum);

	/*
	 * ================================================== 내 활동 - 저장한 글
	 *
	 * BOARD_BOOKMARKS 테이블을 추가한 뒤 사용하는 메서드
	 * ==================================================
	 */

	List<BoardVO> findSavedPostsByUserNumPage(@Param("userNum") Long userNum, @Param("offset") int offset,
			@Param("size") int size);

	int countSavedPostsByUserNum(@Param("userNum") Long userNum);

	int countSaveByUser(@Param("boardNum") Long boardNum, @Param("userNum") Long userNum);

	int insertSave(@Param("boardNum") Long boardNum, @Param("userNum") Long userNum);

	int deleteSave(@Param("boardNum") Long boardNum, @Param("userNum") Long userNum);

	/*
	 * ================================================== 게시글 상세 / 등록 / 수정 / 삭제
	 * ==================================================
	 */

	BoardVO findByNum(@Param("boardNum") Long boardNum);

	int insert(BoardVO board);

	int update(BoardVO board);

	int increaseView(@Param("boardNum") Long boardNum);

	int softDelete(BoardVO board);

	/*
	 * ================================================== 댓글
	 * ==================================================
	 */

	List<BoardReplyVO> findReplies(@Param("boardNum") Long boardNum);

	int insertReply(BoardReplyVO reply);

	int updateReply(BoardReplyVO reply);

	int deleteReply(BoardReplyVO reply);

	/*
	 * ================================================== 좋아요
	 * ==================================================
	 */

	int countLikes(@Param("boardNum") Long boardNum);

	int countLikeByUser(BoardFav boardFav);

	int insertLike(BoardFav boardFav);

	int deleteLike(BoardFav boardFav);

	/*
	 * ================================================== 지역 기반 동네질문
	 * ==================================================
	 */

	String findUserRegion(@Param("userNum") Long userNum);

	List<BoardVO> findQuestionList(@Param("region") String region);

	List<BoardVO> findQuestionSearchList(@Param("region") String region, @Param("searchType") String searchType,
			@Param("keyword") String keyword);

	List<BoardVO> findQuestionPreview(@Param("region") String region);
}
