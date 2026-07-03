package kr.spring.adminMember.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import kr.spring.adminMember.vo.AdminMemberVO; 

@Mapper
public interface AdminMemberMapper {
    
    // 🎯 타겟 1: 전체 회원 수 구하기 (새로 추가됨!)
    @Select("SELECT COUNT(*) FROM USERS")
    int countTotalMembers();

    // 🎯 타겟 2: 검색 기능이 포함된 회원 목록 조회 (동적 쿼리로 업그레이드!)
    // @Select 안에서 <script> 태그를 쓰면 if문 같은 동적 SQL을 쓸 수 있어.
    @Select("<script>" +
            "SELECT USER_NUM AS userNum, " +
            "USER_ID AS userId, " +
            "PASSWORD AS password, " +
            "USER_NAME AS userName, " +
            "NICKNAME AS nickname, " +
            "EMAIL AS email, " +
            "PHONE AS phone, " +
            "PHOTO AS photo, " +
            "ADDRESS_1 AS address1, " +
            "ADDRESS_2 AS address2, " +
            "REGION AS region, " +
            "ROLE AS role, " +
            "STATUS AS status, " +
            "POINT AS point, " +
            "CREATED_AT AS createdAt " +
            "FROM USERS " +
            "<where> " +
            // 검색어(keyword)가 있을 때만 검색 조건 발동!
            "  <if test='keyword != null and keyword != \"\"'> " +
            "    <choose> " +
            "      <when test='searchType == \"nickname\"'> NICKNAME LIKE '%' || #{keyword} || '%' </when> " +
            "      <when test='searchType == \"id\"'> USER_ID LIKE '%' || #{keyword} || '%' </when> " +
            "      <when test='searchType == \"email\"'> EMAIL LIKE '%' || #{keyword} || '%' </when> " +
            "    </choose> " +
            "  </if> " +
            "</where> " +
            "ORDER BY USER_NUM DESC " +
            "</script>")
    List<AdminMemberVO> findAllMembers(@Param("searchType") String searchType, @Param("keyword") String keyword);

    // 특정 회원 상태 변경 (그대로 유지)
    @Update("UPDATE USERS SET STATUS = #{status} WHERE USER_NUM = #{userNum}")
    void updateStatus(@Param("userNum") int userNum, @Param("status") int status);
}