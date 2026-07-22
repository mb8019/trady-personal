package kr.spring.adminitem.controller; // 패키지 경로는 프로젝트에 맞게 수정

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import kr.spring.adminitem.service.AdminItemService;
import kr.spring.adminitem.vo.AdminItemVO;
import kr.spring.util.PagingUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Controller
@RequiredArgsConstructor
public class AdminItemController {

    private final AdminItemService adminItemService;

    /**
     * 1. 등록된 상품 목록 조회 (전체 R, 필터링 R, 검색 R 통합)
     * - 화면 URL: /admin/item/list
     */
    @GetMapping("/admin/item/list")
    public String itemList(
            @RequestParam(value = "pageNum", defaultValue = "1") int pageNum,
            @RequestParam(value = "size", defaultValue = "10") int size,
            @RequestParam(value = "isDeleted", required = false) String isDeleted,
            // ★ 여기서 받던 status 파라미터 삭제!
            @RequestParam(value = "keyword", required = false) String keyword,
            Model model) {

        Map<String, Object> map = new HashMap<>();
        map.put("isDeleted", isDeleted);
        // ★ map.put("status", status); 하던 것도 삭제!
        map.put("keyword", keyword);
        
        // ... 이하 동일

        // 2) 조건에 맞는 총 상품 갯수 구하기
        int count = adminItemService.getItemRowCount(map);

        // 3) 페이징 처리 유틸 적용
        PagingUtil page = new PagingUtil(pageNum, count, size, 10, "list");
        map.put("start", page.getStartRow());
        map.put("end", page.getEndRow());

        // 4) 목록 데이터 가져오기
        List<AdminItemVO> list = null;
        if (count > 0) {
            list = adminItemService.getItemList(map);
        }

        // 5) 뷰(Thymeleaf)로 전달할 데이터 세팅
        model.addAttribute("list", list);
        model.addAttribute("page", page);
        model.addAttribute("searchParam", map);
        model.addAttribute("size", size);
        model.addAttribute("count", count);

        // HTML 템플릿 경로 반환
        return "thviews/admin/adminItemList"; 
    }

    /**
     * 2. 상품 상세 조회 (클릭 후 상세 R)
     * - 비동기(AJAX) 통신으로 상품 데이터를 JSON으로 반환
     */
    @GetMapping("/admin/item/detailAjax")
    @ResponseBody
    public Map<String, Object> itemDetailAjax(@RequestParam("itemNum") Long itemNum) {
        Map<String, Object> mapJson = new HashMap<>();
        
        try {
            AdminItemVO item = adminItemService.getItemDetail(itemNum);
            
            if (item != null) {
                mapJson.put("result", "success");
                mapJson.put("item", item); // 조회된 상품 데이터 통째로 넘김
            } else {
                mapJson.put("result", "notFound");
            }
        } catch (Exception e) {
            log.error("상품 상세 조회 중 에러 발생", e);
            mapJson.put("result", "error");
        }
        
        return mapJson;
    }

    /**
     * 3. 상품 임시 숨김 / 강제 삭제 (STATUS U)
     * - 관리자가 버튼을 클릭하면 AJAX로 상태 업데이트
     */
    @PostMapping("/admin/item/updateStatus")
    @ResponseBody
    public Map<String, Object> updateItemStatus(AdminItemVO adminItemVO) {
        Map<String, Object> mapJson = new HashMap<>();
        
        try {
            // 전달받은 adminItemVO 안에는 itemNum과 변경할 isDeleted 값(1 또는 2)이 들어있음
            int result = adminItemService.modifyItemStatus(adminItemVO);
            
            if (result > 0) {
                mapJson.put("result", "success");
            } else {
                mapJson.put("result", "fail");
            }
        } catch (Exception e) {
            log.error("상품 상태 변경 중 에러 발생", e);
            mapJson.put("result", "error");
        }
        
        return mapJson;
    }
}