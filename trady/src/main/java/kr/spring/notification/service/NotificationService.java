package kr.spring.notification.service;

import kr.spring.notification.dao.NotificationMapper;
import kr.spring.notification.vo.NotificationVO;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationMapper notificationMapper;

    public List<NotificationVO> mine(Long userNum) {
        List<NotificationVO> list = notificationMapper.findMine(userNum);
        list.forEach(NotificationVO::splitContent);
        return list;
    }

    /** 알림 생성 — 채팅/후기 등 다른 서비스에서 호출 */
    public void notify(Long userNum, String title, String href, String text) {
        if (userNum == null) return;
        NotificationVO n = new NotificationVO();
        n.setUserNum(userNum);
        n.setTitle(title);
        n.setContent(href + "|" + text);
        notificationMapper.insert(n);
    }
}
