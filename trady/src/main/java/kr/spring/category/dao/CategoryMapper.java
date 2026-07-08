package kr.spring.category.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import kr.spring.category.vo.CategoryVO;

@Mapper
public interface CategoryMapper {

    // 대분류 목록
    List<CategoryVO> selectParentList();

    // 소분류 목록
    List<CategoryVO> selectChildList();

    // 전체 목록
    List<CategoryVO> selectCategoryList();

    // 상세 조회
    CategoryVO selectCategory(Long cateNum);

    // 등록
    void insertCategory(CategoryVO categoryVO);

    // 수정
    void updateCategory(CategoryVO categoryVO);

    // 삭제
    void deleteCategory(Long cateNum);

    // 하위 카테고리 개수
    int countChildCategory(Long cateNum);

    // 이름 중복 체크
    int countCategoryName(CategoryVO categoryVO);
}