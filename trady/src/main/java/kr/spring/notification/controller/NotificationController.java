package kr.spring.notification.controller;

import kr.spring.notification.service.NotificationService;
import kr.spring.notification.vo.NotificationVO;
import kr.spring.item.service.ItemService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import java.security.Principal;
import java.util.Collections;
import java.util.List;

@Controller
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;
    private final ItemService itemService;

    @GetMapping("/api/notifications")
    @ResponseBody
    public List<NotificationVO> apiMine(Principal principal) {
        if (principal == null) return Collections.emptyList();
        Long userNum = itemService.findUserNumById(principal.getName());
        if (userNum == null) return Collections.emptyList();
        return notificationService.mine(userNum);
    }
}
