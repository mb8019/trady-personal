package kr.spring.category.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.category.dao.CategoryMapper;
import kr.spring.admincategory.vo.AdminCategoryVO;
import lombok.RequiredArgsConstructor;


@Transactional
@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryMapper categoryMapper;

    @Override
    public List<AdminCategoryVO> selectParentList() {
        return categoryMapper.selectParentList();
    }

    @Override
    public List<AdminCategoryVO> selectChildList() {
        return categoryMapper.selectChildList();
    }

    @Override
    public List<AdminCategoryVO> selectCategoryList() {
        return categoryMapper.selectCategoryList();
    }

    @Override
    public AdminCategoryVO selectCategory(Long cateNum) {
        return categoryMapper.selectCategory(cateNum);
    }

    @Override
    @Transactional
    public void insertCategory(AdminCategoryVO adminCategoryVO) {
    	categoryMapper.increaseSortOrder(adminCategoryVO);
    	categoryMapper.insertCategory(adminCategoryVO);
        
    }

    @Override
    @Transactional
    public void updateCategory(AdminCategoryVO categoryVO) {

        AdminCategoryVO oldCategory =
                categoryMapper.selectCategory(categoryVO.getCateNum());

        Integer oldSortOrder = oldCategory.getSortOrder();
        Integer newSortOrder = categoryVO.getSortOrder();

        categoryVO.setOldSortOrder(oldSortOrder);

        if(newSortOrder < oldSortOrder) {
            // 앞으로 이동
            categoryMapper.increaseSortOrderForMove(categoryVO);

        } else if(newSortOrder > oldSortOrder) {
            // 뒤로 이동
            categoryMapper.decreaseSortOrderForMove(categoryVO);
        }

        categoryMapper.updateCategory(categoryVO);
    }

    @Override
    @Transactional
    public void deleteCategory(Long cateNum) {
      
    	AdminCategoryVO categoryVO = categoryMapper.selectCategory(cateNum);
    	categoryMapper.deleteCategory(cateNum);
    	categoryMapper.decreaseSortOrder(categoryVO);
    }

    @Override
    public boolean hasChildCategory(Long cateNum) {
        return categoryMapper.countChildCategory(cateNum) > 0;
    }

    @Override
    public boolean hasItems(Long cateNum) {
        return categoryMapper.countItemsInCategory(cateNum) > 0;
    }

    @Override
    public boolean existsCategoryName(AdminCategoryVO adminCategoryVO) {
        return categoryMapper.countCategoryName(adminCategoryVO) > 0;
    }

	@Override
	public boolean existsSortOrder(AdminCategoryVO adminCategoryVO) {
		
		return categoryMapper.countSortOrder(adminCategoryVO) > 0;
	}
	
	
}