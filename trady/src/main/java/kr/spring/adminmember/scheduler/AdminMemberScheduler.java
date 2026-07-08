package kr.spring.adminmember.scheduler;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import kr.spring.adminmember.service.AdminMemberService;

@Component
public class AdminMemberScheduler {
    
    // SLF4J 로거 생성 (이 클래스 전용 로거)
    private static final Logger log = LoggerFactory.getLogger(AdminMemberScheduler.class);
    
    @Autowired
    private AdminMemberService adminMemberService;

    // 매일 새벽 1시에 실행
    // cron: 초 분 시 일 월 요일
    @Scheduled(cron = "0 0 1 * * *")
    public void autoUnsuspendMembers() {
        log.info("⏰ [스케줄러 시작] 회원 자동 복구 프로세스를 시작합니다.");
        
        try {
            int updatedCount = adminMemberService.autoRestoreStatus();
            
            // {}는 뒤의 updatedCount 변수가 들어갈 자리야!
            log.info("✅ [스케줄러 완료] 총 {}명의 회원이 정상 상태로 복구되었습니다.", updatedCount);
            
        } catch (Exception e) {
            // 에러가 났을 때는 error 레벨로 찍어줘야 나중에 추적하기 쉬워!
            log.error("❌ [스케줄러 실패] 자동 복구 중 오류가 발생했습니다.", e);
        }
    }
}