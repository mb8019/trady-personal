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
	
	@PostMapping("/update")
	public Map<String,String> update(AdminCategoryVO categoryVO){
		
		Map<String,String> map = new HashMap<>();
		categoryService.updateCategory(categoryVO);
		
		map.put("result", "success");
		
		return map;
	}
	
	@PostMapping("/delete")
	public Map<String,String> delete(Long cateNum){
		
		Map<String,String> map = new HashMap<>();
		
		//대분류에 소분류가 있는지 확인
		if(categoryService.hasChildCategory(cateNum)) {
			map.put("result", "hasChild");
			return map;
		}
		categoryService.deleteCategory(cateNum);
		map.put("result", "success");
		return map;
	}
	
}
