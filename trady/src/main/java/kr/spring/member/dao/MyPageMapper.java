package kr.spring.member.dao;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 마이페이지 회원정보 수정 매퍼 (USERS)
 * 기존 member 매퍼와 충돌하지 않도록 별도 인터페이스로 분리했습니다.
 */
@Mapper
public interface MyPageMapper {

    // 마이페이지용 회원 조회
    kr.spring.member.vo.MemberVO selectMemberForMyPage(Long userNum);

    // 닉네임/이메일/전화번호 수정
    int updateProfile(@Param("userId") String userId,
                      @Param("nickname") String nickname,
                      @Param("email") String email,
                      @Param("phone") String phone);

    // 비밀번호 수정 (이미 인코딩된 값 전달)
    int updatePassword(@Param("userId") String userId,
                       @Param("password") String encodedPassword);

    // 프로필 사진 파일명 저장 (USER_NUM 기준)
    int updatePhoto(@Param("userNum") Long userNum,
                    @Param("filename") String filename);
}
