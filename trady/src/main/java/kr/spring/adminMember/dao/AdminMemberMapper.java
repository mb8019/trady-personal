package kr.spring.adminMember.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import kr.spring.adminMember.vo.AdminMemberVO; 

@Mapper
public interface AdminMemberMapper {
    
    // 🎯 타겟 1: 검색 조건이 적용된 전체 회원 수 구하기 (페이지 번호 계산용)
    @Select("<script>" +
            "SELECT COUNT(*) FROM USERS " +
            "<where> " +
            // 검색어(keyword)가 있을 때만 갯수 필터링
            "  <if test='keyword != null and keyword != \"\"'> " +
            "    <choose> " +
            "      <when test='searchType == \"nickname\"'> NICKNAME LIKE '%' || #{keyword} || '%' </when> " +
            "      <when test='searchType == \"id\"'> USER_ID LIKE '%' || #{keyword} || '%' </when> " +
            "      <when test='searchType == \"email\"'> EMAIL LIKE '%' || #{keyword} || '%' </when> " +
            "    </choose> " +
            "  </if> " +
            "</where>" +
            "</script>")
    int countTotalMembers(@Param("searchType") String searchType, @Param("keyword") String keyword);

    // 🎯 타겟 2: 페이징(startRow, endRow) + 검색이 적용된 회원 목록 조회
    // 💡 학습 포인트: 오라클은 페이징을 위해 SELECT를 3번 감싸는 '인라인 뷰' 방식을 씀!
    @Select("<script>" +
            "SELECT * FROM (" +
            "  SELECT a.*, ROWNUM rnum FROM (" +
            "    SELECT USER_NUM AS userNum, " +
            "    USER_ID AS userId, " +
            "    PASSWORD AS password, " +
            "    USER_NAME AS userName, " +
            "    NICKNAME AS nickname, " +
            "    EMAIL AS email, " +
            "    PHONE AS phone, " +
            "    PHOTO AS photo, " +
            "    ADDRESS_1 AS address1, " +
            "    ADDRESS_2 AS address2, " +
            "    REGION AS region, " +
            "    ROLE AS role, " +
            "    STATUS AS status, " +
            "    POINT AS point, " +
            "    CREATED_AT AS createdAt " +
            "    FROM USERS " +
            "    <where> " +
            "      <if test='keyword != null and keyword != \"\"'> " +
            "        <choose> " +
            "          <when test='searchType == \"nickname\"'> NICKNAME LIKE '%' || #{keyword} || '%' </when> " +
            "          <when test='searchType == \"id\"'> USER_ID LIKE '%' || #{keyword} || '%' </when> " +
            "          <when test='searchType == \"email\"'> EMAIL LIKE '%' || #{keyword} || '%' </when> " +
            "        </choose> " +
            "      </if> " +
            "    </where> " +
            "    ORDER BY USER_NUM DESC " +
            "  ) a WHERE ROWNUM &lt;= #{endRow}" + // 💡 XML 문법 충돌 방지를 위해 <= 대신 &lt;= 사용
            ") WHERE rnum &gt;= #{startRow}" +    // 💡 >= 대신 &gt;= 사용
            "</script>")
    List<AdminMemberVO> findAllMembers(
            @Param("searchType") String searchType, 
            @Param("keyword") String keyword,
            @Param("startRow") int startRow, 
            @Param("endRow") int endRow);

    // 특정 회원 상태 변경 (그대로 유지)
    @Update("UPDATE USERS SET STATUS = #{status} WHERE USER_NUM = #{userNum}")
    void updateStatus(@Param("userNum") int userNum, @Param("status") int status);
}