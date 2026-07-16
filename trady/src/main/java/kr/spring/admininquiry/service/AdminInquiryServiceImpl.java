package kr.spring.admininquiry.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.admininquiry.dao.AdminInquiryMapper;
import kr.spring.admininquiry.vo.AdminInquiryVO;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class AdminInquiryServiceImpl implements AdminInquiryService {

    private final AdminInquiryMapper adminInquiryMapper;

    @Override
    public List<AdminInquiryVO> selectInquiryList(AdminInquiryVO inquiry) {
        return adminInquiryMapper.selectInquiryList(inquiry);
    }

    @Override
    public int selectRowCount(AdminInquiryVO inquiry) {
        return adminInquiryMapper.selectRowCount(inquiry);
    }

    @Override
    public AdminInquiryVO selectInquiry(Long inqNum) {
        return adminInquiryMapper.selectInquiry(inqNum);
    }

    @Override
    public void updateReply(AdminInquiryVO inquiry) {
        adminInquiryMapper.updateReply(inquiry);
    }

    @Override
    public void deleteInquiry(Long inqNum) {
        adminInquiryMapper.deleteInquiry(inqNum);
    }

}