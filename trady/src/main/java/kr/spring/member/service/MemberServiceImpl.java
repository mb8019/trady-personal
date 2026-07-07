package kr.spring.member.service;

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

    @Override
    public MemberVO selectMemberByUserId(String userId) {
        return memberMapper.selectMemberByUserId(userId);
    }

    @Override
    public boolean existsUserId(String userId) {
        return memberMapper.countByUserId(userId) > 0;
    }

    @Override
    @Transactional
    public void registerMember(MemberVO memberVO) {
    	

    	    memberVO.setPassword(passwordEncoder.encode(memberVO.getPassword()));
    	    memberVO.setRole("ROLE_USER");
    	    memberVO.setStatus(1);
   
    	  
    	    System.out.println(memberVO);

    	    memberMapper.insertMember(memberVO);
    }

    @Override
    public boolean existsNickname(String nickname) {

        int count = memberMapper.countByNickname(nickname);

     

        return count > 0;
    }

	@Override
	public boolean existsEmail(String email) {
		
		 int count = memberMapper.countByEmail(email);
		
		return false;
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

