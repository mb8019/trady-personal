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
import kr.spring.bannedword.service.BannedWordService;
import kr.spring.board.service.BoardService;
import kr.spring.board.vo.BoardReplyVO;
import kr.spring.board.vo.BoardVO;
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import kr.spring.util.FileUtil;

@Controller
public class BoardController {

	private static final Set<String> CATEGORIES = Set.of("FREE", "INFO", "REVIEW", "QUESTION", "SHARE");

	private static final Set<String> POPULAR_TABS = Set.of("all", "today", "week", "region");

	private static final int DEFAULT_PAGE_SIZE = 10;
	private static final int MAX_PAGE_SIZE = 50;

	private final BoardService boardService;
	private final MemberService memberService;
	private final BannedWordService bannedWordService;

	public BoardController(BoardService boardService, @Qualifier("memberServiceImpl") MemberService memberService,
			BannedWordService bannedWordService) {

		this.boardService = boardService;
		this.memberService = memberService;
		this.bannedWordService = bannedWordService;
	}

	// 금칙어가 있으면 "bannedWord:단어" (화면에서 안내 문구로 바꿔 보여 줌), 없으면 null
	private String bannedResult(String... texts) {
		String word = bannedWordService.findBannedWord(texts);
		return word == null ? null : "bannedWord:" + word;
	}

	/*
	 * ================================================== 로그인 회원
	 * ==================================================
	 */

	private MemberVO loginMember(Authentication authentication) {

		if (authentication == null || !authentication.isAuthenticated()
				|| "anonymousUser".equals(authentication.getPrincipal())) {
			return null;
		}

		return memberService.selectMemberByUserId(authentication.getName());
	}

	private void addLoginMember(Authentication authentication, Model model) {

		model.addAttribute("loginMember", loginMember(authentication));
	}

	/*
	 * ================================================== 카테고리 공통 처리
	 * ==================================================
	 */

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

		return switch (normalizeCategory(category)) {
		case "INFO" -> "/board-info-list.html";
		case "REVIEW" -> "/board-review-list.html";
		case "QUESTION" -> "/board-question-list.html";
		case "SHARE" -> "/board-category-list.html?category=SHARE";
		default -> "/board-free-list.html";
		};
	}

	/*
	 * ================================================== 지역
	 * ==================================================
	 */

	private String userRegion(MemberVO loginMember) {

		if (loginMember == null || loginMember.getUserNum() == null) {
			return null;
		}

		String region = boardService.userRegion(loginMember.getUserNum());

		if (region == null || region.trim().isEmpty()) {
			return null;
		}

		return region.trim();
	}

	/*
	 * ================================================== 페이징 공통 처리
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

	private int totalPages(int totalCount, int pageSize) {

		if (totalCount <= 0) {
			return 1;
		}

		return (int) Math.ceil((double) totalCount / pageSize);
	}

	private String normalizePopularTab(String tab) {

		if (tab == null) {
			return "all";
		}

		String value = tab.trim().toLowerCase();

		return POPULAR_TABS.contains(value) ? value : "all";
	}

	/*
	 * ================================================== 내 활동 요약
	 * ==================================================
	 */

	private void addActivitySummary(MemberVO loginMember, Model model) {

		if (loginMember == null || loginMember.getUserNum() == null) {
			model.addAttribute("myPostsCount", 0);
			model.addAttribute("myRepliesCount", 0);
			model.addAttribute("myLikesCount", 0);
			model.addAttribute("mySavesCount", 0);
			return;
		}

		Long userNum = loginMember.getUserNum();

		model.addAttribute("myPostsCount", boardService.myPostsCount(userNum));

		model.addAttribute("myRepliesCount", boardService.myRepliedPostsCount(userNum));

		model.addAttribute("myLikesCount", boardService.myLikedPostsCount(userNum));

		model.addAttribute("mySavesCount", boardService.mySavedPostsCount(userNum));
	}

	/*
	 * ================================================== 커뮤니티 메인
	 * ==================================================
	 */

	@GetMapping({ "/board-list.html", "/board-main-list.html" })
	public String mainList(@RequestParam(name = "tab", defaultValue = "all") String tab,
			@RequestParam(name = "category", defaultValue = "ALL") String category,
			@RequestParam(name = "searchType", defaultValue = "all") String searchType,
			@RequestParam(name = "keyword", defaultValue = "") String keyword,
			@RequestParam(name = "page", defaultValue = "1") int page,
			@RequestParam(name = "size", defaultValue = "10") int size, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		model.addAttribute("loginMember", loginMember);

		addActivitySummary(loginMember, model);

		String region = userRegion(loginMember);

		model.addAttribute("userRegion", region);
		model.addAttribute("questionRegionReady", region != null);

		model.addAttribute("infoList", boardService.preview("INFO"));

		model.addAttribute("reviewList", boardService.preview("REVIEW"));

		model.addAttribute("shareList", boardService.preview("SHARE"));

		model.addAttribute("freeList", boardService.preview("FREE"));

		model.addAttribute("questionList", region == null ? List.of() : boardService.questionPreview(region));

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);

		String selectedTab = normalizePopularTab(tab);

		String selectedCategory = "ALL".equalsIgnoreCase(category) ? "ALL" : normalizeCategory(category);

		String trimmedKeyword = keyword == null ? "" : keyword.trim();

		int totalCount = boardService.popularCount(selectedTab, selectedCategory, region, searchType, trimmedKeyword);

		int totalPages = totalPages(totalCount, safeSize);

		if (safePage > totalPages) {
			safePage = totalPages;
		}

		List<BoardVO> hotList = boardService.popularPage(selectedTab, selectedCategory, region, searchType,
				trimmedKeyword, safePage, safeSize);

		model.addAttribute("hotList", hotList);
		model.addAttribute("popularTab", selectedTab);

		model.addAttribute("selectedCategory", selectedCategory);

		model.addAttribute("searchType", searchType);

		model.addAttribute("keyword", trimmedKeyword);

		model.addAttribute("currentPage", safePage);

		model.addAttribute("pageSize", safeSize);

		model.addAttribute("totalCount", totalCount);

		model.addAttribute("totalPages", totalPages);

		model.addAttribute("rankStart", (safePage - 1) * safeSize);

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

		return renderBoardList("FREE", searchType, keyword, authentication, model);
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

		model.addAttribute("loginMember", loginMember);

		addActivitySummary(loginMember, model);

		String trimmedKeyword = keyword == null ? "" : keyword.trim();

		if (trimmedKeyword.isEmpty()) {
			model.addAttribute("boardList", boardService.categoryList("INFO"));
		} else {
			model.addAttribute("boardList", boardService.categorySearchList("INFO", searchType, trimmedKeyword));
		}

		model.addAttribute("searchType", searchType);

		model.addAttribute("keyword", trimmedKeyword);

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

		model.addAttribute("loginMember", loginMember);

		addActivitySummary(loginMember, model);

		String trimmedKeyword = keyword == null ? "" : keyword.trim();

		if (trimmedKeyword.isEmpty()) {
			model.addAttribute("boardList", boardService.categoryList("REVIEW"));
		} else {
			model.addAttribute("boardList", boardService.categorySearchList("REVIEW", searchType, trimmedKeyword));
		}

		model.addAttribute("searchType", searchType);

		model.addAttribute("keyword", trimmedKeyword);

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

		String region = userRegion(loginMember);

		model.addAttribute("loginMember", loginMember);

		addActivitySummary(loginMember, model);

		model.addAttribute("userRegion", region);
		model.addAttribute("category", "QUESTION");
		model.addAttribute("categoryName", "동네질문");

		model.addAttribute("boardDescription", "내 동네 이웃들과 궁금한 점을 나눠보세요.");

		String trimmedKeyword = keyword == null ? "" : keyword.trim();

		model.addAttribute("searchType", searchType);

		model.addAttribute("keyword", trimmedKeyword);

		if (region == null) {
			model.addAttribute("regionRequired", true);

			model.addAttribute("boardList", List.of());

			return "thviews/board/board-question-list";
		}

		model.addAttribute("regionRequired", false);

		if (trimmedKeyword.isEmpty()) {
			model.addAttribute("boardList", boardService.questionList(region));
		} else {
			model.addAttribute("boardList", boardService.questionSearchList(region, searchType, trimmedKeyword));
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

		MemberVO loginMember = loginMember(authentication);

		model.addAttribute("loginMember", loginMember);

		addActivitySummary(loginMember, model);

		String trimmedKeyword = keyword == null ? "" : keyword.trim();

		if (trimmedKeyword.isEmpty()) {
			model.addAttribute("boardList", boardService.categoryList(value));
		} else {
			model.addAttribute("boardList", boardService.categorySearchList(value, searchType, trimmedKeyword));
		}

		model.addAttribute("category", value);

		model.addAttribute("categoryName", categoryName(value));

		model.addAttribute("boardDescription", categoryDescription(value));

		model.addAttribute("searchType", searchType);

		model.addAttribute("keyword", trimmedKeyword);

		return "thviews/board/board-free-list";
	}

	/*
	 * ================================================== 내 활동
	 * ==================================================
	 */

	@GetMapping("/board/my-posts")
	public String myPosts(@RequestParam(name = "page", defaultValue = "1") int page,
			@RequestParam(name = "size", defaultValue = "10") int size, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);
		int totalCount = boardService.myPostsCount(loginMember.getUserNum());

		int totalPages = totalPages(totalCount, safeSize);

		if (safePage > totalPages) {
			safePage = totalPages;
		}

		List<BoardVO> boardList = boardService.myPostsPage(loginMember.getUserNum(), safePage, safeSize);

		return renderActivityList(loginMember, boardList, "posts", "내가 작성한 글", "내가 작성한 커뮤니티 게시글을 확인할 수 있어요.",
				"/board/my-posts", safePage, safeSize, totalCount, totalPages, model);
	}

	@GetMapping("/board/my-replies")
	public String myReplies(@RequestParam(name = "page", defaultValue = "1") int page,
			@RequestParam(name = "size", defaultValue = "10") int size, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);
		int totalCount = boardService.myRepliedPostsCount(loginMember.getUserNum());

		int totalPages = totalPages(totalCount, safeSize);

		if (safePage > totalPages) {
			safePage = totalPages;
		}

		List<BoardVO> boardList = boardService.myRepliedPostsPage(loginMember.getUserNum(), safePage, safeSize);

		return renderActivityList(loginMember, boardList, "replies", "댓글 단 글", "내가 댓글을 남긴 게시글을 확인할 수 있어요.",
				"/board/my-replies", safePage, safeSize, totalCount, totalPages, model);
	}

	@GetMapping("/board/my-likes")
	public String myLikes(@RequestParam(name = "page", defaultValue = "1") int page,
			@RequestParam(name = "size", defaultValue = "10") int size, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);
		int totalCount = boardService.myLikedPostsCount(loginMember.getUserNum());

		int totalPages = totalPages(totalCount, safeSize);

		if (safePage > totalPages) {
			safePage = totalPages;
		}

		List<BoardVO> boardList = boardService.myLikedPostsPage(loginMember.getUserNum(), safePage, safeSize);

		return renderActivityList(loginMember, boardList, "likes", "좋아요한 글", "내가 좋아요를 누른 게시글을 확인할 수 있어요.",
				"/board/my-likes", safePage, safeSize, totalCount, totalPages, model);
	}

	@GetMapping("/board/my-saves")
	public String mySaves(@RequestParam(name = "page", defaultValue = "1") int page,
			@RequestParam(name = "size", defaultValue = "10") int size, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			return "redirect:/member/login";
		}

		int safePage = normalizePage(page);
		int safeSize = normalizeSize(size);
		int totalCount = boardService.mySavedPostsCount(loginMember.getUserNum());

		int totalPages = totalPages(totalCount, safeSize);

		if (safePage > totalPages) {
			safePage = totalPages;
		}

		List<BoardVO> boardList = boardService.mySavedPostsPage(loginMember.getUserNum(), safePage, safeSize);

		return renderActivityList(loginMember, boardList, "saves", "저장한 글", "나중에 다시 보기 위해 저장한 게시글을 확인할 수 있어요.",
				"/board/my-saves", safePage, safeSize, totalCount, totalPages, model);
	}

	private String renderActivityList(MemberVO loginMember, List<BoardVO> boardList, String activityType, String title,
			String description, String activityPath, int currentPage, int pageSize, int totalCount, int totalPages,
			Model model) {

		model.addAttribute("loginMember", loginMember);

		addActivitySummary(loginMember, model);

		model.addAttribute("boardList", boardList);

		model.addAttribute("activityMode", true);

		model.addAttribute("activityType", activityType);

		model.addAttribute("myPostsMode", "posts".equals(activityType));

		model.addAttribute("category", "FREE");

		model.addAttribute("categoryName", title);

		model.addAttribute("boardDescription", description);

		model.addAttribute("activityPath", activityPath);

		model.addAttribute("searchType", "all");

		model.addAttribute("keyword", "");

		model.addAttribute("currentPage", currentPage);

		model.addAttribute("pageSize", pageSize);

		model.addAttribute("totalCount", totalCount);

		model.addAttribute("totalPages", totalPages);

		return "thviews/board/board-free-list";
	}

	/*
	 * ================================================== 게시글 상세
	 * ==================================================
	 */

	@GetMapping("/board-detail.html")
	public String detail(@RequestParam("id") Long boardNum, Authentication authentication, Model model) {

		MemberVO loginMember = loginMember(authentication);

		model.addAttribute("loginMember", loginMember);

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
		boolean saved = false;

		if (loginMember != null) {
			Long userNum = loginMember.getUserNum();

			liked = boardService.likedByUser(boardNum, userNum);

			saved = boardService.savedByUser(boardNum, userNum);
		}

		model.addAttribute("liked", liked);
		model.addAttribute("saved", saved);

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
	 * ================================================== 게시글 수정 화면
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

		String banned = bannedResult(title, content);
		if (banned != null) {
			return banned;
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
			if (!FileUtil.isImage(photo)) {
				return "invalidPhoto";
			}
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

		String banned = bannedResult(title, content);
		if (banned != null) {
			return banned;
		}

		String oldPhoto = board.getPhoto();
		String newPhoto = oldPhoto;

		if (photo != null && !photo.isEmpty()) {
			if (!FileUtil.isImage(photo)) {
				return "invalidPhoto";
			}
			newPhoto = FileUtil.createFile(request, photo);
		}

		board.setTitle(title.trim());
		board.setContent(content.trim());
		board.setPhoto(newPhoto);

		boolean updated = boardService.modify(board);

		if (!updated) {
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

		boolean removed = boardService.remove(boardNum, loginMember.getUserNum());

		return removed ? "ok" : "forbidden";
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

		if (boardService.find(boardNum) == null) {
			return "notFound";
		}

		String banned = bannedResult(reply.getContent());
		if (banned != null) {
			return banned;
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

		String banned = bannedResult(reply.getContent());
		if (banned != null) {
			return banned;
		}

		boolean updated = boardService.modifyReply(replyNum, loginMember.getUserNum(), reply.getContent().trim());

		return updated ? "ok" : "forbidden";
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

		boolean removed = boardService.removeReply(replyNum, loginMember.getUserNum());

		return removed ? "ok" : "forbidden";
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

		if (boardService.find(boardNum) == null) {
			result.put("result", "notFound");
			return result;
		}

		boolean liked = boardService.toggleLike(boardNum, loginMember.getUserNum());

		int likeCount = boardService.likeCount(boardNum);

		result.put("result", "ok");
		result.put("liked", liked);
		result.put("likeCount", likeCount);

		return result;
	}

	/*
	 * ================================================== 게시글 저장
	 * ==================================================
	 */

	@PostMapping("/api/boards/{boardNum}/save")
	@ResponseBody
	public Map<String, Object> apiToggleSave(@PathVariable("boardNum") Long boardNum, Authentication authentication) {

		Map<String, Object> result = new HashMap<>();

		MemberVO loginMember = loginMember(authentication);

		if (loginMember == null) {
			result.put("result", "loginRequired");

			return result;
		}

		if (boardService.find(boardNum) == null) {
			result.put("result", "notFound");
			return result;
		}

		Long userNum = loginMember.getUserNum();

		boolean saved = boardService.toggleSave(boardNum, userNum);

		result.put("result", "ok");
		result.put("saved", saved);

		result.put("savedCount", boardService.mySavedPostsCount(userNum));

		return result;
	}
}
