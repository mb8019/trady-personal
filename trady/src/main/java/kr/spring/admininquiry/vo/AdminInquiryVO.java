package kr.spring.admininquiry.vo;

import java.util.Date;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminInquiryVO {

    // 문의 번호
    private Long inqNum;

    // 문의 작성 회원 번호
    private Long userNum;

    // 문의 제목
    private String title;

    // 문의 내용
    private String content;

    // 답변 상태
    // 0: 미답변
    // 1: 답변완료
    private Integer status;

    // 관리자 답변
    private String replyContent;

    // 문의 등록일
    private Date createdAt;

    // 답변 등록일
    private Date replyAt;


    /* =========================
       USERS 조인 화면 표시용
       ========================= */

    // 작성자 닉네임
    private String writerName;

    // 작성자 아이디
    private String userId;


    /* =========================
       검색 및 필터용
       ========================= */

    // 검색 기준
    // 1: 제목
    // 2: 문의 내용
    // 3: 작성자 닉네임
    private String keyfield;

    // 검색어
    private String keyword;

    // 상태 필터
    // null: 전체
    // 0: 미답변
    // 1: 답변완료
    private Integer searchStatus;
}