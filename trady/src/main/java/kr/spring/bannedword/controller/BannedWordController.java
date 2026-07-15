package kr.spring.bannedword.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import kr.spring.bannedword.service.BannedWordService;
import kr.spring.bannedword.vo.BannedWordVO;
import kr.spring.util.PagingUtil; // 네 프로젝트 페이징 유틸 경로!

@Controller
public class BannedWordController {

    @Autowired
    private BannedWordService bannedWordService;

    // 1. 금칙어 목록 조회 (페이징 적용)
    @GetMapping("/admin/forbidden/list")
    public String getForbiddenList(
            @RequestParam(value = "pageNum", defaultValue = "1") int currentPage,
            @RequestParam(value = "size", defaultValue = "10") int size,
            Model model) {

        Map<String, Object> map = new HashMap<>();
        
        int count = bannedWordService.getBannedWordCount(map);
        PagingUtil page = new PagingUtil(currentPage, count, size, 10, "list");
        
        map.put("start", page.getStartRow());
        map.put("end", page.getEndRow());

        List<BannedWordVO> list = null;
        if (count > 0) {
            list = bannedWordService.getBannedWordList(map);
        }

        model.addAttribute("count", count);
        model.addAttribute("list", list);
        model.addAttribute("page", page.getPage());
        model.addAttribute("size", size);

        return "thviews/admin/adminBannedWord"; // HTML 경로
    }

    // 2. 금칙어 추가
    @PostMapping("/admin/forbidden/write")
    public String write(BannedWordVO bannedWordVO) {
        bannedWordService.insertBannedWord(bannedWordVO);
        return "redirect:/admin/forbidden/list";
    }

    // 3. 금칙어 삭제
    @PostMapping("/admin/forbidden/delete")
    public String delete(@RequestParam int wordNum) {
        bannedWordService.deleteBannedWord(wordNum);
        return "redirect:/admin/forbidden/list";
    }
}