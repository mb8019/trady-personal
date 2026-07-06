package kr.spring.adminMain.dao;

import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AdminMainMapper {
    int countPendingInquiry();
    int countPendingReport();
    int countTodayNewMembers();
    int countTotalMembers();
    int countNormalMembers();
    int countSuspendedMembers();
    int countWithdrawnMembers();
    int countTodayNewProducts();
    List<Map<String, Object>> getCategoryStats();
}