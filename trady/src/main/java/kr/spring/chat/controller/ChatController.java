package kr.spring.chat.controller;

import kr.spring.chat.vo.*;
import kr.spring.chat.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 채팅 컨트롤러
 * 신원(누가 나인지)은 항상 로그인 세션(Principal)에서 서버가 직접 결정합니다.
 * 클라이언트가 보낸 userNum/senderNum 값은 신뢰하지 않습니다(다른 사람인 척 도용 방지).
 */
@Controller
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    /* ===== 화면 ===== */
    @GetMapping("/chat.html")
    public String chat(Principal principal, org.springframework.ui.Model model) {
        if (principal == null) return "redirect:/member/login";
        Long myNum = myUserNum(principal);
        model.addAttribute("loginUserNum", myNum);
        return "thviews/chat/chat";
    }

    /* ===== 데이터 API ===== */
    @GetMapping("/api/chat/rooms")
    @ResponseBody
    public List<ChatRoomVO> apiRooms(Principal principal) {
        Long myNum = myUserNum(principal);
        if (myNum == null) return Collections.emptyList();
        return chatService.rooms(myNum);
    }

    @PostMapping("/api/chat/rooms")
    @ResponseBody
    public Map<String, Object> apiEnter(@RequestBody ChatRoomVO room, Principal principal) {
        Map<String, Object> res = new HashMap<>();
        Long myNum = myUserNum(principal);
        if (myNum == null) { res.put("ok", false); res.put("msg", "로그인이 필요합니다."); return res; }
        room.setBuyerNum(myNum);   // 채팅을 "여는" 사람 = 구매 희망자 = 나
        Long roomNum = chatService.enterRoom(room);
        res.put("ok", roomNum != null);
        res.put("roomNum", roomNum);
        return res;
    }

    @GetMapping("/api/chat/rooms/{roomNum}/messages")
    @ResponseBody
    public List<ChatMessageVO> apiMessages(@PathVariable Long roomNum, Principal principal) {
        Long myNum = myUserNum(principal);
        if (myNum == null) return Collections.emptyList();
        return chatService.messages(roomNum, myNum);   // 내 방이 아니면 서비스에서 빈 목록 반환
    }

    @PostMapping("/api/chat/rooms/{roomNum}/messages")
    @ResponseBody
    public Map<String, Object> apiSend(@PathVariable Long roomNum, @RequestBody ChatMessageVO message, Principal principal) {
        Map<String, Object> res = new HashMap<>();
        Long myNum = myUserNum(principal);
        if (myNum == null) { res.put("ok", false); res.put("msg", "로그인이 필요합니다."); return res; }
        message.setRoomNum(roomNum);
        message.setSenderNum(myNum);   // 보낸 사람 = 항상 로그인한 나 (클라이언트 값 무시)
        boolean sent = chatService.send(message, myNum);
        res.put("ok", sent);
        if (!sent) res.put("msg", "내 채팅방이 아니거나 존재하지 않는 방입니다.");
        return res;
    }

    private Long myUserNum(Principal principal) {
        if (principal == null) return null;
        return chatService.findUserNumById(principal.getName());
    }
}
