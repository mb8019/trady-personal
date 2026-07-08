package kr.spring.chat.vo;

import kr.spring.chat.vo.*;
import kr.spring.chat.dao.*;
import kr.spring.chat.service.*;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 채팅방 (CHAT_ROOMS)
 */
@Data
public class ChatRoomVO {
    private Long roomNum;        // ROOM_NUM (PK)
    private Long itemNum;        // ITEM_NUM (FK ITEMS)
    private Long sellerNum;      // SELLER_NUM (FK USERS)
    private Long buyerNum;       // BUYER_NUM (FK USERS)
    private String lastMessage;  // LAST_MESSAGE
    private Timestamp updatedAt; // UPDATED_AT
    private int isDeleted;       // IS_DELETED (0/1)

    // 조인 결과
    private String opponentName; // 상대방 닉네임
    private String itemTitle;    // 상품명
    private Long itemPrice;      // 상품 가격
    private int itemStatus;      // 상품 상태 (1판매중/2예약중/3거래완료) — 채팅방에서 판매완료 버튼 노출 여부 판단용
    private int unreadCount;     // 안 읽음 수
}
