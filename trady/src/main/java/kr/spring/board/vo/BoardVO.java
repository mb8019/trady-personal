package kr.spring.board.vo;

import kr.spring.board.vo.*;
import kr.spring.board.dao.*;
import kr.spring.board.service.*;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 게시글 (BOARDS)
 * TYPE: NOTICE(공지) / FREE(자유)
 */
@Data
public class BoardVO {
    private Long boardNum;       // BOARD_NUM (PK)
    private Long userNum;        // USER_NUM (FK USERS)
    private String type;         // TYPE (NOTICE / FREE)
    private String category;     // CATEGORY (자유게시판/정보공유/거래후기/동네질문/나눔) — 커뮤니티 세부 분류
    private String title;        // TITLE
    private String photo;        // PHOTO
    private String content;      // CONTENT (CLOB)
    private int viewCount;       // VIEW_COUNT
    private Timestamp createdAt; // CREATED_AT
    private int isDeleted;       // IS_DELETED (0/1)

    private String writerName;   // 작성자 닉네임(조인)
    private int replyCount;      // 댓글 수(조인)
}
