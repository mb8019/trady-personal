package kr.spring.item.vo;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;

import lombok.Data;

/**
 * 카테고리 (CATEGORIES)
 * PARENT_NUM: 상위 카테고리 (대분류는 NULL)
 */
@Data
public class CategoryVO {
    private Long cateNum;    // CATE_NUM (PK)
    private String name;     // NAME
    private Long parentNum;  // PARENT_NUM (FK 상위)
    private int ord;         // ORDER (정렬)
}
