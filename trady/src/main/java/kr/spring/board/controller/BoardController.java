package kr.spring.board.controller;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpServletRequest;
import kr.spring.board.service.BoardService;
import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import kr.spring.util.FileUtil;

@Controller
public class BoardController {

	private static final Set<String> CATEGORIES = Set.of("FREE", "INFO", "REVIEW", "QUESTION", "SHARE");

	private final BoardService boardService;
	private final MemberService memberService;

	public BoardController(BoardService boardService, @Qualifier("memberServiceImpl") MemberService memberService) {

		this.boardService = boardService;
		this.memberService = memberService;
	}

	private MemberVO loginMember(Authentication authentication) {

		if (authentication == null || !authentication.isAuthenticated()
				|| "anonymousUser".equals(authentication.getPrincipal())) {

			return null;
		}

		return memberService.selectMemberByUserId(authentication.getName());
	}

	private boolean validCategory(String category) {

		if (category == null) {
			return false;
		}

		return CATEGORIES.contains(category.trim().toUpperCase());
	}

	private String normalizeCategory(String category) {

		if (!validCategory(category)) {
			return "FREE";
		}

		return category.trim().toUpperCase();
	}

	private String categoryName(String category) {

		return switch (normalizeCategory(category)) {

		case "INFO" -> "정보공유";
		case "REVIEW" -> "거래후기";
		case "QUESTION" -> "동네질문";
		case "SHARE" -> "나눔";
		default -> "자유게시판";
		};
	}

	private String categoryDescription(String category) {

		return switch (normalizeCategory(category)) {

		case "INFO" -> "거래와 생활에 도움이 되는 정보를 자유롭게 공유해보세요.";

		case "REVIEW" -> "Trady에서 경험한 거래 이야기를 자유롭게 남겨보세요.";

		case "QUESTION" -> "우리 동네와 거래에 대해 궁금한 점을 질문해보세요.";

		case "SHARE" -> "필요한 사람과 따뜻한 나눔을 이어보세요.";

		default -> "자유롭게 이야기를 나눠보세요.";
		};
	}

	private String boardListUrl(String category) {

		String value = normalizeCategory(category);

		return switch (value) {

		case "INFO" -> "/board-info-list.html";

		case "REVIEW" -> "/board-review-list.html";

		case "QUESTION" -> "/board-question-list.html";

		case "SHARE" -> "/board-category-list.html?category=SHARE";

		default -> "/board-free-list.html";
		};
	}

	private void addLoginMember(Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember != null) {
			model.addAttribute("loginMember", loginMember);
		}
	}

	private String userRegion(MemberVO loginMember) {

		if (loginMember == null || loginMember.getUserNum() == null) {
			return null;
		}

		String region = boardService.findUserRegion(loginMember.getUserNum());

		if (region == null || region.trim().isEmpty()) {
			return null;
		}

		return region.trim();
	}

	/*
	 * ================================================== 커뮤니티 메인
	 * ==================================================
	 */

	@GetMapping({ "/board-list.html", "/board-main-list.html" })
	public String mainList(@RequestParam(name = "searchType", defaultValue = "all") String searchType,
			@RequestParam(name = "keyword", defaultValue = "") String keyword, Authentication authentication,
			Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember != null) {
			model.addAttribute("loginMember", loginMember);
		}

		String region = userRegion(loginMember);

		model.addAttribute("userRegion", region);
		model.addAttribute("questionRegionReady", region != null);

		model.addAttribute("infoList", boardService.preview("INFO"));
		model.addAttribute("reviewList", boardService.preview("REVIEW"));
		model.addAttribute("shareList", boardService.preview("SHARE"));
		model.addAttribute("freeList", boardService.preview("FREE"));

		if (region != null) {
			model.addAttribute("questionList", boardService.questionPreview(region));
		} else {
			model.addAttribute("questionList", List.of());
		}

		if (keyword.trim().isEmpty()) {

			model.addAttribute("hotList", boardService.popular());

		} else {

			model.addAttribute("hotList", boardService.searchAll(searchType, keyword.trim()));
		}

		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/board/board-main-list";
	}

	/*
	 * ================================================== 자유게시판
	 * ==================================================
	 */

	@GetMapping("/board-free-list.html")
	public String freeList(@RequestParam(name = "searchType", defaultValue = "all") String searchType,
			@RequestParam(name = "keyword", defaultValue = "") String keyword, Authentication authentication,
			Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember != null) {
			model.addAttribute("loginMember", loginMember);
		}

		if (keyword.trim().isEmpty()) {

			model.addAttribute("boardList", boardService.categoryList("FREE"));

		} else {

			model.addAttribute("boardList", boardService.categorySearchList("FREE", searchType, keyword.trim()));
		}

		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/board/board-free-list";
	}

	/*
	 * ================================================== 정보공유
	 * ==================================================
	 */

	@GetMapping("/board-info-list.html")
	public String infoList(@RequestParam(name = "searchType", defaultValue = "all") String searchType,
			@RequestParam(name = "keyword", defaultValue = "") String keyword, Authentication authentication,
			Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember != null) {
			model.addAttribute("loginMember", loginMember);
		}

		if (keyword.trim().isEmpty()) {

			model.addAttribute("boardList", boardService.categoryList("INFO"));

		} else {

			model.addAttribute("boardList", boardService.categorySearchList("INFO", searchType, keyword.trim()));
		}

		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/board/board-info-list";
	}

	/*
	 * ================================================== 거래후기
	 * ==================================================
	 */

	@GetMapping("/board-review-list.html")
	public String reviewList(@RequestParam(name = "searchType", defaultValue = "all") String searchType,
			@RequestParam(name = "keyword", defaultValue = "") String keyword, Authentication authentication,
			Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember != null) {
			model.addAttribute("loginMember", loginMember);
		}

		if (keyword.trim().isEmpty()) {

			model.addAttribute("boardList", boardService.categoryList("REVIEW"));

		} else {

			model.addAttribute("boardList", boardService.categorySearchList("REVIEW", searchType, keyword.trim()));
		}

		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/board/board-review-list";
	}

	/*
	 * ================================================== 동네질문
	 * ==================================================
	 */

	@GetMapping("/board-question-list.html")
	public String questionList(@RequestParam(name = "searchType", defaultValue = "all") String searchType,
			@RequestParam(name = "keyword", defaultValue = "") String keyword, Authentication authentication,
			Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		String region = userRegion(loginMember);

		model.addAttribute("loginMember", loginMember);
		model.addAttribute("userRegion", region);
		model.addAttribute("category", "QUESTION");
		model.addAttribute("categoryName", "동네질문");
		model.addAttribute("boardDescription", "내 동네 이웃들과 궁금한 점을 나눠보세요.");
		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		if (region == null) {
			model.addAttribute("regionRequired", true);
			model.addAttribute("boardList", List.of());

			return "thviews/board/board-question-list";
		}

		if (keyword.trim().isEmpty()) {

			model.addAttribute("boardList", boardService.questionList(region));

		} else {

			model.addAttribute("boardList",
					boardService.questionSearchList(region, searchType, keyword.trim()));
		}

		return "thviews/board/board-question-list";
	}

	/*
	 * ================================================== 카테고리 게시판
	 * ==================================================
	 */

	@GetMapping("/board-category-list.html")
	public String categoryList(@RequestParam(name = "category", defaultValue = "FREE") String category,
			@RequestParam(name = "searchType", defaultValue = "all") String searchType,
			@RequestParam(name = "keyword", defaultValue = "") String keyword, Authentication authentication,
			Model model) {

		if ("QUESTION".equals(normalizeCategory(category))) {
			return "redirect:/board-question-list.html";
		}

		return renderBoardList(category, searchType, keyword, authentication, model);
	}

	private String renderBoardList(String category, String searchType, String keyword, Authentication authentication,
			Model model) {

		String value = normalizeCategory(category);

		addLoginMember(authentication, model);

		if (keyword.trim().isEmpty()) {

			model.addAttribute("boardList", boardService.categoryList(value));

		} else {

			model.addAttribute("boardList", boardService.categorySearchList(value, searchType, keyword.trim()));
		}

		model.addAttribute("category", value);
		model.addAttribute("categoryName", categoryName(value));
		model.addAttribute("boardDescription", categoryDescription(value));
		model.addAttribute("searchType", searchType);
		model.addAttribute("keyword", keyword);

		return "thviews/board/board-free-list";
	}
	/*
	 * ================================================== 내가 작성한 글
	 * ==================================================
	 */

	@GetMapping("/board/my-posts")
	public String myPosts(Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		model.addAttribute("loginMember", loginMember);

		model.addAttribute("boardList", boardService.myPosts(loginMember.getUserNum()));

		model.addAttribute("myPostsMode", true);
		model.addAttribute("category", "FREE");

		model.addAttribute("categoryName", "내가 작성한 글");

		model.addAttribute("boardDescription", "내가 작성한 커뮤니티 게시글을 확인할 수 있어요.");

		return "thviews/board/board-free-list";
	}

	/*
	 * ================================================== 게시글 상세
	 * ==================================================
	 */

	@GetMapping("/board-detail.html")
	public String detail(@RequestParam("id") Long boardNum, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember != null) {
			model.addAttribute("loginMember", loginMember);
		}

		BoardVO board = boardService.detail(boardNum);

		if (board == null) {
			return "redirect:/board-main-list.html";
		}

		boolean myPost = loginMember != null && loginMember.getUserNum().equals(board.getUserNum());

		model.addAttribute("board", board);
		model.addAttribute("myPost", myPost);

		model.addAttribute("boardListUrl", boardListUrl(board.getCategory()));

		model.addAttribute("replyList", boardService.replies(boardNum));

		model.addAttribute("likeCount", boardService.likeCount(boardNum));

		boolean liked = false;

		if (loginMember != null) {

			liked = boardService.likedByUser(boardNum, loginMember.getUserNum());
		}

		model.addAttribute("liked", liked);

		return "thviews/board/board-detail";
	}

	/*
	 * ================================================== 게시글 작성
	 * ==================================================
	 */

	@GetMapping("/board-write.html")
	public String write(@RequestParam(name = "category", defaultValue = "FREE") String category,
			Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		String selectedCategory = normalizeCategory(category);
		String region = userRegion(loginMember);

		model.addAttribute("loginMember", loginMember);
		model.addAttribute("selectedCategory", selectedCategory);
		model.addAttribute("userRegion", region);
		model.addAttribute("regionRequired", "QUESTION".equals(selectedCategory) && region == null);

		return "thviews/board/board-write";
	}

	/*
	 * ================================================== 게시글 수정
	 * ==================================================
	 */

	@GetMapping("/board-edit.html")
	public String edit(@RequestParam("id") Long boardNum, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		BoardVO board = boardService.find(boardNum);

		if (board == null) {
			return "redirect:/board-main-list.html";
		}

		if (!loginMember.getUserNum().equals(board.getUserNum())) {

			return "redirect:/board-detail.html?id=" + boardNum;
		}

		model.addAttribute("loginMember", loginMember);
		model.addAttribute("board", board);

		model.addAttribute("boardListUrl", boardListUrl(board.getCategory()));

		return "thviews/board/board-edit";
	}

	/*
	 * ================================================== API 게시글 목록
	 * ==================================================
	 */

	@GetMapping("/api/boards")
	@ResponseBody
	public List<BoardVO> apiList(@RequestParam(name = "category", defaultValue = "FREE") String category,
			Authentication authentication) {

		String value = normalizeCategory(category);

		if ("QUESTION".equals(value)) {

			MemberVO loginMember = loginMember(authentication);
			String region = userRegion(loginMember);

			if (region == null) {
				return List.of();
			}

			return boardService.questionList(region);
		}

		return boardService.categoryList(value);
	}

	/*
	 * ================================================== API 게시글 상세
	 * ==================================================
	 */

	@GetMapping("/api/boards/{boardNum}")
	@ResponseBody
	public BoardVO apiDetail(@PathVariable("boardNum") Long boardNum) {

		return boardService.detail(boardNum);
	}

	/*
	 * ================================================== 게시글 등록
	 * ==================================================
	 */

	@PostMapping("/api/boards")
	@ResponseBody
	public String apiWrite(@RequestParam("type") String type, @RequestParam("category") String category,
			@RequestParam("title") String title, @RequestParam("content") String content,
			@RequestParam(value = "photo", required = false) MultipartFile photo, Authentication authentication,
			HttpServletRequest request) throws IOException {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "loginRequired";
		}

		if (!validCategory(category)) {
			return "invalidCategory";
		}

		if (title == null || title.trim().isEmpty()) {

			return "emptyTitle";
		}

		if (content == null || content.trim().isEmpty()) {

			return "emptyContent";
		}

		String selectedCategory = normalizeCategory(category);
		String region = null;

		if ("QUESTION".equals(selectedCategory)) {

			region = userRegion(loginMember);

			if (region == null) {
				return "regionRequired";
			}
		}

		BoardVO board = new BoardVO();

		board.setUserNum(loginMember.getUserNum());

		board.setType("FREE");

		board.setCategory(selectedCategory);
		board.setRegion(region);

		board.setTitle(title.trim());
		board.setContent(content.trim());

		if (photo != null && !photo.isEmpty()) {

			board.setPhoto(FileUtil.createFile(request, photo));
		}

		boardService.write(board);

		return "ok";
	}

	/*
	 * ================================================== 게시글 수정
	 * ==================================================
	 */

	@PutMapping("/api/boards/{boardNum}")
	@ResponseBody
	public String apiModify(@PathVariable("boardNum") Long boardNum, @RequestParam("title") String title,
			@RequestParam("content") String content,
			@RequestParam(value = "photo", required = false) MultipartFile photo, Authentication authentication,
			HttpServletRequest request) throws IOException {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "loginRequired";
		}

		if (title == null || title.trim().isEmpty()) {

			return "emptyTitle";
		}

		if (content == null || content.trim().isEmpty()) {

			return "emptyContent";
		}

		BoardVO board = boardService.find(boardNum);

		if (board == null || !loginMember.getUserNum().equals(board.getUserNum())) {

			return "forbidden";
		}

		String oldPhoto = board.getPhoto();
		String newPhoto = oldPhoto;

		if (photo != null && !photo.isEmpty()) {

			newPhoto = FileUtil.createFile(request, photo);
		}

		board.setTitle(title.trim());
		board.setContent(content.trim());
		board.setPhoto(newPhoto);

		boolean result = boardService.modify(board);

		if (!result) {

			if (photo != null && !photo.isEmpty()) {

				FileUtil.removeFile(request, newPhoto);
			}

			return "forbidden";
		}

		if (photo != null && !photo.isEmpty() && oldPhoto != null) {

			FileUtil.removeFile(request, oldPhoto);
		}

		return "ok";
	}

	/*
	 * ================================================== 게시글 삭제
	 * ==================================================
	 */

	@DeleteMapping("/api/boards/{boardNum}")
	@ResponseBody
	public String apiDelete(@PathVariable("boardNum") Long boardNum, Authentication authentication) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "loginRequired";
		}

		boolean result = boardService.remove(boardNum, loginMember.getUserNum());

		return result ? "ok" : "forbidden";
	}

	/*
	 * ================================================== 댓글 목록
	 * ==================================================
	 */

	@GetMapping("/api/boards/{boardNum}/replies")
	@ResponseBody
	public List<BoardReplyVO> apiReplies(@PathVariable("boardNum") Long boardNum) {

		return boardService.replies(boardNum);
	}

	/*
	 * ================================================== 댓글 등록
	 * ==================================================
	 */

	@PostMapping("/api/boards/{boardNum}/replies")
	@ResponseBody
	public String apiAddReply(@PathVariable("boardNum") Long boardNum, @RequestBody BoardReplyVO reply,
			Authentication authentication) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "loginRequired";
		}

		if (reply.getContent() == null || reply.getContent().trim().isEmpty()) {

			return "emptyContent";
		}

		reply.setBoardNum(boardNum);

		reply.setUserNum(loginMember.getUserNum());

		reply.setContent(reply.getContent().trim());

		boardService.addReply(reply);

		return "ok";
	}

	/*
	 * ================================================== 댓글 수정
	 * ==================================================
	 */

	@PutMapping("/api/replies/{replyNum}")
	@ResponseBody
	public String apiModifyReply(@PathVariable("replyNum") Long replyNum, @RequestBody BoardReplyVO reply,
			Authentication authentication) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "loginRequired";
		}

		if (reply.getContent() == null || reply.getContent().trim().isEmpty()) {

			return "emptyContent";
		}

		boolean result = boardService.modifyReply(replyNum, loginMember.getUserNum(), reply.getContent().trim());

		return result ? "ok" : "forbidden";
	}

	/*
	 * ================================================== 댓글 삭제
	 * ==================================================
	 */

	@DeleteMapping("/api/replies/{replyNum}")
	@ResponseBody
	public String apiDeleteReply(@PathVariable("replyNum") Long replyNum, Authentication authentication) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "loginRequired";
		}

		boolean result = boardService.removeReply(replyNum, loginMember.getUserNum());

		return result ? "ok" : "forbidden";
	}

	/*
	 * ================================================== 좋아요
	 * ==================================================
	 */

	@PostMapping("/api/boards/{boardNum}/like")
	@ResponseBody
	public Map<String, Object> apiToggleLike(@PathVariable("boardNum") Long boardNum, Authentication authentication) {

		Map<String, Object> result = new HashMap<>();

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {

			result.put("result", "loginRequired");

			return result;
		}

		boolean liked = boardService.toggleLike(boardNum, loginMember.getUserNum());

		int likeCount = boardService.likeCount(boardNum);

		result.put("result", "ok");
		result.put("liked", liked);
		result.put("likeCount", likeCount);

		return result;
	}
}