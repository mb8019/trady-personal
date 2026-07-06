package kr.spring.item.vo;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;

import lombok.Data;

/**
 * 상품 이미지 (ITEM_IMAGE)
 * IS_THUMB: Y/N (대표 이미지 여부)
 */  
@Data
public class ItemImageVO {
    private Long imageNum;   // IMAGE_NUM (PK)
    private Long itemNum;    // ITEM_NUM (FK ITEMS)
    private String imageUrl; // 저장 경로/파일명
    private int ord;         // ORDER (정렬)
    private String isThumb;  // IS_THUMB (Y/N)
}
