package kr.spring.notice.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import kr.spring.notice.vo.AdminNoticeVO;

@Mapper
public interface NoticeMapper {

    //공지사항 목록
    List<AdminNoticeVO> selectNoticeList(AdminNoticeVO noticeVO);

    //공지사항 개수
    int selectNoticeCount(AdminNoticeVO noticeVO);

    //공지사항 상세
    AdminNoticeVO selectNotice(Long noticeNum);

    //공지사항 등록
    void insertNotice(AdminNoticeVO noticeVO);

    //공지사항 수정
    void updateNotice(AdminNoticeVO noticeVO);

    //공지사항 삭제
    void deleteNotice(Long noticeNum);

    //조회수 증가
    void updateHit(Long noticeNum);

    //중요공지 개수
    int selectImportantCount();
}