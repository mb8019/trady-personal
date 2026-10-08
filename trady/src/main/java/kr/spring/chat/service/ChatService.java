package kr.spring.chat.service;

import kr.spring.chat.vo.*;
import kr.spring.chat.dao.*;
import kr.spring.chat.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Collections;
import java.util.List;

/**
 * 채팅 서비스
 * 방 접근 권한(내가 그 방의 구매자/판매자인지)을 항상 서버에서 검증합니다.
 */
@Service
@RequiredArgsConstructor
public class ChatService {

    private final ChatMapper chatMapper;

    public List<ChatRoomVO> rooms(Long userNum) {
        return chatMapper.findRooms(userNum);
    }

    public ChatRoomVO room(Long roomNum) {
        return chatMapper.findRoom(roomNum);
    }

    /** 이 방이 myNum(나) 소유(구매자 또는 판매자)인지 확인 */
    private boolean isMine(ChatRoomVO room, Long myNum) {
        if (room == null || myNum == null) return false;
        return myNum.equals(room.getBuyerNum()) || myNum.equals(room.getSellerNum());
    }

    /** 상품 상세 → 채팅하기: 방이 없으면 생성, 있으면 기존 방 반환 (실제 판매자 ↔ 구매자 매칭) */
    @Transactional
    public Long enterRoom(ChatRoomVO room) {
        if (room.getSellerNum() != null && room.getSellerNum().equals(room.getBuyerNum())) {
            return null;   // 본인 상품에는 채팅방을 열 수 없음
        }
        Long existing = chatMapper.findRoomByItemAndBuyer(room.getItemNum(), room.getBuyerNum());
        if (existing != null) return existing;
        chatMapper.insertRoom(room);
        return room.getRoomNum();   // insert 시 selectKey 로 채워짐
    }

    @Transactional
    public List<ChatMessageVO> messages(Long roomNum, Long myNum) {
        ChatRoomVO room = chatMapper.findRoom(roomNum);
        if (!isMine(room, myNum)) return Collections.emptyList();   // 내 방이 아니면 열람 불가
        chatMapper.markRead(roomNum, myNum);     // 입장 시 상대가 보낸 메시지를 읽음 처리
        return chatMapper.findMessages(roomNum);
    }

    /** @return 전송 성공 여부 (내 방이 아니면 false) */
    @Transactional
    public boolean send(ChatMessageVO message, Long myNum) {
        ChatRoomVO room = chatMapper.findRoom(message.getRoomNum());
        if (!isMine(room, myNum)) return false;   // 내 방이 아니면 전송 불가
        chatMapper.insertMessage(message);
        // 목록 미리보기(LAST_MESSAGE)는 메시지 본문보다 컬럼이 작아 앞부분만 저장
        String preview = message.getContent();
        if (preview != null && preview.length() > 300) preview = preview.substring(0, 300);
        chatMapper.updateLastMessage(message.getRoomNum(), preview);
        return true;
    }

    public Long findUserNumById(String userId) {
        return chatMapper.findUserNumById(userId);
    }

    /** 헤더 채팅 배지용 — 내 전체 안읽음 메시지 수 */
    public int totalUnread(Long userNum) {
        return chatMapper.countUnread(userNum);
    }

    /** 상품 상세에서 판매완료 시 사용할, 가장 최근 대화한 구매자 (없으면 null) */
    public Long findRecentBuyerForItem(Long itemNum) {
        return chatMapper.findRecentBuyerForItem(itemNum);
    }
}
