package kr.spring.item.service;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ItemServiceImpl implements ItemService {

    private final ItemMapper itemMapper;

    @Override
    public List<ItemVO> list(Map<String, Object> param) {
        return itemMapper.findList(param);
    }

    @Override
    @Transactional
    public ItemVO detail(Long itemNum) {
        itemMapper.increaseView(itemNum);          // 조회수 +1
        ItemVO item = itemMapper.findByNum(itemNum);
        // ITEM_IMAGE 테이블에 IMAGE_URL 컬럼이 없어(설계서 원본 스키마) 이미지 목록은 아직 조회하지 않음.
        // 이미지 URL을 저장하려면 ITEM_IMAGE 에 컬럼 추가 후 findImages 호출을 다시 켜세요.
        return item;
    }

    @Override
    public ItemVO detailNoView(Long itemNum) {
        return itemMapper.findByNum(itemNum);
    }

    @Override
    @Transactional
    public Long register(ItemVO item) {
        itemMapper.insert(item);                    // useGeneratedKeys 로 itemNum 채움
        // ITEM_IMAGE 테이블에 IMAGE_URL 컬럼이 없어(설계서 원본 스키마) 이미지 저장은 아직 하지 않음.
        // 컬럼 추가 후 아래 주석을 해제하세요.
        // if (item.getImages() != null) {
        //     for (ItemImageVO img : item.getImages()) {
        //         img.setItemNum(item.getItemNum());
        //         itemMapper.insertImage(img);
        //     }
        // }
        return item.getItemNum();
    }

    @Override
    public void modify(ItemVO item) {
        itemMapper.update(item);
    }

    @Override
    public void changeStatus(Long itemNum, int status) {
        itemMapper.updateStatus(itemNum, status);
    }

    @Override
    public void completeSale(Long itemNum, Long buyerNum) {
        itemMapper.completeSale(itemNum, buyerNum);
    }

    @Override
    public void remove(Long itemNum) {
        itemMapper.softDelete(itemNum);             // IS_DELETED = 1
    }

    @Override
    @Transactional
    public boolean toggleWish(Long userNum, Long itemNum) {
        ItemVO item = itemMapper.findByNum(itemNum);
        if (item != null && item.getSellerNum() != null && item.getSellerNum().equals(userNum)) {
            return false; // 내 판매글은 찜 불가
        }
        boolean liked = itemMapper.countWish(userNum, itemNum) > 0;
        if (liked) {
            itemMapper.deleteWish(userNum, itemNum);
            return false;
        }
        WishlistVO w = new WishlistVO();
        w.setUserNum(userNum);
        w.setItemNum(itemNum);
        itemMapper.insertWish(w);
        return true;
    }

    @Override
    public List<ItemVO> wishList(Long userNum) {
        return itemMapper.findWishItems(userNum);
    }

    @Override
    public List<CategoryVO> categories() {
        return itemMapper.findCategories();
    }

    @Override
    public Long findUserNumById(String userId) {
        return itemMapper.findUserNumById(userId);
    }

    @Override
    public Long findCateNumByName(String name) {
        return itemMapper.findCateNumByName(name);
    }

    @Override
    public Map<String, Object> findSellerByNickname(String nickname) {
        return itemMapper.findSellerByNickname(nickname);
    }
}
