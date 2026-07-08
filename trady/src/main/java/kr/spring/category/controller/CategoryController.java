package kr.spring.category.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import kr.spring.category.service.CategoryService;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Controller
@RequestMapping("/admin/category")
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public String categoryPage(Model model) {
        model.addAttribute("parentList", categoryService.selectParentList());
        model.addAttribute("childList", categoryService.selectChildList());
        return "thviews/admin/adminCategory";
    }
}