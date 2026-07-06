package kr.spring.adminMain.service;

import kr.spring.adminMain.dao.AdminMainMapper;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

// 💡 @Service: 스프링 컨테이너에게 "이 클래스는 비즈니스 로직을 담당하는 서비스 객체야"라고 알려줌 (자동 빈 등록)
// 💡 @RequiredArgsConstructor: 롬복(Lombok) 기능으로, 'final'이 붙은 필드를 모아 자동으로 생성자를 만들어줌. (가장 안전한 의존성 주입 방식)
@Service
@RequiredArgsConstructor
public class AdminMainService {

	// 💡 매퍼(DAO) 객체를 주입받아 사용함. final을 붙여서 중간에 객체가 변경되지 않도록(불변성) 꽉 잠가둠!
	private final AdminMainMapper adminMainMapper;

	// 💡 [운영 현황] 대시보드 상단에 띄워줄 '미처리 문의 개수'를 매퍼에서 가져와 컨트롤러로 전달
	public int getPendingInquiryCount() {
		return adminMainMapper.countPendingInquiry();
	}

	// 💡 [운영 현황] 대시보드 상단에 띄워줄 '미처리 신고 개수'를 매퍼에서 가져와 컨트롤러로 전달
	public int getPendingReportCount() {
		return adminMainMapper.countPendingReport();
	}

	// 💡 [회원 통계] 오늘 새롭게 가입한 신규 일반 유저 수를 매퍼에서 가져옴
	public int getTodayNewMemberCount() {
		return adminMainMapper.countTodayNewMembers();
	}

	// 💡 [회원 통계] 사이트에 가입된 전체 일반 유저(관리자 제외) 수를 가져옴 
	// (이 값은 컨트롤러에서 상태별 비율(%)을 계산할 때 분모로 쓰임!)
	public int getTotalMemberCount() {
		return adminMainMapper.countTotalMembers();
	}

	// 💡 [회원 통계] 현재 활동 중인 '정상' 상태의 일반 유저 수를 가져옴
	public int getNormalCount() {
		return adminMainMapper.countNormalMembers();
	}

	// 💡 [회원 통계] 징계를 받아 '정지' 상태인 일반 유저 수를 가져옴
	public int getSuspendedCount() {
		return adminMainMapper.countSuspendedMembers();
	}

	// 💡 [회원 통계] 사이트를 떠난 '탈퇴' 상태의 일반 유저 수를 가져옴
	public int getWithdrawnCount() {
		return adminMainMapper.countWithdrawnMembers();
	}
	
	// 💡 [상품 통계] 오늘 하루 동안 플랫폼에 새롭게 등록된 상품의 총 개수를 가져옴
	public int getTodayNewProductCount() {
	    return adminMainMapper.countTodayNewProducts();
	}
	
	// 💡 [상품 차트 통계] 카테고리별 상품 등록 현황 Top 5 데이터를 가져옴
	// List 안에 Map 형태로 카테고리명(NAME)과 등록 개수(CNT)가 담겨서 컨트롤러로 넘어가고, 
	// 최종적으로 대시보드의 막대/파이 차트를 그리는 데이터로 쓰임!
	public List<Map<String, Object>> getCategoryStats() {
	    return adminMainMapper.getCategoryStats();
	}
}