package kr.spring.bannedword.vo;

import lombok.Data;

@Data
public class BannedWordVO {
	private int wordNum;         // 금칙어 번호 (PK)
    private String bannedText;   // 금칙어 내용
}