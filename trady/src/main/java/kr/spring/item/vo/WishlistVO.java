package kr.spring.item.vo;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;

import lombok.Data;

/**
 * 찜 (WISHLISTS)
 */
@Data
public class WishlistVO {
    private Long wishNum;  // WISH_NUM (PK)
    private Long userNum;  // USER_NUM (FK USERS)
    private Long itemNum;  // ITEM_NUM (FK ITEMS)
}
  