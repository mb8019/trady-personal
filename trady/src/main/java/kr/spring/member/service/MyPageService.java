package kr.spring.member.service;

import kr.spring.member.dao.MyPageMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 마이페이지 회원정보 수정 서비스
 */
@Service
@RequiredArgsConstructor
public class MyPageService {

    private final MyPageMapper myPageMapper;
    private final PasswordEncoder passwordEncoder;   // SecurityConfig 의 BCrypt 빈 주입

    @Transactional
    public void updateProfile(String userId, String nickname, String email, String phone, String photo) {
        myPageMapper.updateProfile(userId, nickname, email, phone, photo);
    }

    @Transactional
    public void updatePassword(String userId, String rawPassword) {
        myPageMapper.updatePassword(userId, passwordEncoder.encode(rawPassword));
    }
}
