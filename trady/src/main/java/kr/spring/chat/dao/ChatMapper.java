package kr.spring.chat.dao;

import kr.spring.chat.vo.*;
import kr.spring.chat.dao.*;
import kr.spring.chat.service.*;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface ChatMapper {
    List<ChatRoomVO> findRooms(Long userNum);
    ChatRoomVO findRoom(Long roomNum);
    Long findRoomByItemAndBuyer(@Param("itemNum") Long itemNum, @Param("buyerNum") Long buyerNum);
    int insertRoom(ChatRoomVO room);
    int updateLastMessage(@Param("roomNum") Long roomNum, @Param("lastMessage") String lastMessage);

    List<ChatMessageVO> findMessages(Long roomNum);
    int insertMessage(ChatMessageVO message);
    int markRead(@Param("roomNum") Long roomNum, @Param("userNum") Long userNum);

    // 등록 보조
    Long findUserNumById(@Param("userId") String userId);
}
