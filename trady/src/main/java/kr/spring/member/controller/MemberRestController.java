package kr.spring.member.controller;

import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import kr.spring.member.vo.PrincipalDetails;
import kr.spring.util.FileUtil;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpServletRequest;
import kr.spring.member.service.MemberServiceImpl;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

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
    
    
    //프로필 사진 업데이트
    @PostMapping("/updatePhoto")
    @ResponseBody
    public Map<String,Object> updatePhoto(
            MultipartFile photo,
            HttpServletRequest request,
            @AuthenticationPrincipal PrincipalDetails principal)
            throws Exception {

        String filename = FileUtil.createFile(request, photo);

        memberService.updatePhoto(
                principal.getMemberVO().getUserNum(),
                filename);

        Map<String,Object> map = new HashMap<>();
        map.put("result","success");
        map.put("photo", filename);
        return map;
    }
   
}
    
    
