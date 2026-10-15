package kr.spring.category.service;

import java.util.List;

import kr.spring.admincategory.vo.AdminCategoryVO;

public interface CategoryService {

    // 대분류 목록
    List<AdminCategoryVO> selectParentList();

    // 소분류 목록
    List<AdminCategoryVO> selectChildList();

    // 전체 카테고리 목록
    List<AdminCategoryVO> selectCategoryList();

    // 카테고리 상세
    AdminCategoryVO selectCategory(Long cateNum);

    // 카테고리 등록
    void insertCategory(AdminCategoryVO categoryVO);

    // 카테고리 수정
    void updateCategory(AdminCategoryVO categoryVO);

    // 카테고리 삭제
    void deleteCategory(Long cateNum);

    // 하위 카테고리 존재 여부
    boolean hasChildCategory(Long cateNum);

    // 이 카테고리를 쓰는 상품이 있는지 (있으면 삭제 불가)
    boolean hasItems(Long cateNum);

    // 카테고리명 중복 여부
    boolean existsCategoryName(AdminCategoryVO categoryVO);
    //순서 중복 여부
    boolean existsSortOrder(AdminCategoryVO adminCategoryVO);
}