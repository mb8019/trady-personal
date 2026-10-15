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
        return findBannedWord(content);
    }

    // 띄어쓰기 · 대소문자를 무시하고 비교 ('카 톡', 'KaKao'처럼 피해 가는 경우도 잡음)
    @Override
    public String findBannedWord(String... texts) {
        StringBuilder all = new StringBuilder();
        for (String text : texts) {
            if (text != null) all.append(text).append('\n');
        }
        String content = all.toString().replaceAll("\\s+", "").toLowerCase();
        if (content.isEmpty()) {
            return null;
        }

        List<String> bannedList = bannedWordMapper.selectAllBannedTexts();

        for (String bannedText : bannedList) {
            if (bannedText == null) continue;
            String word = bannedText.replaceAll("\\s+", "").toLowerCase();
            if (!word.isEmpty() && content.contains(word)) {
                return bannedText;
            }
        }
        return null;
    }
}