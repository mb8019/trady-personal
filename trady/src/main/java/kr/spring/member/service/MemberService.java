package kr.spring.member.service;

import org.springframework.web.multipart.MultipartFile;

import kr.spring.member.vo.MemberVO;
  
public interface MemberService {
	
	
    MemberVO selectMemberByUserId(String userId);
    boolean existsUserId(String userId);  
    void registerMember(MemberVO memberVO);
    boolean existsNickname(String nickname);
    boolean existsEmail(String email);
    boolean existsPhone(String phone);
   
    void updatePhoto(Long userNum,String filename);
    MemberVO selectMemberForMyPage(Long userNum);
}
