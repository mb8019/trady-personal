package kr.spring.adminMain.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select; // 💡 이 import 추가 필수

@Mapper
public interface AdminMainMapper {

	// XML 없이 자바 코드 안에 쿼리를 직접 작성
	@Select("SELECT COUNT(*) FROM INQUIRIES WHERE STATUS = 0")
	int countPendingInquiry();
	
	@Select("SELECT COUNT(*) FROM REPORTS WHERE STATUS = 0")
    int countPendingReport();
	
	@Select("SELECT COUNT(*) FROM USERS WHERE TRUNC(CREATED_AT) = TRUNC(SYSDATE)")
    int countTodayNewMembers();
	
	@Select("SELECT COUNT(*) FROM USERS")
    int countTotalMembers();
	
	@Select("SELECT COUNT(*) FROM USERS WHERE STATUS = 1") // 💡 1: 정상 가정
    int countNormalMembers();
    
    @Select("SELECT COUNT(*) FROM USERS WHERE STATUS = 2") // 💡 2: 정지 가정
    int countSuspendedMembers();
    
    @Select("SELECT COUNT(*) FROM USERS WHERE STATUS = 3") // 💡 3: 탈퇴 가정
    int countWithdrawnMembers();
    
    @Select("SELECT COUNT(*) FROM ITEMS WHERE TRUNC(CREATED_AT) = TRUNC(SYSDATE)")
    int countTodayNewProducts();
    
    @Select("SELECT * FROM (" +
            "    SELECT c.NAME, COUNT(i.CATE_NUM) AS CNT " +
            "    FROM CATEGORIES c " +
            "    LEFT JOIN ITEMS i ON c.CATE_NUM = i.CATE_NUM " +
            "    GROUP BY c.NAME " +
            "    ORDER BY CNT DESC" +
            ") WHERE ROWNUM <= 5")
    List<Map<String, Object>> getCategoryStats();
}