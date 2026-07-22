package kr.spring.adminboard.controller;

import kr.spring.adminboard.service.AdminBoardService;
import kr.spring.adminboard.vo.AdminBoardVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 관리자 게시글 관리
 * - 화면:  GET /admin/board            → thviews/admin/board-manage
 * - 목록:  GET /api/admin/boards       (status,type,category,from,to,q,page,size)
 * - 상세:  GET /api/admin/boards/{num}
 * - 삭제:  DELETE /api/admin/boards/{num}
 * - 복구:  PATCH  /api/admin/boards/{num}/restore
 * - 일괄삭제: POST /api/admin/boards/delete  { ids:[...] }
 */
@Controller
@RequiredArgsConstructor
public class AdminBoardController {

    private final AdminBoardService service;

    @GetMapping("/admin/board")
    public String page() { return "thviews/admin/board-manage"; }

    @GetMapping("/api/admin/boards")
    @ResponseBody
    public Map<String, Object> list(
            @RequestParam(defaultValue = "all") String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to,
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size) {

        Map<String, Object> p = new HashMap<>();
        p.put("status", status); p.put("type", type); p.put("category", category);
        p.put("from", from); p.put("to", to); p.put("q", q);
        p.put("offset", (page - 1) * size); p.put("size", size);

        Map<String, Object> res = new HashMap<>();
        res.put("total", service.count(p));
        res.put("list", service.list(p));
        return res;
    }

    @GetMapping("/api/admin/boards/{num}")
    @ResponseBody
    public AdminBoardVO detail(@PathVariable Long num) { return service.detail(num); }

    @DeleteMapping("/api/admin/boards/{num}")
    @ResponseBody
    public Map<String, Object> delete(@PathVariable Long num) {
        service.setDeleted(num, 1);
        return Map.of("ok", true);
    }

    @PatchMapping("/api/admin/boards/{num}/restore")
    @ResponseBody
    public Map<String, Object> restore(@PathVariable Long num) {
        service.setDeleted(num, 0);
        return Map.of("ok", true);
    }

    @PostMapping("/api/admin/boards/delete")
    @ResponseBody
    public Map<String, Object> deleteBatch(@RequestBody Map<String, List<Long>> body) {
        service.deleteBatch(body.get("ids"));
        return Map.of("ok", true);
    }
}
