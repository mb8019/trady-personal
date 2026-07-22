package kr.spring.adminboard.dao;

import kr.spring.adminboard.vo.AdminBoardVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;
import java.util.Map;

/**
 * 관리자 게시글 관리 매퍼 (BOARDS)
 * 목록/검색/개수/삭제·복구.
 */
@Mapper
public interface AdminBoardMapper {

    // 동적 조건 목록 (status: all/live/deleted, type, category, from, to, q, offset, size)
    List<AdminBoardVO> findList(Map<String, Object> param);

    // 동적 조건 총 개수
    int countList(Map<String, Object> param);

    // 단건 상세
    AdminBoardVO findByNum(@Param("boardNum") Long boardNum);

    // 삭제(soft) / 복구
    int updateDeleted(@Param("boardNum") Long boardNum, @Param("isDeleted") int isDeleted);

    // 선택 일괄 삭제
    int deleteBatch(@Param("ids") List<Long> ids);
}
