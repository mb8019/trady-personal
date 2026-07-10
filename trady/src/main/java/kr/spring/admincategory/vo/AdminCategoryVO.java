package kr.spring.admincategory.vo;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminCategoryVO {

    // PK
    private Long cateNum;

    // 카테고리명
    private String name;

    // 부모 카테고리 번호
    private Long parentNum;

    // 노출 순서
    private Integer sortOrder;

    /* ======================
       화면 표시용
       ====================== */

    // 부모 카테고리 이름
    private String parentName;

    private Integer oldSortOrder;

}