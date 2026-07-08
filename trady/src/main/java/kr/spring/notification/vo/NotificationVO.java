package kr.spring.notification.vo;

import lombok.Data;
import java.util.Date;

/**
 * 알림 (NOTIFICATIONS) — TITLE/CONTENT만 있는 단순 스키마라서,
 * CONTENT 안에 "href|표시문구" 형태로 링크를 함께 저장하고 화면에서 분리해 씁니다.
 */
@Data
public class NotificationVO {
    private Long notiNum;
    private Long userNum;
    private String title;
    private String content;   // 저장 형식: "href|표시문구"
    private Date createdAt;

    // content 를 파싱한 화면용 필드 (DB 컬럼 아님)
    private String href;
    private String text;

    public void splitContent() {
        if (content == null) { href = "#"; text = ""; return; }
        int i = content.indexOf('|');
        if (i < 0) { href = "#"; text = content; }
        else { href = content.substring(0, i); text = content.substring(i + 1); }
    }
}
