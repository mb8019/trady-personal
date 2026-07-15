package kr.spring.faq.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import kr.spring.faq.service.FaqService;
import kr.spring.faq.vo.AdminFaqVO;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin/customer/faq")
public class RestFaqController {

    private final FaqService faqService;

    /*
     * FAQ 등록
     *
     * POST /admin/customer/faq/write
     */
    @PostMapping("/write")
    public Map<String, String> writeFaq(
            AdminFaqVO faqVO) {

        Map<String, String> map = new HashMap<>();

        if (faqVO.getQuestion() == null ||
                faqVO.getQuestion().trim().isEmpty()) {

            map.put("result", "questionEmpty");
            return map;
        }

        if (faqVO.getAnswer() == null ||
                faqVO.getAnswer().trim().isEmpty()) {

            map.put("result", "answerEmpty");
            return map;
        }

        faqVO.setQuestion(faqVO.getQuestion().trim());
        faqVO.setAnswer(faqVO.getAnswer().trim());

        faqService.insertFaq(faqVO);

        map.put("result", "success");

        return map;
    }


    /*
     * FAQ 수정
     *
     * POST /admin/customer/faq/update
     */
    @PostMapping("/update")  
    public Map<String, String> updateFaq(
            AdminFaqVO faqVO) {

        Map<String, String> map = new HashMap<>();

        if (faqVO.getFaqId() == null) {
            map.put("result", "faqIdEmpty");
            return map;
        }

        AdminFaqVO dbFaq =
                faqService.selectFaq(faqVO.getFaqId());

        if (dbFaq == null) {
            map.put("result", "notFound");
            return map;
        }

        if (faqVO.getQuestion() == null ||
                faqVO.getQuestion().trim().isEmpty()) {

            map.put("result", "questionEmpty");
            return map;
        }

        if (faqVO.getAnswer() == null ||
                faqVO.getAnswer().trim().isEmpty()) {

            map.put("result", "answerEmpty");
            return map;
        }

        faqVO.setQuestion(faqVO.getQuestion().trim());
        faqVO.setAnswer(faqVO.getAnswer().trim());

        faqService.updateFaq(faqVO);

        map.put("result", "success");

        return map;
    }


    /*
     * FAQ 삭제
     *
     * POST /admin/customer/faq/delete
     */
    @PostMapping("/delete")
    public Map<String, String> deleteFaq(
            @RequestParam("faqId") Long faqId) {

        Map<String, String> map = new HashMap<>();

        AdminFaqVO faq =
                faqService.selectFaq(faqId);

        if (faq == null) {
            map.put("result", "notFound");
            return map;
        }

        faqService.deleteFaq(faqId);

        map.put("result", "success");

        return map;
    }
}