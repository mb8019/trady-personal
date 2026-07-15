package kr.spring.bannedword.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import kr.spring.bannedword.service.BannedWordService;

@RestController
public class BannedWordApiController {

    @Autowired
    private BannedWordService bannedWordService;

    // 프론트엔드에서 텍스트를 던지면 금칙어 여부 체크
    @PostMapping("/checkForbidden")
    public Map<String, Object> checkText(@RequestParam("text") String text) {
        Map<String, Object> map = new HashMap<>();
        
        // 서비스의 킬러 메서드 호출
        String detectedWord = bannedWordService.checkBannedWord(text);
        
        if (detectedWord != null) {
            map.put("result", "banned"); // 금칙어 발견
            map.put("word", detectedWord);
        } else {
            map.put("result", "clean"); // 통과
        }
        
        return map;
    }
}