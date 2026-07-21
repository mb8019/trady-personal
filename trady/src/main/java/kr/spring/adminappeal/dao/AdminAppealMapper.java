package kr.spring.adminappeal.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import kr.spring.adminappeal.vo.AdminAppealVO;

@Mapper
public interface AdminAppealMapper {

    // 1. 정지 회원의 이의 제기 목록 및 페이징 총 갯수 조회 (R 기능)
    List<AdminAppealVO> selectAppealList(Map<String, Object> map);
    int selectAppealRowCount(Map<String, Object> map);

    // 2. 이의 제기 검토 후 제재유지 혹은 해제 처리 및 답변 수정 (STATUS U 기능)
    int updateAppealStatus(AdminAppealVO adminAppealVO);
}