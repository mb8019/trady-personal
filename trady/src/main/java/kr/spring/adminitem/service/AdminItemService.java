package kr.spring.adminitem.service; // 프로젝트 패키지 경로에 맞게 수정!

import java.util.List;
import java.util.Map;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.adminitem.dao.AdminItemMapper;
import kr.spring.adminitem.vo.AdminItemVO;

@Service
@Transactional
@RequiredArgsConstructor
public class AdminItemService {

    private final AdminItemMapper adminItemMapper;

    /**
     * 1. 등록된 상품 목록 조회 (페이징, 필터, 검색 적용)
     */
    public List<AdminItemVO> getItemList(Map<String, Object> map) {
        return adminItemMapper.selectItemList(map);
    }

    /**
     * 2. 페이징 처리를 위한 총 상품 갯수 조회
     */
    public int getItemRowCount(Map<String, Object> map) {
        return adminItemMapper.selectItemRowCount(map);
    }

    /**
     * 3. 상품 상세 조회 (PK 기반 단건 조회)
     */
    public AdminItemVO getItemDetail(Long itemNum) {
        return adminItemMapper.selectItemDetail(itemNum);
    }

    /**
     * 4. 상품 상태 변경 (임시 숨김, 강제 삭제 통합 처리)
     */
    public int modifyItemStatus(AdminItemVO adminItemVO) {
        return adminItemMapper.updateItemStatus(adminItemVO);
    }
}