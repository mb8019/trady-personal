package kr.spring.chat.controller;

import kr.spring.bannedword.service.BannedWordService;
import kr.spring.chat.vo.*;
import kr.spring.chat.service.*;
import kr.spring.item.service.ItemService;
import kr.spring.item.vo.ItemVO;
import kr.spring.trade.service.TradeService;
import kr.spring.notification.service.NotificationService;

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
    private final ItemService itemService;
    private final TradeService tradeService;
    private final NotificationService notificationService;
    private final BannedWordService bannedWordService;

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
        // 판매자는 상품 정보에서 결정 (클라이언트가 보낸 sellerNum을 믿으면 남의 상품을 판매완료시킬 수 있음)
        ItemVO item = room.getItemNum() == null ? null : itemService.detailNoView(room.getItemNum());
        if (item == null || item.getIsDeleted() != 0) {
            res.put("ok", false);
            res.put("msg", "상품을 찾을 수 없습니다.");
            return res;
        }
        room.setSellerNum(item.getSellerNum());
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
        String banned = bannedWordService.findBannedWord(message.getContent());
        if (banned != null) { res.put("ok", false); res.put("result", "bannedWord"); res.put("msg", BannedWordService.message(banned)); return res; }
        message.setRoomNum(roomNum);
        message.setSenderNum(myNum);   // 보낸 사람 = 항상 로그인한 나 (클라이언트 값 무시)
        boolean sent = chatService.send(message, myNum);
        res.put("ok", sent);
        if (!sent) { res.put("msg", "내 채팅방이 아니거나 존재하지 않는 방입니다."); return res; }
        // 상대방에게 "새 채팅 메시지" 알림 생성
        ChatRoomVO r = chatService.room(roomNum);
        if (r != null) {
            Long opp = myNum.equals(r.getSellerNum()) ? r.getBuyerNum() : r.getSellerNum();
            String preview = message.getContent() == null ? "" : message.getContent();
            if (preview.length() > 30) preview = preview.substring(0, 30) + "…";
            notificationService.notify(opp, "새 채팅 메시지", "/chat.html?room=" + roomNum, preview);
        }
        return res;
    }

    /** 헤더 채팅 배지 — 내 전체 안읽음 메시지 수 */
    @GetMapping("/api/chat/unread")
    @ResponseBody
    public Map<String, Object> apiUnread(Principal principal) {
        Long myNum = myUserNum(principal);
        Map<String, Object> res = new HashMap<>();
        res.put("count", myNum == null ? 0 : chatService.totalUnread(myNum));
        return res;
    }

    private Long myUserNum(Principal principal) {
        if (principal == null) return null;
        return chatService.findUserNumById(principal.getName());
    }

    /**
     * 채팅방에서 "판매완료" 처리 — 판매자만 가능.
     * 상품 상태를 거래완료로 바꾸고, 구매자를 확정하고, 거래 내역(TRADE)에 기록합니다.
     */
    @PostMapping("/api/chat/rooms/{roomNum}/complete-sale")
    @ResponseBody
    public Map<String, Object> apiCompleteSale(@PathVariable Long roomNum, Principal principal) {
        Map<String, Object> res = new HashMap<>();
        Long myNum = myUserNum(principal);
        if (myNum == null) { res.put("ok", false); res.put("msg", "로그인이 필요합니다."); return res; }
        ChatRoomVO room = chatService.room(roomNum);
        ItemVO item = room == null ? null : itemService.detailNoView(room.getItemNum());
        // 방의 판매자이면서 실제 상품의 판매자여야 함 (예전에 잘못 만들어진 방 대비)
        if (room == null || item == null || !myNum.equals(room.getSellerNum()) || !myNum.equals(item.getSellerNum())) {
            res.put("ok", false);
            res.put("msg", "판매자만 판매완료 처리할 수 있습니다.");
            return res;
        }
        itemService.completeSale(room.getItemNum(), room.getBuyerNum());
        tradeService.upsert(room.getItemNum(), room.getSellerNum(), room.getBuyerNum(), 1);
        res.put("ok", true);
        return res;
    }
}
