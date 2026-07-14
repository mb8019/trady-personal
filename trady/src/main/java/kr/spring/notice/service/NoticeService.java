package kr.spring.notice.service;

import java.util.List;

import kr.spring.notice.vo.NoticeVO;

public interface NoticeService {

    //공지사항 목록
    List<NoticeVO> selectNoticeList(NoticeVO noticeVO);

    //공지사항 개수
    int selectNoticeCount(NoticeVO noticeVO);

    //공지사항 상세
    NoticeVO selectNotice(Long noticeNum);

    //공지사항 등록
    void insertNotice(NoticeVO noticeVO);

    //공지사항 수정
    void updateNotice(NoticeVO noticeVO);

    //공지사항 삭제
    void deleteNotice(Long noticeNum);

    //조회수 증가
    void updateHit(Long noticeNum);

    //중요공지 개수
    int selectImportantCount();
}