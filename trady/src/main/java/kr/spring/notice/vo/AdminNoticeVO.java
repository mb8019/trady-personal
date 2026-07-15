package kr.spring.notice.vo;

import java.util.Date;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminNoticeVO {

    // 공지사항 번호
    private Long noticeNum;

    // 작성 관리자 회원 번호
    private Long memNum;

    // 제목
    private String title;

    // 내용
    private String content;

    // 중요 공지 여부
    // 0: 일반 공지, 1: 중요 공지
    private Integer important;

    // 조회수
    private Integer hit;

    // 등록일
    private Date regDate;

    // 수정일
    private Date modifyDate;


    /* =========================
       화면 표시용
       ========================= */

    // 작성 관리자 닉네임
    private String nickname;


    /* =========================
       검색용
       ========================= */

    // 검색 기준: title, content
    private String keyfield;

    // 검색어
    private String keyword;
}