package kr.spring.member.security;
 
import kr.spring.member.service.MemberService;
import kr.spring.member.vo.MemberVO;
import kr.spring.member.vo.PrincipalDetails;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class UserSecurityService implements UserDetailsService {

    private final MemberService memberService;

    public UserSecurityService(@Qualifier("memberServiceImpl") MemberService memberService) {
        this.memberService = memberService;
    }

    @Override
    public UserDetails loadUserByUsername(String userId) throws UsernameNotFoundException {
        MemberVO member = memberService.selectMemberByUserId(userId);

        if (member == null) {
            throw new UsernameNotFoundException("UserNotFound");
        }

        return new PrincipalDetails(member);
    }
}