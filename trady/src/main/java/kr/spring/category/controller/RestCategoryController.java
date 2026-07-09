package kr.spring.category.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import kr.spring.admincategory.vo.AdminCategoryVO;
import kr.spring.category.service.CategoryService;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin/category")
public class RestCategoryController {

	private final CategoryService categoryService;
	
	@PostMapping("/write")
	public Map<String,String> write(AdminCategoryVO categoryVO){
		
		Map<String,String> map = new HashMap<>();
		//이름 중복 체크
		if(categoryService.existsCategoryName(categoryVO)) {
			map.put("result", "duplicated");
			return map;
		}
		
		categoryService.insertCategory(categoryVO);
		
		map.put("result", "success");
		return map;
	}
	
}
