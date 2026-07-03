package kr.spring.member.service;

import kr.spring.member.vo.MemberVO;
  
public interface MemberService {
    MemberVO selectMemberByUserId(String userId);
    boolean existsUserId(String userId);  
    void registerMember(MemberVO memberVO);
    boolean existsNickname(String nickname);
    boolean existsEmail(String email);
}
