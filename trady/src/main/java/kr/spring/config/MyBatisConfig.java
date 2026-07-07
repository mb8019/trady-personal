package kr.spring.config;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Configuration;

/**
 * MyBatis 설정 — kr.spring 하위의 @Mapper 인터페이스(dao) 스캔.
 * 매퍼 XML 위치는 application.properties 의 mybatis.mapper-locations 참고.
 * (기존 프로젝트에 이미 @MapperScan 이 있으면 이 클래스는 생략하세요.)
 */
@Configuration
@MapperScan("kr.spring.**.dao")
public class MyBatisConfig {
}
