package kr.spring.member.service;

import kr.spring.adminmember.dao.AdminMemberMapper;
import kr.spring.member.dao.MemberMapper;
import kr.spring.member.dao.MyPageMapper;
import kr.spring.member.vo.MemberVO;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class MemberServiceImpl implements MemberService {

    private final MemberMapper memberMapper;
    private final PasswordEncoder passwordEncoder;
    private final MyPageMapper myPageMapper;
    private final AdminMemberMapper adminMemberMapper; 

    @Override
    public MemberVO selectMemberByUserId(String userId) {
        return memberMapper.selectMemberByUserId(userId);
    }

    @Override
    public boolean existsUserId(String userId) {
        return memberMapper.countByUserId(userId) > 0;
    }

    // ★ 하나로 합쳐진 registerMember 메서드
    @Override
    @Transactional
    public void registerMember(MemberVO memberVO) {

        memberVO.setPassword(passwordEncoder.encode(memberVO.getPassword()));
        memberVO.setRole("ROLE_USER");
        memberVO.setStatus(1);

        System.out.println(memberVO);

        // 1. 회원 정보 저장
        memberMapper.insertMember(memberVO);

        // 2. 가입 즉시 로그인 시간을 기록해서 NULL 방지
        adminMemberMapper.updateLastLogin(memberVO.getUserId());
    }

    @Override
    public boolean existsNickname(String nickname) {
        int count = memberMapper.countByNickname(nickname);
        return count > 0;
    }

    @Override
    public boolean existsEmail(String email) {
        int count = memberMapper.countByEmail(email);
        // ※ 참고: 여기 return false;로 되어 있는데, count > 0;으로 수정해야 제대로 작동할 거야!
        return count > 0; 
    }

    @Override
    public boolean existsPhone(String phone) {
        return memberMapper.countByPhone(phone) > 0;
    }

    @Override
    public void updatePhoto(Long userNum, String filename) {
        myPageMapper.updatePhoto(userNum, filename);
    }

    @Override
    public MemberVO selectMemberForMyPage(Long userNum) {
        return myPageMapper.selectMemberForMyPage(userNum);
    }
    
}