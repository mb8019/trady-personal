package kr.spring.member.controller;

import kr.spring.member.service.MyPageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

/**
 * 마이페이지 회원정보 수정 API
 * 로그인 사용자(Principal.getName() = USER_ID) 기준으로 본인 정보만 수정.
 */
@RestController
@RequestMapping("/api/member")
@RequiredArgsConstructor
public class MyPageApiController {

    private final MyPageService myPageService;

    /** 닉네임/이메일/전화번호 + (선택)비밀번호 수정 */
    @PostMapping("/update")
    public ResponseEntity<?> update(@RequestBody Map<String, String> body, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).body(Map.of("ok", false, "msg", "로그인이 필요합니다."));
        }
        String userId = principal.getName();

        String nickname = trim(body.get("nickname"));
        String email    = trim(body.get("email"));
        String phone    = trim(body.get("phone"));
        String address1 = trim(body.get("address1"));
        String address2 = trim(body.get("address2"));
        String newPw    = body.get("newPassword");   // null 이면 비밀번호 미변경
        // 프로필 사진: 키가 있을 때만 반영 ("" 이면 제거, null(키 없음) 이면 미변경)
        String photo    = body.containsKey("photo")
                ? ((body.get("photo") == null || body.get("photo").isBlank()) ? null : body.get("photo"))
                : null;

        // 필수 항목 (DB에서 NOT NULL): 비우고 저장하면 DB 오류가 나므로 미리 안내
        if (isBlank(nickname) || isBlank(email) || isBlank(phone)) {
            return ResponseEntity.badRequest().body(Map.of("ok", false, "msg", "닉네임 · 이메일 · 휴대폰 번호를 모두 입력해 주세요."));
        }
        // 비밀번호 변경은 다른 정보를 저장하기 전에 확인 (실패하면 아무것도 바꾸지 않음)
        if (newPw != null && !newPw.isBlank()) {
            if (newPw.length() < 8) {
                return ResponseEntity.badRequest().body(Map.of("ok", false, "msg", "비밀번호는 8자 이상이어야 합니다."));
            }
            // 로그인된 화면만으로 비밀번호를 바꾸지 못하도록 현재 비밀번호 확인
            if (!myPageService.checkPassword(userId, body.get("currentPassword"))) {
                return ResponseEntity.badRequest().body(Map.of("ok", false, "msg", "현재 비밀번호가 일치하지 않습니다."));
            }
        }

        // 닉네임 · 이메일 · 휴대폰은 USERS 유니크 제약이 있어 저장 전에 확인 (500 대신 안내 문구)
        String duplicate = myPageService.findDuplicate(userId, nickname, email, phone);
        if (duplicate != null) {
            return ResponseEntity.status(409).body(Map.of("ok", false, "msg", duplicate));
        }
        try {
            myPageService.updateProfile(userId, nickname, email, phone);
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            return ResponseEntity.status(409).body(Map.of("ok", false, "msg", "이미 사용 중인 정보가 있습니다. 닉네임 · 이메일 · 휴대폰 번호를 확인해 주세요."));
        }
        if (body.containsKey("photo")) {
            myPageService.updatePhotoByUserId(userId, photo);
        }
        if (body.containsKey("address1") || body.containsKey("address2")) {
            myPageService.updateAddress(userId, address1, address2);
        }
        if (body.containsKey("notiChat") || body.containsKey("notiDeal") || body.containsKey("notiMkt")) {
            myPageService.updateNoti(userId,
                    "Y".equals(body.get("notiChat")) ? "Y" : "N",
                    "Y".equals(body.get("notiDeal")) ? "Y" : "N",
                    "Y".equals(body.get("notiMkt"))  ? "Y" : "N");
        }

        if (newPw != null && !newPw.isBlank()) {
            myPageService.updatePassword(userId, newPw);
        }
        return ResponseEntity.ok(Map.of("ok", true));
    }

    /** 계정 설정 화면 진입 시 주소 등 계정 정보 조회 */
    @GetMapping("/account")
    public ResponseEntity<?> account(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).body(Map.of("ok", false));
        }
        Map<String, Object> acc = myPageService.selectAccount(principal.getName());
        return ResponseEntity.ok(acc == null ? Map.of() : acc);
    }

    private String trim(String s) { return s == null ? null : s.trim(); }
    private boolean isBlank(String s) { return s == null || s.isBlank(); }
}
