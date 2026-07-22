package kr.spring.adminboard.vo;

import lombok.Data;
import java.util.Date;

/**
 * 관리자 게시글 관리용 VO (BOARDS + 집계)
 */
@Data
public class AdminBoardVO {
    private Long boardNum;      // BOARD_NUM
    private Long userNum;       // USER_NUM
    private String writerName;  // USERS.NICKNAME
    private String type;        // NOTICE / FREE
    private String category;    // FREE/INFO/REVIEW/QUESTION/SHARE (자유게시판 소분류)
    private String title;       // TITLE
    private String content;     // CONTENT(CLOB)
    private int viewCount;      // VIEW_COUNT
    private int replyCount;     // 댓글 수(집계)
    private int isDeleted;      // 0 게시중 / 1 삭제됨
    private Date createdAt;     // CREATED_AT
}
