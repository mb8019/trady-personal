package kr.spring.member.dao;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 마이페이지 회원정보 수정 매퍼 (USERS)
 */
@Mapper
public interface MyPageMapper {

    // 마이페이지용 회원 조회
    kr.spring.member.vo.MemberVO selectMemberForMyPage(Long userNum);

    // 닉네임/이메일/전화번호 + (선택)프로필 사진 수정
    int updateProfile(@Param("userId") String userId,
                      @Param("nickname") String nickname,
                      @Param("email") String email,
                      @Param("phone") String phone,
                      @Param("photo") String photo);

    // 비밀번호 수정 (이미 인코딩된 값 전달)
    int updatePassword(@Param("userId") String userId,
                       @Param("password") String encodedPassword);

    // 프로필 사진 파일명 저장 (USER_NUM 기준 — MemberServiceImpl.updatePhoto 용)
    int updatePhoto(@Param("userNum") Long userNum,
                    @Param("filename") String filename);
}
