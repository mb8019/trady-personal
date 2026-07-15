 package kr.spring.bannedword.service;

import java.util.List;
import java.util.Map;

import kr.spring.bannedword.vo.BannedWordVO;

public interface BannedWordService {
    // 구현체(ServiceImpl)의 메서드 명과 100% 일치시킴
    
    // 1. 페이징용: 총 개수
    public int getBannedWordCount(Map<String, Object> map);
    
    // 2. 목록 조회
    public List<BannedWordVO> getBannedWordList(Map<String, Object> map);
    
    // 3. 등록 및 삭제
    public void insertBannedWord(BannedWordVO bannedWordVO);
    public void deleteBannedWord(int wordNum);
    
    // 4. 금칙어 검사기
    public String checkBannedWord(String content);
}