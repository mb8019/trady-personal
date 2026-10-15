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

    // 닉네임/이메일/전화번호 수정
    int countOtherByNickname(@Param("userId") String userId, @Param("value") String value);
    int countOtherByEmail(@Param("userId") String userId, @Param("value") String value);
    int countOtherByPhone(@Param("userId") String userId, @Param("value") String value);

    int updateProfile(@Param("userId") String userId,
                      @Param("nickname") String nickname,
                      @Param("email") String email,
                      @Param("phone") String phone);

    // 프로필 사진 저장 (USER_ID 기준 — 계정 설정용, photo=null 이면 제거)
    int updatePhotoByUserId(@Param("userId") String userId,
                            @Param("photo") String photo);

    // 현재 비밀번호(암호화 값) 조회: 비밀번호 변경 전 본인 확인용
    String selectPassword(@Param("userId") String userId);

    // 비밀번호 수정 (이미 인코딩된 값 전달)
    int updatePassword(@Param("userId") String userId,
                       @Param("password") String encodedPassword);

    // 집 주소 수정 (기본/상세)
    int updateAddress(@Param("userId") String userId,
                      @Param("address1") String address1,
                      @Param("address2") String address2);

    // 계정 설정 화면용 계정 정보 조회 (주소·알림 포함, VO 의존 없이 Map 반환)
    java.util.Map<String, Object> selectAccount(@Param("userId") String userId);

    // 알림 설정 저장 (Y/N)
    int updateNoti(@Param("userId") String userId,
                   @Param("notiChat") String notiChat,
                   @Param("notiDeal") String notiDeal,
                   @Param("notiMkt") String notiMkt);

    // 프로필 사진 파일명 저장 (USER_NUM 기준 — MemberServiceImpl.updatePhoto 용)
    int updatePhoto(@Param("userNum") Long userNum,
                    @Param("filename") String filename);
}
