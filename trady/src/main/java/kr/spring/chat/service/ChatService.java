package kr.spring.chat.service;

import kr.spring.chat.vo.*;
import kr.spring.chat.dao.*;
import kr.spring.chat.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

/**
 * 채팅 서비스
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

    /** 상품 상세 → 채팅하기: 방이 없으면 생성, 있으면 기존 방 반환 */
    public Long enterRoom(ChatRoomVO room) {
        return chatMapper.findOrCreateRoom(room);
    }

    @Transactional
    public List<ChatMessageVO> messages(Long roomNum, Long userNum) {
        chatMapper.markRead(roomNum, userNum);     // 입장 시 읽음 처리
        return chatMapper.findMessages(roomNum);
    }

    @Transactional
    public void send(ChatMessageVO message) {
        chatMapper.insertMessage(message);
        chatMapper.updateLastMessage(message.getRoomNum(), message.getContent());
    }
}
