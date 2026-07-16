package kr.spring.bannedword.dao;

import java.util.List;
import java.util.Map;

import kr.spring.bannedword.vo.BannedWordVO;

public interface BannedWordMapper {
    // 1. 페이징용: 총 개수 (서비스의 selectBannedWordCount와 일치)
    public int selectBannedWordCount(Map<String, Object> map);

    // 2. 관리자용: 금칙어 목록 (서비스의 selectBannedWordList와 일치)
    public List<BannedWordVO> selectBannedWordList(Map<String, Object> map);

    // 3. 관리자용: 등록 & 삭제 (오타 banndenVO 수정 완료)
    public void insertBannedWord(BannedWordVO bannedWordVO);
    public void deleteBannedWord(int wordNum);

    // 4. 필터링용: 글 작성 시 검사하기 위해 '금칙어 텍스트'만 싹 다 가져오기
    public List<String> selectAllBannedTexts();
}