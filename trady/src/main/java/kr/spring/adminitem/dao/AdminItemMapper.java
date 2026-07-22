package kr.spring.adminitem.dao; // 패키지 경로는 프로젝트에 맞게 수정

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import kr.spring.adminitem.vo.AdminItemVO;

@Mapper
public interface AdminItemMapper {

    // 1. 등록된 상품 목록 조회 (전체 조회, 필터링, 검색 및 페이징 포함)
    List<AdminItemVO> selectItemList(Map<String, Object> map);

    // 2. 페이징 처리를 위한 총 상품 갯수 조회
    int selectItemRowCount(Map<String, Object> map);

    // 3. 상품 상세 조회 (클릭 후 상세 보기 R)
    AdminItemVO selectItemDetail(Long itemNum);

    // 4. 상품 상태 변경 (임시 숨김, 강제 삭제 처리 U)
    int updateItemStatus(AdminItemVO adminItemVO);
}