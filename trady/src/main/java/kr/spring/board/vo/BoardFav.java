package kr.spring.board.vo;

import kr.spring.board.vo.*;
import kr.spring.board.dao.*;
import kr.spring.board.service.*;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 게시글 좋아요 (BOARD_LIKES)
 */
@Data
public class BoardFav {

	private Long boardNum; // BOARD_NUM (PK, FK BOARDS)
	private Long userNum; // USER_NUM (PK, FK USERS)
	private Timestamp createdAt; // CREATED_AT
}