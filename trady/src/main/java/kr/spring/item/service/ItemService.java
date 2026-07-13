package kr.spring.item.service;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;

import java.util.List;
import java.util.Map;

public interface ItemService {
    List<ItemVO> list(Map<String, Object> param);
    ItemVO detail(Long itemNum);        // 조회수 증가 포함
    ItemVO detailNoView(Long itemNum);  // 조회수 증가 없이 조회 (내부 검증용)
    Long register(ItemVO item);
    void modify(ItemVO item);
    void changeStatus(Long itemNum, int status);
    void completeSale(Long itemNum, Long buyerNum);
    void remove(Long itemNum);

    // 찜
    boolean toggleWish(Long userNum, Long itemNum);
    List<ItemVO> wishList(Long userNum);

    // 카테고리
    List<CategoryVO> categories();

    // 등록 보조: 로그인 아이디 → USER_NUM, 카테고리명 → CATE_NUM
    Long findUserNumById(String userId);
    Long findCateNumByName(String name);

    // 판매자 프로필 (닉네임 → USERS)
    java.util.Map<String, Object> findSellerByNickname(String nickname);
}
