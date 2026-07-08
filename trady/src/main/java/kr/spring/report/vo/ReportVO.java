package kr.spring.report.vo;

import kr.spring.report.vo.*;
import kr.spring.report.dao.*;
import kr.spring.report.service.*;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 신고 (REPORTS)
 * TARGET_TYPE: ITEMS / BOARD / CHATROOM / REPLIES
 * STATUS: 0 대기(WAIT) / 1 처리완료(DONE)
 */
@Data
public class ReportVO {
    private Long reportNum;      // REPORT_NUM (PK)
    private String targetType;   // TARGET_TYPE
    private Long targetNum;      // TARGET_NUM
    private Long userNum;        // USER_NUM (신고자, FK USERS)
    private String reasonCode;   // REASON_CODE
    private String detail;       // DETAIL
    private int status;          // STATUS (0 WAIT / 1 DONE)
    private Timestamp createdAt; // CREATED_AT
    private String image;        // IMAGE

    // 신고 대상 표시명(상품명/닉네임 등) — DB 컬럼 없음. 저장 시 DETAIL 앞에 병합됩니다.
    private String targetName;
}
