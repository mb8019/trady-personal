package kr.spring.adminboard.service;

import kr.spring.adminboard.dao.AdminBoardMapper;
import kr.spring.adminboard.vo.AdminBoardVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

/**
 * 관리자 게시글 관리 서비스
 */
@Service
@RequiredArgsConstructor
public class AdminBoardService {

    private final AdminBoardMapper mapper;

    public List<AdminBoardVO> list(Map<String, Object> param) { return mapper.findList(param); }
    public int count(Map<String, Object> param) { return mapper.countList(param); }
    public AdminBoardVO detail(Long boardNum) { return mapper.findByNum(boardNum); }

    @Transactional
    public void setDeleted(Long boardNum, int isDeleted) { mapper.updateDeleted(boardNum, isDeleted); }

    @Transactional
    public void deleteBatch(List<Long> ids) { if (ids != null && !ids.isEmpty()) mapper.deleteBatch(ids); }
}
