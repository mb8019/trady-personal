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
import org.springframework.dao.DataIntegrityViolationException;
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
        // USERS의 닉네임 · 이메일 · 휴대폰 번호는 유니크 제약이 있어 저장 전에 한 번 더 확인
        if (memberService.existsNickname(memberVO.getNickname())) {
            map.put("result", "nicknameDuplicated");
            return map;
        }
        if (memberService.existsEmail(memberVO.getEmail())) {
            map.put("result", "emailDuplicated");
            return map;
        }
        if (memberService.existsPhone(memberVO.getPhone())) {
            map.put("result", "phoneDuplicated");
            return map;
        }

        try {
            memberService.registerMember(memberVO);
        } catch (DataIntegrityViolationException e) {
            // 확인 직후 다른 사람이 같은 값으로 가입한 경우 등: 500 대신 실패 결과로 응답
            map.put("result", "duplicated");
            return map;
        }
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
    
    
