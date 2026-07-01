package kr.spring.main.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MainController {

    @GetMapping("/")
    public String index() {
        return "thviews/main/index";
    }

    @GetMapping("/seller")
    public String seller() {
        return "thviews/main/seller";
    }

    @GetMapping("/board/list")
    public String boardList() {
        return "thviews/main/board-list";
    }

    @GetMapping("/board/detail")
    public String boardDetail() {
        return "thviews/main/board-detail";
    }

    @GetMapping("/mypage")
    public String mypage() {
        return "thviews/main/mypage";
    }

    @GetMapping("/chat")
    public String chat() {
        return "thviews/main/chat";
    }

    @GetMapping("/event")
    public String event() {
        return "thviews/main/event";
    }

    @GetMapping("/item/list")
    public String itemList() {
        return "thviews/main/item-list";
    }

    @GetMapping("/item/detail")
    public String itemDetail() {
        return "thviews/main/item-detail";
    }

    @GetMapping("/item/write")
    public String itemWrite() {
        return "thviews/main/item-write";
    }

    @GetMapping("/item/update")
    public String itemUpdate() {
        return "thviews/main/item-update";
    }

    @GetMapping("/wish/list")
    public String wishList() {
        return "thviews/main/wish-list";
    }
}