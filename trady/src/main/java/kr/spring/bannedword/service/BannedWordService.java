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

    // 5. 여러 입력(제목 · 본문 등)을 한 번에 검사: 처음 발견한 금칙어, 없으면 null
    public String findBannedWord(String... texts);

    // 금칙어가 있을 때 화면에 보여 줄 안내 문구
    public static String message(String word) {
        return "사용할 수 없는 단어(" + word + ")가 들어 있어요. 고쳐서 다시 시도해 주세요.";
    }
}