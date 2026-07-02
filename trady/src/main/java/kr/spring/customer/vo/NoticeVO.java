package kr.spring.customer.vo;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 공지사항 (BOARDS 중 TYPE = 'NOTICE')
 */
@Data
public class NoticeVO {
    private Long boardNum;       // BOARD_NUM (PK)
    private String title;        // TITLE
    private String content;      // CONTENT (CLOB)
    private int viewCount;       // VIEW_COUNT
    private Timestamp createdAt; // CREATED_AT
    private boolean pinned;      // 상단 고정(표시용)
}
