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
    public void updateProfile(String userId, String nickname, String email, String phone) {
        myPageMapper.updateProfile(userId, nickname, email, phone);
    }

    @Transactional
    public void updatePassword(String userId, String rawPassword) {
        myPageMapper.updatePassword(userId, passwordEncoder.encode(rawPassword));
    }

    /** 집 주소 수정 */
    @Transactional
    public void updateAddress(String userId, String address1, String address2) {
        myPageMapper.updateAddress(userId, address1, address2);
    }

    /** 알림 설정 저장 (Y/N) */
    @Transactional
    public void updateNoti(String userId, String notiChat, String notiDeal, String notiMkt) {
        myPageMapper.updateNoti(userId, notiChat, notiDeal, notiMkt);
    }

    /** 계정 설정 화면용 조회 (주소 포함) */
    public java.util.Map<String, Object> selectAccount(String userId) {
        return myPageMapper.selectAccount(userId);
    }

    /** 계정 설정 프로필 사진 저장 (photo=null 이면 사진 제거) */
    @Transactional
    public void updatePhotoByUserId(String userId, String photo) {
        myPageMapper.updatePhotoByUserId(userId, photo);
    }
}
