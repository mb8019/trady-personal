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

    /** 다른 회원이 이미 쓰는 값이면 안내 문구, 문제없으면 null */
    public String findDuplicate(String userId, String nickname, String email, String phone) {
        if (nickname != null && !nickname.isEmpty() && myPageMapper.countOtherByNickname(userId, nickname) > 0) return "이미 사용 중인 닉네임입니다.";
        if (email != null && !email.isEmpty() && myPageMapper.countOtherByEmail(userId, email) > 0) return "이미 사용 중인 이메일입니다.";
        if (phone != null && !phone.isEmpty() && myPageMapper.countOtherByPhone(userId, phone) > 0) return "이미 가입된 휴대폰 번호입니다.";
        return null;
    }

    @Transactional
    public void updateProfile(String userId, String nickname, String email, String phone) {
        myPageMapper.updateProfile(userId, nickname, email, phone);
    }

    /** 입력한 현재 비밀번호가 맞는지 (비밀번호 변경 전 본인 확인) */
    public boolean checkPassword(String userId, String rawPassword) {
        if (rawPassword == null || rawPassword.isEmpty()) return false;
        String encoded = myPageMapper.selectPassword(userId);
        return encoded != null && passwordEncoder.matches(rawPassword, encoded);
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
