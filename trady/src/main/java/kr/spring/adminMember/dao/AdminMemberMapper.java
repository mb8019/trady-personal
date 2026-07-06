package kr.spring.adminMember.dao;

import java.util.List;

import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

import kr.spring.adminMember.vo.AdminMemberVO; 

@Mapper
public interface AdminMemberMapper {
    
    // =========================================================
    // 1. 회원 목록 조회 (상태별 필터링 + 검색 + 페이징)
    // =========================================================
    
    // 🎯 [요구사항 2-2-1] 상태별 필터링이 추가된 전체 회원 수 구하기
    @Select("<script>" +
            "SELECT COUNT(*) FROM USERS " +
            "<where> " +
            "  " +
            "  <if test='status != null and status != 0'> " +
            "    STATUS = #{status} " +
            "  </if> " +
            "  " +
            "  <if test='keyword != null and keyword != \"\"'> " +
            "    <choose> " +
            "      <when test='searchType == \"nickname\"'> AND NICKNAME LIKE '%' || #{keyword} || '%' </when> " +
            "      <when test='searchType == \"id\"'> AND USER_ID LIKE '%' || #{keyword} || '%' </when> " +
            "      <when test='searchType == \"email\"'> AND EMAIL LIKE '%' || #{keyword} || '%' </when> " +
            "    </choose> " +
            "  </if> " +
            "</where>" +
            "</script>")
    int countTotalMembers(@Param("status") Integer status, 
                          @Param("searchType") String searchType, 
                          @Param("keyword") String keyword);

    // 🎯 [요구사항 2-2-1] 상태별 필터링이 추가된 회원 목록 조회 (인라인 뷰 페이징)
    @Select("<script>" +
            "SELECT * FROM (" +
            "  SELECT a.*, ROWNUM rnum FROM (" +
            "    SELECT USER_NUM AS userNum, USER_ID AS userId, USER_NAME AS userName, " +
            "           NICKNAME AS nickname, EMAIL AS email, PHONE AS phone, STATUS AS status, " +
            "           POINT AS point, CREATED_AT AS createdAt " +
            "    FROM USERS " +
            "    <where> " +
            "      <if test='status != null and status != 0'> STATUS = #{status} </if> " +
            "      <if test='keyword != null and keyword != \"\"'> " +
            "        <choose> " +
            "          <when test='searchType == \"nickname\"'> AND NICKNAME LIKE '%' || #{keyword} || '%' </when> " +
            "          <when test='searchType == \"id\"'> AND USER_ID LIKE '%' || #{keyword} || '%' </when> " +
            "          <when test='searchType == \"email\"'> AND EMAIL LIKE '%' || #{keyword} || '%' </when> " +
            "        </choose> " +
            "      </if> " +
            "    </where> " +
            "    ORDER BY USER_NUM DESC " +
            "  ) a WHERE ROWNUM &lt;= #{endRow}" + 
            ") WHERE rnum &gt;= #{startRow}" +    
            "</script>")
    List<AdminMemberVO> findAllMembers(
            @Param("status") Integer status,
            @Param("searchType") String searchType, 
            @Param("keyword") String keyword,
            @Param("startRow") int startRow, 
            @Param("endRow") int endRow);


    // =========================================================
    // 2. 회원 상세 조회 (프로필 + 통계 요약)
    // =========================================================

    // 🎯 [요구사항 2-2-2] 특정 회원의 상세 프로필 + 거래내역 요약 + 신고 당한 이력
    // 💡 서브쿼리(스칼라 쿼리)를 사용해서 다른 테이블의 COUNT 값을 VO의 커스텀 필드에 한 방에 꽂아 넣음!
    @Select("SELECT u.USER_NUM AS userNum, u.USER_ID AS userId, u.USER_NAME AS userName, " +
            "u.NICKNAME AS nickname, u.EMAIL AS email, u.PHONE AS phone, u.PHOTO AS photo, " +
            "u.ADDRESS_1 AS address1, u.ADDRESS_2 AS address2, u.REGION AS region, " +
            "u.ROLE AS role, u.STATUS AS status, u.POINT AS point, u.CREATED_AT AS createdAt, " +
            
            // 💡 아래 3줄이 핵심: VO에 만들어둔 통계 필드에 값을 채우는 서브쿼리
            "(SELECT COUNT(*) FROM REPORTS r WHERE r.REPORTED_USER = u.USER_NUM) AS reportCount, " +
            "(SELECT COUNT(*) FROM ORDERS o WHERE o.BUYER_NUM = u.USER_NUM) AS buyCount, " + // 가정: 주문 테이블
            "(SELECT COUNT(*) FROM ITEMS i WHERE i.SELLER_NUM = u.USER_NUM) AS sellCount " + // 가정: 상품(판매) 테이블
            
            "FROM USERS u WHERE u.USER_NUM = #{userNum}")
    AdminMemberVO getMemberDetail(@Param("userNum") int userNum);


    // =========================================================
    // 3. 회원 제재 및 탈퇴 처리 (상태 변경 + 이력 저장)
    // =========================================================

    // 🎯 [공통] 회원 상태 변경 (정지=2, 강제탈퇴=9, 복구=1)
    @Update("UPDATE USERS SET STATUS = #{status} WHERE USER_NUM = #{userNum}")
    void updateStatus(@Param("userNum") int userNum, @Param("status") int status);

    // 🎯 [요구사항 2-2-3] 부적절 회원 정지 처리 시 사유 및 기간 저장
    // 💡 VO를 통째로 파라미터로 받아서 폼에서 넘어온 suspendReason, suspendDays를 사용
    @Insert("INSERT INTO SUSPENSIONS (SUSPEND_NUM, USER_NUM, REASON, SUSPEND_DAYS, CREATED_AT) " +
            "VALUES (SUSPENSIONS_SEQ.NEXTVAL, #{userNum}, #{suspendReason}, #{suspendDays}, SYSDATE)")
    void insertSuspendHistory(AdminMemberVO vo);

    // 🎯 [요구사항 2-2-4] 불량 회원 강제 탈퇴 시 사유 저장
    @Insert("INSERT INTO WITHDRAWALS (WITHDRAW_NUM, USER_NUM, REASON, CREATED_AT) " +
            "VALUES (WITHDRAWALS_SEQ.NEXTVAL, #{userNum}, #{withdrawReason}, SYSDATE)")
    void insertWithdrawHistory(AdminMemberVO vo);
    
}