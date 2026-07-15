package kr.spring.bannedword.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import kr.spring.bannedword.dao.BannedWordMapper;
import kr.spring.bannedword.vo.BannedWordVO;

@Service
public class BannedWordServiceImpl implements BannedWordService {
    
    @Autowired
    private BannedWordMapper bannedWordMapper; // 이름 통일

    @Override
    public int getBannedWordCount(Map<String, Object> map) {
        return bannedWordMapper.selectBannedWordCount(map);
    }

    @Override
    public List<BannedWordVO> getBannedWordList(Map<String, Object> map) {
        return bannedWordMapper.selectBannedWordList(map);
    }

    @Override
    public void insertBannedWord(BannedWordVO bannedWordVO) {
        // ★ 여기서 대문자 BannedWordVO(클래스명)를 소문자 bannedWordVO(변수명)로 수정!
        bannedWordMapper.insertBannedWord(bannedWordVO);
    }

    @Override
    public void deleteBannedWord(int wordNum) {
        bannedWordMapper.deleteBannedWord(wordNum);
    }

    @Override
    public String checkBannedWord(String content) {
        if (content == null || content.trim().isEmpty()) {
            return null;
        }

        List<String> bannedList = bannedWordMapper.selectAllBannedTexts();

        for (String bannedText : bannedList) {
            if (content.contains(bannedText)) {
                return bannedText;
            }
        }
        return null;
    }
}