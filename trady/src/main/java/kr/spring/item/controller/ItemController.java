package kr.spring.item.controller;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;
import kr.spring.bannedword.service.BannedWordService;
import kr.spring.chat.service.ChatService;
import kr.spring.trade.service.TradeService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 상품(중고거래) 컨트롤러
 *  - 화면(@GetMapping → JSP)
 *  - 데이터 API(@ResponseBody → JSON) : 프런트 JS에서 fetch 로 호출
 */
@Controller
@RequiredArgsConstructor
public class ItemController {

    private final ItemService itemService;
    private final ChatService chatService;
    private final TradeService tradeService;
    private final kr.spring.review.service.ReviewService reviewService;
    private final BannedWordService bannedWordService;

    /* ===== 화면 ===== */
    @GetMapping("/item-list.html")
    public String list() { return "thviews/item/item-list"; }

    @GetMapping("/item-detail.html")
    public String detail(Principal principal, org.springframework.ui.Model model) {
        // 로그인 사용자의 실제 USER_NUM 을 서버에서 확정해 화면에 내려줌 (인증 객체 구조에 의존하지 않음)
        Long loginUserNum = principal != null ? itemService.findUserNumById(principal.getName()) : null;
        model.addAttribute("loginUserNum", loginUserNum);
        return "thviews/item/item-detail";
    }

    @GetMapping("/item-write.html")
    public String write(Principal principal) {
        // 비로그인 접근 차단 (직접 URL 접근 대비 — 서버 측 최종 방어)
        if (principal == null) return "redirect:/member/login";
        return "thviews/item/item-write";
    }

    @GetMapping("/item-update.html")
    public String update() { return "thviews/item/item-update"; }

    // 예전 데모 찜 목록 화면(브라우저에 저장한 예시 데이터) 대신 실제 찜 목록이 있는 마이페이지 탭으로 보냄
    @GetMapping("/wish-list.html")
    public String wish() { return "redirect:/mypage.html?tab=wishlist"; }

    @GetMapping("/seller.html")
    public String seller() { return "thviews/item/seller"; }

    /** 판매자 프로필 API — 닉네임으로 조회. 평점=거래후기 평균, photo=프로필 사진(오후 추가 예정 반영). */
    @GetMapping("/api/seller")
    @ResponseBody
    public Map<String, Object> apiSeller(@RequestParam String name) {
        Map<String, Object> res = new HashMap<>();
        Map<String, Object> seller = itemService.findSellerByNickname(name);
        if (seller == null) {
            res.put("found", false);
            return res;
        }
        Long userNum = ((Number) seller.get("userNum")).longValue();
        res.put("found", true);
        res.put("name", name);
        res.put("region", seller.get("region"));
        res.put("photo", seller.get("photo"));
        Map<String, Object> p = new HashMap<>();
        p.put("seller", userNum);
        res.put("items", itemService.list(p));
        java.util.List<kr.spring.review.vo.ReviewVO> reviews = reviewService.received(userNum);
        res.put("reviews", reviews);
        // 평점 = 받은 거래후기 평균 (후기 없으면 0)
        double sum = 0; int cnt = 0;
        if (reviews != null) {
            for (kr.spring.review.vo.ReviewVO r : reviews) { sum += r.getScore(); cnt++; }
        }
        res.put("rating", cnt > 0 ? Math.round(sum / cnt * 10.0) / 10.0 : 0.0);
        return res;
    }

    /* ===== 데이터 API ===== */
    @GetMapping("/api/items")
    @ResponseBody
    public List<ItemVO> apiList(@RequestParam(required = false) String cat,
                                @RequestParam(required = false) String sub,
                                @RequestParam(required = false) String region,
                                @RequestParam(required = false) Long priceMin,
                                @RequestParam(required = false) Long priceMax,
                                @RequestParam(required = false) String q,
                                @RequestParam(required = false, defaultValue = "recent") String sort) {
        Map<String, Object> p = new HashMap<>();
        p.put("cat", cat); p.put("sub", sub); p.put("region", region);
        p.put("priceMin", priceMin); p.put("priceMax", priceMax);
        p.put("q", q); p.put("sort", sort);
        return itemService.list(p);
    }

    @GetMapping("/api/items/{itemNum}")
    @ResponseBody
    public ItemVO apiDetail(@PathVariable Long itemNum) {
        ItemVO item = itemService.detail(itemNum);
        // 삭제된 상품(판매자 삭제 1 · 관리자 삭제 2)은 예전 링크로 들어와도 '찾을 수 없음'으로 표시
        if (item != null && item.getIsDeleted() != 0) return null;
        return item;
    }

    /** 내 판매 상품 (마이페이지) — 로그인 사용자의 SELLER_NUM 으로 조회 */
    @GetMapping("/api/items/mine")
    @ResponseBody
    public List<ItemVO> apiMyItems(Principal principal) {
        if (principal == null) return java.util.Collections.emptyList();
        Long userNum = itemService.findUserNumById(principal.getName());
        if (userNum == null) return java.util.Collections.emptyList();
        Map<String, Object> p = new HashMap<>();
        p.put("seller", userNum);
        return itemService.list(p);
    }

    /** 찜한 상품 (마이페이지) */
    @GetMapping("/api/items/wish")
    @ResponseBody
    public List<ItemVO> apiWishList(Principal principal) {
        if (principal == null) return java.util.Collections.emptyList();
        Long userNum = itemService.findUserNumById(principal.getName());
        if (userNum == null) return java.util.Collections.emptyList();
        return itemService.wishList(userNum);
    }

    @PostMapping("/api/items")
    @ResponseBody
    public Map<String, Object> apiRegister(@RequestBody ItemVO item, Principal principal) {
        Map<String, Object> res = new HashMap<>();
        if (principal == null) {
            res.put("ok", false);
            res.put("msg", "로그인이 필요합니다.");
            return res;
        }
        // 판매자 = 로그인 사용자 (클라이언트 값 신뢰하지 않음)
        Long sellerNum = itemService.findUserNumById(principal.getName());
        if (sellerNum == null) {
            res.put("ok", false);
            res.put("msg", "회원 정보를 찾을 수 없습니다.");
            return res;
        }
        String banned = bannedWordService.findBannedWord(item.getTitle(), item.getContent());
        if (banned != null) {
            res.put("ok", false);
            res.put("result", "bannedWord");
            res.put("msg", BannedWordService.message(banned));
            return res;
        }
        item.setSellerNum(sellerNum);
        // 카테고리명(예: "전자기기")으로 들어오면 CATE_NUM 으로 변환
        if (item.getCateNum() == null && item.getCateName() != null) {
            item.setCateNum(itemService.findCateNumByName(item.getCateName()));
        }
        if (item.getCateNum() == null) {   // 없는 카테고리면 DB 오류(500) 대신 안내
            res.put("ok", false);
            res.put("msg", "카테고리를 다시 선택해 주세요.");
            return res;
        }
        Long itemNum = itemService.register(item);
        res.put("ok", true);
        res.put("itemNum", itemNum);
        return res;
    }

    /**
     * 수정 · 상태 변경 · 삭제 권한 확인: 로그인한 사용자가 이 상품의 판매자인지
     * @return 문제가 없으면 null, 있으면 바로 돌려줄 응답(401 · 403 · 404)
     */
    private ResponseEntity<String> checkSeller(Long itemNum, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body("loginRequired");
        Long myNum = itemService.findUserNumById(principal.getName());
        ItemVO saved = itemService.detailNoView(itemNum);
        if (saved == null) return ResponseEntity.status(404).body("notFound");
        if (myNum == null || !myNum.equals(saved.getSellerNum())) return ResponseEntity.status(403).body("forbidden");
        return null;
    }

    @PutMapping("/api/items/{itemNum}")
    @ResponseBody
    public ResponseEntity<String> apiModify(@PathVariable Long itemNum, @RequestBody ItemVO item, Principal principal) {
        ResponseEntity<String> denied = checkSeller(itemNum, principal);
        if (denied != null) return denied;
        item.setItemNum(itemNum);
        if (item.getCateNum() == null && item.getCateName() != null) {
            item.setCateNum(itemService.findCateNumByName(item.getCateName()));
        }
        if (item.getCateNum() == null) return ResponseEntity.badRequest().body("invalidCategory");
        String banned = bannedWordService.findBannedWord(item.getTitle(), item.getContent());
        if (banned != null) return ResponseEntity.badRequest().body("bannedWord:" + banned);
        itemService.modify(item);
        return ResponseEntity.ok("ok");
    }

    @PatchMapping("/api/items/{itemNum}/status")
    @ResponseBody
    public ResponseEntity<String> apiStatus(@PathVariable Long itemNum, @RequestParam int status, Principal principal) {
        ResponseEntity<String> denied = checkSeller(itemNum, principal);
        if (denied != null) return denied;
        itemService.changeStatus(itemNum, status);
        return ResponseEntity.ok("ok");
    }

    /**
     * 상품 상세에서 직접 "판매완료" 처리 — 내 상품만 가능.
     * 이 상품으로 대화한 구매자가 있으면 자동으로 확정하고 거래 내역(TRADE)에 기록합니다.
     */
    @PostMapping("/api/items/{itemNum}/complete-sale")
    @ResponseBody
    public Map<String, Object> apiCompleteSaleFromDetail(@PathVariable Long itemNum, Principal principal) {
        Map<String, Object> res = new HashMap<>();
        if (principal == null) { res.put("ok", false); res.put("msg", "로그인이 필요합니다."); return res; }
        Long myNum = itemService.findUserNumById(principal.getName());
        ItemVO item = itemService.detailNoView(itemNum);
        if (item == null || myNum == null || !myNum.equals(item.getSellerNum())) {
            res.put("ok", false);
            res.put("msg", "내 상품만 판매완료 처리할 수 있습니다.");
            return res;
        }
        Long buyerNum = chatService.findRecentBuyerForItem(itemNum);   // 대화한 구매자가 있으면 자동 확정, 없으면 null
        itemService.completeSale(itemNum, buyerNum);
        if (buyerNum != null) {
            tradeService.upsert(itemNum, myNum, buyerNum, 1);
        }
        res.put("ok", true);
        return res;
    }

    @DeleteMapping("/api/items/{itemNum}")
    @ResponseBody
    public ResponseEntity<String> apiRemove(@PathVariable Long itemNum, Principal principal) {
        ResponseEntity<String> denied = checkSeller(itemNum, principal);
        if (denied != null) return denied;
        itemService.remove(itemNum);
        return ResponseEntity.ok("ok");
    }

    @PostMapping("/api/items/{itemNum}/wish")
    @ResponseBody
    public boolean apiWish(@PathVariable Long itemNum, Principal principal) {
        // 신원은 로그인 세션에서 결정 (클라이언트 userNum 신뢰 안 함 → 목록/홈에서도 정상 동작)
        if (principal == null) return false;
        Long userNum = itemService.findUserNumById(principal.getName());
        if (userNum == null) return false;
        return itemService.toggleWish(userNum, itemNum);   // true=찜 추가, false=해제
    }

    @GetMapping("/api/categories")
    @ResponseBody
    public List<CategoryVO> apiCategories() {
        return itemService.categories();
    }
}
