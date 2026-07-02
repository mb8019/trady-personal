package kr.spring.customer.vo;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 1:1 문의 (INQUIRIES)
 * STATUS: 0=답변대기(WAIT) / 1=답변완료(DONE)
 */
@Data
public class InquiryVO {
    private Long inqNum;            // INQ_NUM (PK)
    private Long userNum;          // USER_NUM (FK USERS)
    private String title;          // TITLE
    private String content;        // CONTENT
    private int status;            // STATUS (0 WAIT / 1 DONE)
    private String replyContent;   // REPLY_CONTENT (관리자 답변)
    private Timestamp createdAt;   // CREATED_AT
    private Timestamp replyAt;     // REPLY_AT

    private String writerName;     // 작성자 닉네임(조인)
    private String category;       // 문의 유형(표시용)
}
