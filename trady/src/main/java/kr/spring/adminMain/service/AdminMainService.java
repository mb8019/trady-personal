package kr.spring.adminMain.service;

import kr.spring.adminMain.dao.AdminMainMapper;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminMainService {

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