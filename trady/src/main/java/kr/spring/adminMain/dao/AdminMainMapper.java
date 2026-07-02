package kr.spring.adminMain.dao;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select; // 💡 이 import 추가 필수

@Mapper
public interface AdminMainMapper {

	// XML 없이 자바 코드 안에 쿼리를 직접 작성
	@Select("SELECT COUNT(*) FROM INQUIRIES WHERE STATUS = 0")
	int countPendingInquiry();
}