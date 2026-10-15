package kr.spring.category.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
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
		// 이 카테고리로 등록된 상품이 있으면 DB 오류(500) 대신 안내 (화면은 hasItem 문구를 이미 갖고 있음)
		if(categoryService.hasItems(cateNum)) {
			map.put("result", "hasItem");
			return map;
		}
		try {
			categoryService.deleteCategory(cateNum);
		} catch (DataIntegrityViolationException e) {
			// 다른 데이터가 아직 이 카테고리를 참조하는 경우
			map.put("result", "hasItem");
			return map;
		}
		map.put("result", "success");
		return map;
	}
	
}
