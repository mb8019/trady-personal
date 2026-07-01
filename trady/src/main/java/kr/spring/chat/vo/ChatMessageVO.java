package kr.spring.chat.vo;

import kr.spring.chat.vo.*;
import kr.spring.chat.dao.*;
import kr.spring.chat.service.*;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 채팅 메시지 (CHAT_MESSAGES)
 * IS_READ: Y/N
 */
@Data
public class ChatMessageVO {
    private Long msgNum;         // MSG_NUM (PK)
    private Long roomNum;        // ROOM_NUM (FK CHAT_ROOMS)
    private Long senderNum;      // SENDER_NUM (FK USERS)
    private String content;      // CONTENT
    private String isRead;       // IS_READ (Y/N)
    private Timestamp createdAt; // CREATED_AT
}
