package kr.spring.chat.controller;

import kr.spring.chat.vo.*;
import kr.spring.chat.dao.*;
import kr.spring.chat.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * 채팅 컨트롤러
 */
@Controller
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    /* ===== 화면 ===== */
    @GetMapping("/chat.html")
    public String chat() { return "thviews/chat/chat"; }

    /* ===== 데이터 API ===== */
    @GetMapping("/api/chat/rooms")
    @ResponseBody
    public List<ChatRoomVO> apiRooms(@RequestParam Long userNum) {
        return chatService.rooms(userNum);
    }

    @PostMapping("/api/chat/rooms")
    @ResponseBody
    public Long apiEnter(@RequestBody ChatRoomVO room) {
        return chatService.enterRoom(room);   // 없으면 생성, 있으면 기존 방
    }

    @GetMapping("/api/chat/rooms/{roomNum}/messages")
    @ResponseBody
    public List<ChatMessageVO> apiMessages(@PathVariable Long roomNum, @RequestParam Long userNum) {
        return chatService.messages(roomNum, userNum);
    }

    @PostMapping("/api/chat/rooms/{roomNum}/messages")
    @ResponseBody
    public String apiSend(@PathVariable Long roomNum, @RequestBody ChatMessageVO message) {
        message.setRoomNum(roomNum);
        chatService.send(message);
        return "ok";
    }
}
