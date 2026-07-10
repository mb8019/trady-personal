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

	private final BoardMapper boardMapper;

	public List<BoardVO> list(String type) {
		return boardMapper.findList(type);
	}

	public List<BoardVO> searchList(String type, String searchType, String keyword) {

		return boardMapper.findSearchList(type, searchType, keyword);
	}

	public List<BoardVO> categoryList(String category) {
		return boardMapper.findCategoryList(category);
	}

	public List<BoardVO> categorySearchList(String category, String searchType, String keyword) {

		return boardMapper.findCategorySearchList(category, searchType, keyword);
	}

	public List<BoardVO> searchAll(String searchType, String keyword) {

		return boardMapper.findSearchAll(searchType, keyword);
	}

	public List<BoardVO> preview(String category) {
		return boardMapper.findPreviewList(category);
	}

	// 회원 지역 조회
	public String findUserRegion(Long userNum) {
		return boardMapper.findUserRegion(userNum);
	}

	// 동네질문 목록
	public List<BoardVO> questionList(String region) {
		return boardMapper.findQuestionList(region);
	}

	// 동네질문 검색
	public List<BoardVO> questionSearchList(String region, String searchType, String keyword) {

		return boardMapper.findQuestionSearchList(region, searchType, keyword);
	}

	// 동네질문 최근글 5개
	public List<BoardVO> questionPreview(String region) {
		return boardMapper.findQuestionPreview(region);
	}

	public List<BoardVO> popular() {
		return boardMapper.findPopularList();
	}

	public List<BoardVO> myPosts(Long userNum) {
		return boardMapper.findListByUserNum(userNum);
	}

	@Transactional
	public BoardVO detail(Long boardNum) {
		boardMapper.increaseView(boardNum);
		return boardMapper.findByNum(boardNum);
	}

	public BoardVO find(Long boardNum) {
		return boardMapper.findByNum(boardNum);
	}

	public void write(BoardVO board) {
		boardMapper.insert(board);
	}

	public boolean modify(BoardVO board) {
		return boardMapper.update(board) > 0;
	}

	public boolean remove(Long boardNum, Long userNum) {

		BoardVO board = new BoardVO();

		board.setBoardNum(boardNum);
		board.setUserNum(userNum);

		return boardMapper.softDelete(board) > 0;
	}

	public List<BoardReplyVO> replies(Long boardNum) {
		return boardMapper.findReplies(boardNum);
	}

	public void addReply(BoardReplyVO reply) {
		boardMapper.insertReply(reply);
	}

	public boolean modifyReply(Long replyNum, Long userNum, String content) {

		BoardReplyVO reply = new BoardReplyVO();

		reply.setReplyNum(replyNum);
		reply.setUserNum(userNum);
		reply.setContent(content);

		return boardMapper.updateReply(reply) > 0;
	}

	public boolean removeReply(Long replyNum, Long userNum) {

		BoardReplyVO reply = new BoardReplyVO();

		reply.setReplyNum(replyNum);
		reply.setUserNum(userNum);

		return boardMapper.deleteReply(reply) > 0;
	}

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

}