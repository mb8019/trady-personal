package kr.spring.adminMain.service;

// 💡 제일 중요: 다른 패키지에 있는 매퍼를 불러오는 import 문!
import kr.spring.adminMain.dao.AdminMainMapper;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminMainService {

	// 💡 인터페이스 이름과 변수 이름을 맞춰줌
	private final AdminMainMapper adminMainMapper;

	public int getPendingInquiryCount() {
		return adminMainMapper.countPendingInquiry();
	}

	public int getPendingReportCount() {
		return adminMainMapper.countPendingReport();
	}

	public int getTodayNewMemberCount() {
		return adminMainMapper.countTodayNewMembers();
	}

	public int getTotalMemberCount() {
		return adminMainMapper.countTotalMembers();
	}

	public int getNormalCount() {
		return adminMainMapper.countNormalMembers();
	}

	public int getSuspendedCount() {
		return adminMainMapper.countSuspendedMembers();
	}

	public int getWithdrawnCount() {
		return adminMainMapper.countWithdrawnMembers();
	}
	
	public int getTodayNewProductCount() {
	    return adminMainMapper.countTodayNewProducts();
	}
	
	public List<Map<String, Object>> getCategoryStats() {
	    return adminMainMapper.getCategoryStats();
	}
}