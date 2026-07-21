package kr.spring.customer.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import kr.spring.customer.dao.CustomerMapper;
import kr.spring.customer.vo.FaqVO;
import kr.spring.customer.vo.InquiryVO;
import kr.spring.customer.vo.NoticeVO;
import kr.spring.faq.dao.FaqMapper;
import kr.spring.faq.vo.AdminFaqVO;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class CustomerServiceImpl implements CustomerService {
	
    private final CustomerMapper customerMapper;
    
 

    /* ===== FAQ ===== */

   
    @Override
    public List<AdminFaqVO> selectFaqList() {
        return customerMapper.selectFaqList();
    }

    /* ===== 1:1 문의 ===== */

    @Override
    public List<InquiryVO> findInquiries(Long userNum) {
        return customerMapper.findInquiries(userNum);
    }

    @Override
    public InquiryVO findInquiry(Long inqNum) {
        return customerMapper.findInquiry(inqNum);
    }

    @Override
    public int insertInquiry(InquiryVO inquiry) {
        return customerMapper.insertInquiry(inquiry);
    }

    @Override
    public int deleteInquiry(Long inqNum) {
        return customerMapper.deleteInquiry(inqNum);
    }

	@Override
	public List<NoticeVO> findNotices() {
		
		return customerMapper.findNotices();
	}

	@Override
	public NoticeVO findNotice(Long noticeNum) {
		 return customerMapper.findNotice(noticeNum);
	}

	@Override
	public int increaseNoticeHit(Long noticeNum) {
		 return customerMapper.increaseNoticeHit(noticeNum);
	}
	}
