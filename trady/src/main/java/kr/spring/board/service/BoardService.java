package kr.spring.board.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.board.dao.BoardMapper;
import kr.spring.board.vo.BoardFav;
import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BoardService {

	private static final int DEFAULT_PAGE_SIZE = 10;
	private static final int MAX_PAGE_SIZE = 50;

	private final BoardMapper boardMapper;

	/*
	 * ================================================== 기본 게시글 목록 / 검색
	 * ==================================================
	 */

	public List<BoardVO> list(String type) {
		return boardMapper.findList(type);
	}

	public List<BoardVO> searchList(String type, String searchType, String keyword) {
		return boardMapper.findSearchList(type, searchType, keyword);
	}

	/*
	 * ================================================== 카테고리별 게시글
	 * ==================================================
	 */

	/**
	 * 전체 지역에서 카테고리별 게시글 조회
	 */
	public List<BoardVO> categoryList(String category) {
		return boardMapper.findCategoryList(category);
	}

	/**
	 * 특정 지역의 카테고리별 게시글 조회
	 *
	 * 예: region = "서울 강남구" category = "REVIEW"
	 */
	public List<BoardVO> categoryList(String category, String region) {
		return boardMapper.findCategoryListByRegion(category, emptyToNull(region));
	}

	public List<BoardVO> categorySearchList(String category, String searchType, String keyword) {

		return boardMapper.findCategorySearchList(category, searchType, keyword);
	}

	/**
	 * 특정 지역 + 카테고리 + 검색
	 */
	public List<BoardVO> categorySearchList(String category, String region, String searchType, String keyword) {

		return boardMapper.findCategorySearchListByRegion(category, emptyToNull(region),
				normalizeSearchType(searchType), trimToEmpty(keyword));
	}

	public List<BoardVO> searchAll(String searchType, String keyword) {

		return boardMapper.findSearchAll(searchType, keyword);
	}

	/*
	 * ================================================== 커뮤니티 메인
	 * ==================================================
	 */

	/**
	 * 기존 코드 호환용
	 *
	 * 전체 지역에서 카테고리 미리보기
	 */
	public List<BoardVO> preview(String category) {
		return boardMapper.findPreviewList(category, null);
	}

	/**
	 * 지역별 커뮤니티 메인 카테고리 미리보기
	 *
	 * 예: category = REVIEW region = 서울 강남구
	 */
	public List<BoardVO> preview(String category, String region) {

		return boardMapper.findPreviewList(category, emptyToNull(region));
	}

	/**
	 * 기존 컨트롤러 호환용 인기글
	 */
	public List<BoardVO> popular() {
		return boardMapper.findPopularList();
	}

	public List<BoardVO> recent(int limit) {

		int safeLimit = Math.max(1, Math.min(limit, 20));

		return boardMapper.findRecentList(safeLimit);
	}

	/**
	 * 인기글 페이지
	 *
	 * region: 서울 강남구 부산 해운대구 제주 제주시
	 */
	public List<BoardVO> popularPage(String tab, String category, String region, String searchType, String keyword,
			int page, int size) {

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);

		int offset = (safePage - 1) * safeSize;

		return boardMapper.findPopularPage(tab, emptyToNull(category), emptyToNull(region),
				normalizeSearchType(searchType), trimToEmpty(keyword), offset, safeSize);
	}

	public int popularCount(String tab, String category, String region, String searchType, String keyword) {

		return boardMapper.countPopularList(tab, emptyToNull(category), emptyToNull(region),
				normalizeSearchType(searchType), trimToEmpty(keyword));
	}

	/*
	 * ================================================== 내 활동 - 작성한 글
	 * ==================================================
	 */

	public List<BoardVO> myPosts(Long userNum) {
		return boardMapper.findListByUserNum(userNum);
	}

	public List<BoardVO> myPostsPage(Long userNum, int page, int size) {

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);

		int offset = (safePage - 1) * safeSize;

		return boardMapper.findPostsByUserNumPage(userNum, offset, safeSize);
	}

	public int myPostsCount(Long userNum) {
		return boardMapper.countPostsByUserNum(userNum);
	}

	/*
	 * ================================================== 내 활동 - 댓글 단 글
	 * ==================================================
	 */

	public List<BoardVO> myRepliedPostsPage(Long userNum, int page, int size) {

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);

		int offset = (safePage - 1) * safeSize;

		return boardMapper.findRepliedPostsByUserNumPage(userNum, offset, safeSize);
	}

	public int myRepliedPostsCount(Long userNum) {
		return boardMapper.countRepliedPostsByUserNum(userNum);
	}

	/*
	 * ================================================== 내 활동 - 좋아요한 글
	 * ==================================================
	 */

	public List<BoardVO> myLikedPostsPage(Long userNum, int page, int size) {

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);

		int offset = (safePage - 1) * safeSize;

		return boardMapper.findLikedPostsByUserNumPage(userNum, offset, safeSize);
	}

	public int myLikedPostsCount(Long userNum) {
		return boardMapper.countLikedPostsByUserNum(userNum);
	}

	/*
	 * ================================================== 내 활동 - 저장한 글
	 * ==================================================
	 */

	public List<BoardVO> mySavedPostsPage(Long userNum, int page, int size) {

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);

		int offset = (safePage - 1) * safeSize;

		return boardMapper.findSavedPostsByUserNumPage(userNum, offset, safeSize);
	}

	public int mySavedPostsCount(Long userNum) {
		return boardMapper.countSavedPostsByUserNum(userNum);
	}

	public boolean savedByUser(Long boardNum, Long userNum) {

		return boardMapper.countSaveByUser(boardNum, userNum) > 0;
	}

	@Transactional
	public boolean toggleSave(Long boardNum, Long userNum) {

		if (boardMapper.countSaveByUser(boardNum, userNum) > 0) {

			boardMapper.deleteSave(boardNum, userNum);

			return false;
		}

		boardMapper.insertSave(boardNum, userNum);

		return true;
	}

	/*
	 * ================================================== 게시글 상세 / 등록 / 수정 / 삭제
	 * ==================================================
	 */

	@Transactional
	public BoardVO detail(Long boardNum) {

		boardMapper.increaseView(boardNum);

		return boardMapper.findByNum(boardNum);
	}

	public BoardVO find(Long boardNum) {
		return boardMapper.findByNum(boardNum);
	}

	@Transactional
	public void write(BoardVO board) {
		boardMapper.insert(board);
	}

	@Transactional
	public boolean modify(BoardVO board) {
		return boardMapper.update(board) > 0;
	}

	@Transactional
	public boolean remove(Long boardNum, Long userNum) {

		BoardVO board = new BoardVO();

		board.setBoardNum(boardNum);
		board.setUserNum(userNum);

		return boardMapper.softDelete(board) > 0;
	}

	/*
	 * ================================================== 댓글
	 * ==================================================
	 */

	public List<BoardReplyVO> replies(Long boardNum) {
		return boardMapper.findReplies(boardNum);
	}

	@Transactional
	public void addReply(BoardReplyVO reply) {
		boardMapper.insertReply(reply);
	}

	@Transactional
	public boolean modifyReply(Long replyNum, Long userNum, String content) {

		BoardReplyVO reply = new BoardReplyVO();

		reply.setReplyNum(replyNum);
		reply.setUserNum(userNum);
		reply.setContent(content);

		return boardMapper.updateReply(reply) > 0;
	}

	@Transactional
	public boolean removeReply(Long replyNum, Long userNum) {

		BoardReplyVO reply = new BoardReplyVO();

		reply.setReplyNum(replyNum);
		reply.setUserNum(userNum);

		return boardMapper.deleteReply(reply) > 0;
	}

	/*
	 * ================================================== 좋아요
	 * ==================================================
	 */

	public int likeCount(Long boardNum) {
		return boardMapper.countLikes(boardNum);
	}

	public boolean likedByUser(Long boardNum, Long userNum) {

		BoardFav boardFav = new BoardFav();

		boardFav.setBoardNum(boardNum);
		boardFav.setUserNum(userNum);

		return boardMapper.countLikeByUser(boardFav) > 0;
	}

	@Transactional
	public boolean toggleLike(Long boardNum, Long userNum) {

		BoardFav boardFav = new BoardFav();

		boardFav.setBoardNum(boardNum);
		boardFav.setUserNum(userNum);

		if (boardMapper.countLikeByUser(boardFav) > 0) {

			boardMapper.deleteLike(boardFav);

			return false;
		}

		boardMapper.insertLike(boardFav);

		return true;
	}

	/*
	 * ================================================== 지역 기반 동네질문
	 * ==================================================
	 */

	public String userRegion(Long userNum) {
		return boardMapper.findUserRegion(userNum);
	}

	public List<BoardVO> questionList(String region) {

		return boardMapper.findQuestionList(emptyToNull(region));
	}

	public List<BoardVO> questionSearchList(String region, String searchType, String keyword) {

		return boardMapper.findQuestionSearchList(emptyToNull(region), normalizeSearchType(searchType),
				trimToEmpty(keyword));
	}

	public List<BoardVO> questionPreview(String region) {

		return boardMapper.findQuestionPreview(emptyToNull(region));
	}

	/*
	 * ================================================== 내부 공통 처리
	 * ==================================================
	 */

	private int normalizePage(int page) {
		return Math.max(page, 1);
	}

	private int normalizeSize(int size) {

		if (size <= 0) {
			return DEFAULT_PAGE_SIZE;
		}

		return Math.min(size, MAX_PAGE_SIZE);
	}

	private String normalizeSearchType(String searchType) {

		if (searchType == null) {
			return "all";
		}

		return switch (searchType.trim().toLowerCase()) {

		case "title" -> "title";
		case "content" -> "content";
		case "writer" -> "writer";

		default -> "all";
		};
	}

	private String trimToEmpty(String value) {

		return value == null ? "" : value.trim();
	}

	private String emptyToNull(String value) {

		if (value == null) {
			return null;
		}

		String trimmed = value.trim();

		return trimmed.isEmpty() ? null : trimmed;
	}
}