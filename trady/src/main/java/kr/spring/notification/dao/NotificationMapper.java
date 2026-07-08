package kr.spring.notification.dao;

import kr.spring.notification.vo.NotificationVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface NotificationMapper {
    /** 최근 알림 (최신순, 최대 30개) */
    List<NotificationVO> findMine(@Param("userNum") Long userNum);

    int insert(NotificationVO n);
}
