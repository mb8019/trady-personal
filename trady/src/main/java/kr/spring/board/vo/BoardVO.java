package kr.spring.board.vo;

import java.sql.Timestamp;

import lombok.Data;

/**
 * 게시글 (BOARDS) TYPE: NOTICE(공지) / FREE(일반글)
 */
@Data
public class BoardVO {
	private Long boardNum; // BOARD_NUM (PK)
	private Long userNum; // USER_NUM (FK USERS)
	private String type; // TYPE (NOTICE / FREE)
	private String category; // CATEGORY (FREE / INFO / REVIEW / QUESTION / SHARE)

	private String title; // TITLE
	private String photo; // PHOTO
	private String content; // CONTENT (CLOB)
	private int viewCount; // VIEW_COUNT
	private Timestamp createdAt; // CREATED_AT
	private int isDeleted; // IS_DELETED (0/1)

	// 조회용
	private String writerName; // 작성자 닉네임
	private int replyCount; // 댓글 수
	private int likeCount; // 좋아요 수
	private String categoryName; // 게시판 표시명
	
	private String region;
}