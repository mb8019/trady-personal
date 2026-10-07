package kr.spring.member.dao;
 
import kr.spring.member.vo.MemberVO;
import org.apache.ibatis.annotations.Mapper;
   
@Mapper
public interface MemberMapper {
    MemberVO selectMemberByUserId(String userId);
    int countByUserId(String userId);
    int countByNickname(String nickname);
    int insertMember(MemberVO memberVO);
	int countByEmail(String email);
	int countByPhone(String phone);
}
