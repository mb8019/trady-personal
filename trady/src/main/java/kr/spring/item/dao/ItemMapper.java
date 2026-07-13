package kr.spring.item.dao;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;
import java.util.Map;

@Mapper
public interface ItemMapper {
    List<ItemVO> findList(Map<String, Object> param);  // 카테고리/지역/가격/검색/정렬
    ItemVO findByNum(Long itemNum);
    int insert(ItemVO item);
    int update(ItemVO item);
    int updateStatus(@Param("itemNum") Long itemNum, @Param("status") int status);
    int completeSale(@Param("itemNum") Long itemNum, @Param("buyerNum") Long buyerNum);
    int increaseView(Long itemNum);
    int softDelete(Long itemNum);

    // 이미지
    int insertImage(ItemImageVO image);
    List<ItemImageVO> findImages(Long itemNum);

    // 찜
    int insertWish(WishlistVO wish);
    int deleteWish(@Param("userNum") Long userNum, @Param("itemNum") Long itemNum);
    List<ItemVO> findWishItems(Long userNum);
    int countWish(@Param("userNum") Long userNum, @Param("itemNum") Long itemNum);

    // 카테고리
    List<CategoryVO> findCategories();

    // 등록 보조
    Long findUserNumById(@Param("userId") String userId);
    Long findCateNumByName(@Param("name") String name);

    // 판매자 프로필 (닉네임으로 USERS 조회)
    Map<String, Object> findSellerByNickname(@Param("nickname") String nickname);
}
