package kr.spring.config;

import java.sql.SQLException;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.UncategorizedSQLException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * 입력값이 DB 컬럼 크기보다 길 때(ORA-12899) 500 오류 화면 대신 안내 문구를 돌려줌.
 * 한글은 글자당 3바이트라 VARCHAR2(100) 컬럼에는 33자까지만 들어감.
 */
@RestControllerAdvice
public class TooLongInputHandler {

	@ExceptionHandler(UncategorizedSQLException.class)
	public ResponseEntity<Map<String, Object>> tooLong(UncategorizedSQLException e) {
		SQLException sql = e.getSQLException();
		if (sql == null || sql.getErrorCode() != 12899) {
			throw e; // 다른 DB 오류는 기존처럼 처리
		}
		return ResponseEntity.badRequest().body(Map.of("ok", false, "result", "tooLong",
				"msg", "입력한 내용이 너무 깁니다. 글자 수를 줄여 주세요."));
	}
}
