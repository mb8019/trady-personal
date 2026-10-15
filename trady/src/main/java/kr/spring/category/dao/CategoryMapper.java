package kr.spring.category.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import kr.spring.admincategory.vo.AdminCategoryVO;

@Mapper
public interface CategoryMapper {

    // 대분류 목록
    List<AdminCategoryVO> selectParentList();

    // 소분류 목록
    List<AdminCategoryVO> selectChildList();

    // 전체 목록
    List<AdminCategoryVO> selectCategoryList();

    // 상세 조회
    AdminCategoryVO selectCategory(Long cateNum);

    // 등록
    void insertCategory(AdminCategoryVO categoryVO);

    // 수정
    void updateCategory(AdminCategoryVO categoryVO);

    // 삭제
    void deleteCategory(Long cateNum);

    // 하위 카테고리 개수
    int countChildCategory(Long cateNum);

    // 이 카테고리를 쓰는 상품 수 (삭제 전 확인: ITEMS가 CATEGORIES를 참조)
    int countItemsInCategory(Long cateNum);

    // 이름 중복 체크
    int countCategoryName(AdminCategoryVO categoryVO);
    //카테고리 중복방지
    int countSortOrder(AdminCategoryVO adminCategoryVO);
    //카테고리 순서밀기
    void increaseSortOrder(AdminCategoryVO adminCategoryVO);
    //카테고리 순서당기기
    void decreaseSortOrder(AdminCategoryVO adminCategoryVO);
    
    void increaseSortOrderForMove(AdminCategoryVO categoryVO);

    void decreaseSortOrderForMove(AdminCategoryVO categoryVO);
}