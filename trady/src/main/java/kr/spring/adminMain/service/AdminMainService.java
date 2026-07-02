package kr.spring.adminMain.service;

// 💡 제일 중요: 다른 패키지에 있는 매퍼를 불러오는 import 문!
import kr.spring.adminMain.dao.AdminMainMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminMainService {

	// 💡 인터페이스 이름과 변수 이름을 맞춰줌
	private final AdminMainMapper adminMainMapper;

	public int getPendingInquiryCount() {
		return adminMainMapper.countPendingInquiry();
	}
}