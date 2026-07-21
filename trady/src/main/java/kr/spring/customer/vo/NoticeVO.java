package kr.spring.customer.vo;

import java.util.Date;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class NoticeVO {

    // 공지사항 번호
    // NOTICE_NUM
    private Long noticeNum;

    // 관리자 번호
    // MEM_NUM
    private Long memNum;

    // 제목
    // TITLE
    private String title;

    // 내용
    // CONTENT
    private String content;

    // 중요 공지 여부
    // IMPORTANT
    // 0: 일반 공지
    // 1: 중요 공지
    private Integer important;

    // 조회수
    // HIT
    private Integer hit;

    // 등록일
    // REG_DATE
    private Date regDate;

    // 수정일
    // MODIFY_DATE
    private Date modifyDate;
}