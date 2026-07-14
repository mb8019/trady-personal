package kr.spring.notice.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.notice.dao.NoticeMapper;
import kr.spring.notice.vo.NoticeVO;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class NoticeServiceImpl implements NoticeService{

    private final NoticeMapper noticeMapper;

    //공지사항 목록
    @Override
    public List<NoticeVO> selectNoticeList(NoticeVO noticeVO) {
        return noticeMapper.selectNoticeList(noticeVO);
    }

    //공지사항 개수
    @Override
    public int selectNoticeCount(NoticeVO noticeVO) {
        return noticeMapper.selectNoticeCount(noticeVO);
    }

    //공지사항 상세
    @Override
    public NoticeVO selectNotice(Long noticeNum) {
        return noticeMapper.selectNotice(noticeNum);
    }

    //공지사항 등록
    @Override
    public void insertNotice(NoticeVO noticeVO) {

        //중요공지 체크 안하면 null 방지
        if(noticeVO.getImportant() == null) {
            noticeVO.setImportant(0);
        }

        noticeMapper.insertNotice(noticeVO);
    }

    //공지사항 수정
    @Override
    public void updateNotice(NoticeVO noticeVO) {

        if(noticeVO.getImportant() == null) {
            noticeVO.setImportant(0);
        }

        noticeMapper.updateNotice(noticeVO);
    }

    //공지사항 삭제
    @Override
    public void deleteNotice(Long noticeNum) {
        noticeMapper.deleteNotice(noticeNum);
    }

    //조회수 증가
    @Override
    public void updateHit(Long noticeNum) {
        noticeMapper.updateHit(noticeNum);
    }

    //중요공지 개수
    @Override
    public int selectImportantCount() {
        return noticeMapper.selectImportantCount();
    }

}