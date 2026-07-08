package kr.spring.report.dao;

import kr.spring.report.vo.*;
import kr.spring.report.dao.*;
import kr.spring.report.service.*;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface ReportMapper {
    List<ReportVO> findAll();
    ReportVO findByNum(Long reportNum);
    int insert(ReportVO report);
    int updateStatus(@Param("reportNum") Long reportNum, @Param("status") int status);

    // 등록 보조
    Long findUserNumById(@Param("userId") String userId);
}
