package kr.spring.board.vo;

import java.sql.Timestamp;

import lombok.Data;

/**
 * 게시글 댓글 (BOARD_REPLIES)
 */
@Data
public class BoardReplyVO {

	private Long replyNum; // REPLY_NUM (PK)
	private Long boardNum; // BOARD_NUM (FK BOARDS)
	private Long parentReplyNum; // PARENT_REPLY_NUM (대댓글 부모 댓글 번호)
	private Long userNum; // USER_NUM (FK USERS)

	private String content; // CONTENT
	private Timestamp createdAt; // CREATED_AT
	private int isDeleted; // IS_DELETED (0/1)

	private String writerName; // 작성자 닉네임(조인)
}