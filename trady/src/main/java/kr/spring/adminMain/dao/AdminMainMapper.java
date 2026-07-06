package kr.spring.adminMain.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface AdminMainMapper {

	// 💡 [운영 현황] 고객 센터에 접수되었으나, 관리자가 아직 답변하지 않은 '미처리 문의' 개수를 구함
	// (STATUS가 0인 상태를 대기/미처리 상태로 간주)
	@Select("SELECT COUNT(*) FROM INQUIRIES WHERE STATUS = 0")
	int countPendingInquiry();
	
	// 💡 [운영 현황] 유저들이 신고를 접수했으나, 아직 제재 및 검토가 끝나지 않은 '미처리 신고' 개수를 구함
	@Select("SELECT COUNT(*) FROM REPORTS WHERE STATUS = 0")
	int countPendingReport();
	
	// 💡 [회원 통계] 오늘 하루 동안 신규 가입한 '일반 유저(ROLE_USER)'의 수를 계산함
	// TRUNC(SYSDATE)를 이용해 시/분/초를 절사하여 정확히 오늘 날짜에 가입한 데이터만 추출
	@Select("SELECT COUNT(*) FROM USERS WHERE ROLE = 'ROLE_USER' AND TRUNC(CREATED_AT) = TRUNC(SYSDATE)")
	int countTodayNewMembers();
	
	// 💡 [회원 통계] 사이트에 가입된 전체 '일반 유저(ROLE_USER)'의 총합을 구함
	// 비율 통계를 낼 때 분모(100% 기준점)로 사용되며, 관리자(ROLE_ADMIN)는 통계 정확성을 위해 제외함
	@Select("SELECT COUNT(*) FROM USERS WHERE ROLE = 'ROLE_USER'")
	int countTotalMembers();
	
	// 💡 [회원 통계] 전체 일반 유저 중 현재 정상적으로 활동 중인 회원(상태값 1)의 수를 구함
	@Select("SELECT COUNT(*) FROM USERS WHERE ROLE = 'ROLE_USER' AND STATUS = 1")
	int countNormalMembers();
    
	// 💡 [회원 통계] 전체 일반 유저 중 관리자에 의해 이용이 정지된 회원(상태값 2)의 수를 구함
	@Select("SELECT COUNT(*) FROM USERS WHERE ROLE = 'ROLE_USER' AND STATUS = 2")
	int countSuspendedMembers();
    
	// 💡 [회원 통계] 전체 일반 유저 중 자진 탈퇴하거나 강제 탈퇴 처리된 회원(상태값 9)의 수를 구함
	@Select("SELECT COUNT(*) FROM USERS WHERE ROLE = 'ROLE_USER' AND STATUS = 9") 
	int countWithdrawnMembers();
    
	// 💡 [상품 통계] 오늘 하루 동안 사이트에 새롭게 등록된 상품(ITEMS)의 총 개수를 계산함
	@Select("SELECT COUNT(*) FROM ITEMS WHERE TRUNC(CREATED_AT) = TRUNC(SYSDATE)")
	int countTodayNewProducts();
    
	// 💡 [상품 통계/차트용] 상품이 가장 많이 등록된 상위 5개 카테고리의 이름과 상품 개수를 가져옴
	// 1. 카테고리(CATEGORIES)와 상품(ITEMS) 테이블을 LEFT JOIN으로 묶음
	// 2. 카테고리명(NAME)을 기준으로 그룹화(GROUP BY)하여 등록된 상품 개수(CNT)를 셈
	// 3. 상품이 많은 순서대로 내림차순(ORDER BY CNT DESC) 정렬함
	// 4. 오라클 인라인 뷰를 사용하여 상위 5개의 행(ROWNUM <= 5)만 깔끔하게 잘라서 가져옴
	@Select("SELECT * FROM (" +
	        "    SELECT c.NAME, COUNT(i.CATE_NUM) AS CNT " +
	        "    FROM CATEGORIES c " +
	        "    LEFT JOIN ITEMS i ON c.CATE_NUM = i.CATE_NUM " +
	        "    GROUP BY c.NAME " +
	        "    ORDER BY CNT DESC" +
	        ") WHERE ROWNUM <= 5")
	List<Map<String, Object>> getCategoryStats();
}