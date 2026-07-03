package kr.spring.member.controller;

import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;

import org.springframework.web.bind.annotation.*;
import kr.spring.member.service.MemberServiceImpl;
import org.springframework.beans.factory.annotation.Qualifier;

import java.util.HashMap;
import java.util.Map;

@RestController

@RequestMapping("/member")
public class MemberRestController {

    private final MemberService memberService;

    public MemberRestController(
            @Qualifier("memberServiceImpl") MemberService memberService) {
        this.memberService = memberService;
    }
    
    @PostMapping("/registerUser")
    public Map<String, String> registerUser(MemberVO memberVO) {
        Map<String, String> map = new HashMap<>();

        if (memberService.existsUserId(memberVO.getUserId())) {
            map.put("result", "idDuplicated");
            return map;
        }

        memberService.registerMember(memberVO);
        map.put("result", "success");
        return map;
    } 

    @PostMapping("/confirmId")
    public Map<String, String> confirmId(@RequestParam("userId") String userId) {
        Map<String, String> map = new HashMap<>();

        if (memberService.existsUserId(userId)) {
            map.put("result", "idDuplicated");
        } else {
            map.put("result", "idNotFound");
        }

        return map;
    }

    @PostMapping("/confirmNickname")
    @ResponseBody
    public Map<String, String> confirmNickname(@RequestParam("nickname") String nickname) {

        Map<String, String> map = new HashMap<>();

        boolean exists = memberService.existsNickname(nickname);

      
        if (exists) {
            map.put("result", "nicknameDuplicated");
        } else {
            map.put("result", "nicknameNotFound");
        }

       

        return map;  
    }
     
    @PostMapping("confirmEmail")
    @ResponseBody
    public Map<String,String> confirmEmail(@RequestParam("email") String email ){
    	Map<String,String> map = new HashMap<>();
    	boolean exists = memberService.existsEmail(email);
    	
    	if (exists) {
            map.put("result", "emailDuplicated");
        } else {
            map.put("result", "emailNotFound");
        }
    	
    	return map;
    }
    
}