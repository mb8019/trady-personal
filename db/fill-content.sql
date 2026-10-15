-- 배포 서버 DB: 백업 파일에 본문이 없어 안내 문구로 채워 둔 글에 예시 본문을 넣고, 사진이 없거나 깨진 곳에 예시 사진을 넣고, 테스트하며 남은 의미 없는 제목 · 댓글을 바꾸고, 도서 카테고리의 '고은' 태그를 정리
-- 안내 문구 · 빈 사진 · 깨진 사진이 그대로 남은 행만 바꾸므로 여러 번 실행해도 안전 (이미 고쳐 쓴 글은 그대로 둠)
-- 실행: Actions 탭 > Fill Sample Content
SET DEFINE OFF
SET FEEDBACK OFF
WHENEVER SQLERROR EXIT FAILURE ROLLBACK

-- 커뮤니티 글
UPDATE BOARDS SET CONTENT = TO_CLOB('오늘 기분 좋은 일이 있어서 그냥 남겨봐요 ㅎㅎ'||CHR(10)||'다들 좋은 하루 보내세요!') WHERE BOARD_NUM = 2 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('처음으로 글 남겨봅니다. 앞으로 자주 들를게요!') WHERE BOARD_NUM = 4 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('처음 써보는 글이라 잘 올라가는지 확인해 봤어요.') WHERE BOARD_NUM = 5 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('정보 게시판에 글을 올려 봅니다. 유용한 정보 있으면 함께 나눠요.') WHERE BOARD_NUM = 6 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('중고 거래할 때는 사람 많은 곳에서 직거래하고, 물건 상태를 직접 확인한 뒤 결제하세요.'||CHR(10)||'작은 습관 하나가 사기를 막아 줍니다.') WHERE BOARD_NUM = 7 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('생각보다 상태가 훨씬 좋아서 만족스러워요. 판매자분이 사진이랑 똑같이 깔끔하게 포장해서 주셨고, 시간 약속도 잘 지켜주셨어요.'||CHR(10)||'다음에도 Trady에서 거래하려고요!') WHERE BOARD_NUM = 8 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('다들 오늘 하루 어떻게 보내고 계신가요? 저는 이제 막 퇴근했어요.') WHERE BOARD_NUM = 9 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('오늘 저녁 8시쯤 여의도 한강공원에서 5km 정도 가볍게 뛰려고 하는데 같이 뛰실 분 계신가요?'||CHR(10)||'페이스는 6분대로 천천히 갈 예정이라 초보분들도 환영해요!') WHERE BOARD_NUM = 10 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('점심 메뉴 고르는 게 제일 어렵네요 😂'||CHR(10)||'김치찌개랑 돈가스 중에 고민 중인데, 여러분이라면 뭐 드시겠어요?') WHERE BOARD_NUM = 11 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('하늘이 맑고 바람도 선선해서 산책하기 딱 좋은 날씨예요.'||CHR(10)||'다들 잠깐이라도 밖에 나가서 바람 쐬세요!') WHERE BOARD_NUM = 12 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('자취방 냉장고는 용량보다 크기와 소음을 먼저 보세요.'||CHR(10)||'1. 설치할 자리의 폭 · 깊이를 재고, 문 여는 방향까지 확인하기'||CHR(10)||'2. 원룸이면 소음(dB)이 낮은 제품 고르기'||CHR(10)||'3. 중고로 살 때는 냉동실 성에, 고무 패킹 상태, 제조 연도 꼭 확인하기') WHERE BOARD_NUM = 13 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('택배 박스는 송장 스티커와 테이프를 모두 떼고 납작하게 접어서 내놓아야 재활용이 잘 돼요.'||CHR(10)||'송장에는 개인정보가 있으니 꼭 찢거나 지워서 버리세요. 깨끗한 박스 몇 개는 중고거래 포장용으로 남겨 두면 편해요.') WHERE BOARD_NUM = 14 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('1. 판매자의 거래 후기와 평점 확인하기'||CHR(10)||'2. 실물 사진을 여러 장 요청하고, 직거래 때 동작 여부 직접 확인하기'||CHR(10)||'3. 시세보다 지나치게 싼 물건은 한 번 더 의심하기'||CHR(10)||'4. 선입금을 요구하거나 외부 메신저로 유도하면 거래 중단하기') WHERE BOARD_NUM = 15 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('27인치 모니터를 중고로 구매했어요. 직접 켜서 불량 화소가 없는지 확인하고 받았는데 상태가 정말 깨끗합니다.'||CHR(10)||'새 제품 가격의 절반 정도에 샀어요!') WHERE BOARD_NUM = 16 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('노트북 파우치 거래했는데 거의 새것이었어요. 판매자분이 사이즈까지 재서 알려주셔서 고민 없이 구매했습니다. 감사합니다!') WHERE BOARD_NUM = 17 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('급하게 서류 몇 장을 출력해야 하는데 홍대입구역 근처에 프린트 가능한 곳 아시는 분 계신가요?'||CHR(10)||'늦게까지 여는 곳이면 더 좋아요.') WHERE BOARD_NUM = 18 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('요즘 러닝을 시작했는데 혼자 하니까 꾸준히 하기가 어렵네요.'||CHR(10)||'서울에서 주말 아침에 같이 뛰는 모임 있으면 알려주세요!') WHERE BOARD_NUM = 19 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('저녁 먹고 30분에서 1시간 정도 걸을 수 있는 산책 코스 찾고 있어요.'||CHR(10)||'조용하고 가로등이 잘 되어 있는 곳이면 좋겠습니다. 추천 부탁드려요!') WHERE BOARD_NUM = 20 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('이사 가면서 쓰던 책상 무료로 나눔합니다. 가로 120cm이고 모서리에 작은 생활 흠집 말고는 사용에 문제없어요.'||CHR(10)||'직접 가지러 오실 수 있는 분께 드릴게요. 채팅 주세요!') WHERE BOARD_NUM = 21 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('이사하고 나니 옷걸이가 많이 남았어요. 플라스틱 옷걸이 30개 정도 있고, 필요하신 분 편하게 가져가세요.') WHERE BOARD_NUM = 22 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('임시로 작성한 글입니다.') WHERE BOARD_NUM = 26 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('오랜만에 들어와 봤어요. 요즘 동네에 어떤 일 있었나요?') WHERE BOARD_NUM = 27 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('요즘 풋볼매니저 다시 시작했는데 4-2-3-1 전술 쓰시는 분 계신가요?'||CHR(10)||'수비가 자꾸 뚫려서 고민이에요. 다들 어떤 전술 쓰시는지 궁금합니다.') WHERE BOARD_NUM = 28 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('여러 전술을 써 봤는데 4-3-3에서 풀백 공격 가담을 줄이고 수비형 미드필더를 한 명 두니까 실점이 확 줄었어요.'||CHR(10)||'템포는 조금 높게, 압박 강도는 중간 정도가 제일 안정적이었습니다. 참고해 보세요!') WHERE BOARD_NUM = 29 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('오늘 좋은 가격에 물건을 팔아서 기분이 너무 좋네요 ㅎㅎ 다들 즐거운 거래 하세요!') WHERE BOARD_NUM = 30 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('안녕하세요! 오늘 처음 가입했어요. 잘 부탁드립니다.') WHERE BOARD_NUM = 31 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('강남구 오늘 하늘이 정말 맑네요. 점심 먹고 선릉 쪽을 잠깐 걸었는데 바람도 시원했어요.'||CHR(10)||'다들 좋은 하루 보내세요!') WHERE BOARD_NUM = 10001 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('강남역이나 역삼역 근처에서 노트북 들고 오래 앉아 있을 수 있는 조용한 카페 찾고 있어요.'||CHR(10)||'콘센트 있는 곳이면 더 좋습니다. 아시는 곳 있으면 공유 부탁드려요!') WHERE BOARD_NUM = 10002 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('주말에 강남구에 볼일이 있어서 차를 가져가려고 하는데 주차비가 너무 비싸서 고민이에요.'||CHR(10)||'공영주차장이나 비교적 저렴한 곳 아시면 알려주세요.') WHERE BOARD_NUM = 10003 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('강남역 근처 칼국수집 다녀왔어요. 국물이 진하고 면이 쫄깃해서 웨이팅할 만했습니다.'||CHR(10)||'점심시간에는 줄이 기니까 조금 일찍 가시는 걸 추천해요.') WHERE BOARD_NUM = 10004 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('양재천 산책로 추천드려요. 길이 평평하고 나무가 많아서 저녁에 걷기 좋고, 중간중간 쉴 수 있는 벤치도 많아요.') WHERE BOARD_NUM = 10005 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('퇴근하고 저녁 메뉴 고민 중이에요. 망원시장에서 간단히 사 먹을까 하는데 마포구 분들은 오늘 뭐 드시나요?') WHERE BOARD_NUM = 10006 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('홍대 근처에 새로 생긴 카페 다녀왔어요. 인테리어가 깔끔하고 디저트가 맛있었습니다.'||CHR(10)||'주말 오후에는 자리가 금방 차니 참고하세요.') WHERE BOARD_NUM = 10007 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('마포구로 이사 왔는데 저렴하게 다닐 수 있는 헬스장이나 구민체육센터 있을까요? 퇴근 후에 다닐 수 있는 곳이면 좋겠어요.') WHERE BOARD_NUM = 10008 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('대형 폐기물은 구청 홈페이지에서 온라인으로 신고하면 스티커 없이 바로 배출할 수 있어요.'||CHR(10)||'다른 생활 정보도 댓글로 함께 공유해 주세요!') WHERE BOARD_NUM = 10009 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('석촌호수 한 바퀴 산책하고 근처 카페 들르는 코스 추천해요.'||CHR(10)||'봄에는 벚꽃, 가을에는 단풍이 예쁘고 주말 저녁 야경도 좋아요.') WHERE BOARD_NUM = 10010 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('해운대 바다가 오늘 유난히 파랗네요. 바닷바람이 시원해서 해변 산책하기 딱 좋은 날입니다.') WHERE BOARD_NUM = 10011 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('해운대해수욕장은 2호선 해운대역에서 걸어서 5분 정도면 갑니다.'||CHR(10)||'주말에는 해변 근처 주차가 어려우니 대중교통 이용을 추천드려요.') WHERE BOARD_NUM = 10012 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('부산 여행 중에 돼지국밥집에 다녀왔어요. 국물이 깔끔하고 고기가 넉넉해서 든든했습니다.'||CHR(10)||'부추를 듬뿍 넣어 먹는 게 제일 맛있었어요.') WHERE BOARD_NUM = 10013 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('해운대 근처에서 자전거 빌려서 타기 좋은 코스 있을까요? 바다를 보면서 달릴 수 있는 길이면 좋겠어요.') WHERE BOARD_NUM = 10014 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('수원 화성 성곽길 걷는 걸 추천해요. 화서문에서 장안문까지 걸으면 경치가 정말 좋고, 근처 행리단길에 카페도 많아요.') WHERE BOARD_NUM = 10015 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('얼마 전에 수원으로 이사 왔어요. 동네 소식도 듣고 안 쓰는 물건도 나누고 싶어서 가입했습니다. 잘 부탁드려요!') WHERE BOARD_NUM = 10016 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('수원역 근처에서 혼자 편하게 밥 먹을 수 있는 곳 추천 부탁드려요. 1인석이 있는 곳이면 더 좋아요.') WHERE BOARD_NUM = 10017 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('성남시는 지역화폐를 쓰면 할인 혜택이 있어서 장 볼 때 꽤 아낄 수 있어요.'||CHR(10)||'탄천 산책로도 잘 되어 있어서 가까운 거리는 걷거나 자전거로 다니기 좋습니다.') WHERE BOARD_NUM = 10018 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('판교 근처 카페 다녀왔어요. 원두를 직접 볶는 곳이라 커피 향이 진하고, 창가 자리가 넓어서 작업하기 편했습니다.') WHERE BOARD_NUM = 10019 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('송도 센트럴파크 한 바퀴 추천드려요. 호수를 따라 걷다 보면 1시간 정도 걸리고, 저녁에는 조명이 켜져서 분위기가 정말 좋아요.') WHERE BOARD_NUM = 10020 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('남동구에 산 지 1년 정도 됐어요. 이웃분들이랑 필요한 물건도 나누고 동네 소식도 주고받고 싶네요. 반갑습니다!') WHERE BOARD_NUM = 10021 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('주말에 다섯 살 아이랑 갈 만한 곳 찾고 있어요. 실내 놀이 공간이나 체험할 수 있는 곳 아시면 추천 부탁드립니다.') WHERE BOARD_NUM = 10022 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('대전 둔산동 칼국수집 다녀왔어요. 두부두루치기도 함께 시켰는데 매콤하고 맛있었습니다.'||CHR(10)||'가격도 부담 없어서 또 가려고요.') WHERE BOARD_NUM = 10023 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('대전은 공공자전거 타슈가 잘 되어 있어서 가까운 거리는 자전거로 다니기 편해요.'||CHR(10)||'갑천 자전거길도 잘 정비되어 있어서 주말에 타기 좋습니다.') WHERE BOARD_NUM = 10024 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('오늘 둔산동 쪽에 사람이 많네요. 날씨도 좋고 거리 분위기가 활기차서 덩달아 기분이 좋아요.') WHERE BOARD_NUM = 10025 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('광주 북구에 일이 있어서 왔는데 현지분들이 자주 가는 맛집 추천 부탁드려요. 한식이면 더 좋겠습니다!') WHERE BOARD_NUM = 10026 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('광주 북구 운암저수지 주변 산책로 추천해요. 길이 잘 정비되어 있고 저녁 노을이 예뻐요.') WHERE BOARD_NUM = 10027 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('수성구로 이사 온 지 얼마 안 됐어요. 동네 정보도 얻고 이웃분들이랑 거래도 하고 싶어서 글 남겨요!') WHERE BOARD_NUM = 10028 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('수성못 주변은 저녁에 산책하는 분들이 많아서 밝고 안전해요.'||CHR(10)||'근처 공영주차장은 주말에 금방 차니까 일찍 가시는 걸 추천드립니다.') WHERE BOARD_NUM = 10029 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('수성못 근처 카페 다녀왔어요. 창밖으로 호수가 보여서 뷰가 정말 좋았고, 시그니처 라떼가 달지 않고 고소했습니다.') WHERE BOARD_NUM = 10030 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('3박 4일로 제주도 여행 왔어요. 날씨가 좋아서 다행이에요.'||CHR(10)||'요즘 가볼 만한 곳 있으면 추천해 주세요!') WHERE BOARD_NUM = 10031 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('제주시 쪽에서 현지분들이 자주 가는 고기국수나 흑돼지 맛집 있을까요? 관광지보다 동네 맛집이면 좋겠어요.') WHERE BOARD_NUM = 10032 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('애월 해안도로에 있는 카페 다녀왔어요. 바다가 바로 앞에 보여서 사진 찍기 정말 좋았고, 한라봉 에이드가 상큼했습니다.') WHERE BOARD_NUM = 10033 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('울산대공원은 입장료 없이 이용할 수 있고 산책로가 넓어서 주말에 가족 단위로 가기 좋아요.'||CHR(10)||'장미축제 기간에는 사람이 많으니 참고하세요.') WHERE BOARD_NUM = 10034 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('대왕암공원 쪽 해안 도로 추천해요. 바다 보면서 달리기 좋고, 공원에 차를 세우고 출렁다리까지 걸어보는 것도 좋아요.') WHERE BOARD_NUM = 10035 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('강릉 안목해변 카페거리에 왔어요. 바다 보면서 커피 한잔하니까 여유롭고 좋네요.') WHERE BOARD_NUM = 10036 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('강릉 여행 중인데 꼭 먹어봐야 할 음식 추천해 주세요! 초당순두부는 먹어봤고 다른 것도 궁금해요.') WHERE BOARD_NUM = 10037 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('전주 한옥마을 다녀왔어요. 한복 입고 골목을 걸으니 사진이 예쁘게 나왔고 길거리 음식도 다양했습니다.'||CHR(10)||'평일 오전에 가면 덜 붐벼요.') WHERE BOARD_NUM = 10038 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('전주 한옥마을은 주말에 주차가 정말 어려워요. 전주역에서 버스로 이동하는 걸 추천드리고,'||CHR(10)||'비빔밥 맛집은 점심 전에 가야 웨이팅이 짧아요.') WHERE BOARD_NUM = 10039 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('동궁과 월지 야경 꼭 보세요. 해 질 무렵 가서 첨성대까지 걸어가면 산책 코스로 딱 좋아요.'||CHR(10)||'황리단길 구경도 추천합니다.') WHERE BOARD_NUM = 10040 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('경주에 살고 있어요. 동네에서 필요한 물건도 나누고 정보도 주고받으면 좋겠네요. 반갑습니다!') WHERE BOARD_NUM = 10041 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('창원에서 자전거 타기 좋은 코스 추천해 주세요. 공공자전거 누비자 빌려서 타려고 합니다.') WHERE BOARD_NUM = 10042 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('창원 상남동 국밥집 다녀왔어요. 국물이 진하고 김치가 맛있어서 또 가고 싶은 곳이에요.') WHERE BOARD_NUM = 10043 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('세종시는 BRT 버스가 잘 되어 있어서 차 없이도 이동이 편해요.'||CHR(10)||'전입신고는 정부24에서 온라인으로 하면 되고, 대형 폐기물도 온라인 신고가 편합니다.') WHERE BOARD_NUM = 10044 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('세종호수공원 한 바퀴 추천해요. 길이 넓고 평평해서 걷기 좋고, 밤에는 조명이 켜져서 분위기가 좋아요.') WHERE BOARD_NUM = 10045 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('목포 여행 왔어요. 유달산에서 보는 바다 풍경이 정말 멋지네요. 해상케이블카도 꼭 타 보세요!') WHERE BOARD_NUM = 10046 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('목포에서 현지분들이 자주 가는 맛집 추천 부탁드려요. 민어회나 낙지 요리 잘하는 곳이면 좋겠어요.') WHERE BOARD_NUM = 10047 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('청주 성안길 근처 카페 다녀왔어요. 아늑한 분위기에 디저트가 맛있었고, 직원분들도 친절했습니다.') WHERE BOARD_NUM = 10048 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('청주 무심천 벚꽃길은 봄에 꼭 걸어보세요. 자전거 도로도 함께 있어서 산책과 라이딩 둘 다 좋아요.') WHERE BOARD_NUM = 10049 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('양양 서피비치랑 하조대 추천해요. 서핑 강습도 받을 수 있고, 근처 카페에서 바다 보면서 쉬기 좋아요.') WHERE BOARD_NUM = 10050 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('한 주 동안 고생 많으셨어요. 강남구 이웃분들 모두 주말 푹 쉬세요!') WHERE BOARD_NUM = 10051 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('잠실 송리단길 파스타집에서 저녁 먹었어요. 크림 파스타가 꾸덕하고 맛있었고, 분위기도 좋아서 데이트 장소로 추천합니다.') WHERE BOARD_NUM = 10052 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('주말에 가족이랑 1박으로 캠핑 가려고 하는데 수원 근처에 시설 깔끔한 캠핑장 있을까요?') WHERE BOARD_NUM = 10053 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('송도 G타워 전망대 추천해요. 무료로 올라갈 수 있고, 센트럴파크와 바다 쪽 야경이 한눈에 보여요.') WHERE BOARD_NUM = 10054 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('대전 서구 골목에 오래된 빵집이 있는데 동네 분들이 아침마다 줄 서서 사 가더라고요. 소보로빵이 정말 맛있었어요.') WHERE BOARD_NUM = 10055 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('광주 북구로 이사 오시면 전입신고는 정부24에서 온라인으로 할 수 있어요.'||CHR(10)||'대형 폐기물 수거도 구청 홈페이지에서 신청하면 편합니다.') WHERE BOARD_NUM = 10056 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('수성구 들안길 쪽 한정식집 다녀왔어요. 반찬 하나하나 정성스럽고 양도 넉넉해서 부모님 모시고 가기 좋았습니다.') WHERE BOARD_NUM = 10057 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('동문시장 → 용두암 → 이호테우해변 코스를 추천해요.'||CHR(10)||'하루에 여유 있게 돌 수 있고, 해 질 무렵 이호테우해변 노을이 정말 예뻐요.') WHERE BOARD_NUM = 10058 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('화순에서 지낸 지 몇 달 됐는데 공기가 맑고 조용해서 좋아요. 주말에는 화순적벽이나 운주사에 가 보시는 걸 추천합니다.') WHERE BOARD_NUM = 10059 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE BOARDS SET CONTENT = TO_CLOB('다음 주에 서귀포 쪽으로 여행 가는데 꼭 가봐야 할 곳 추천 부탁드려요. 걷기 좋은 올레길 코스도 궁금해요.') WHERE BOARD_NUM = 10060 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;

-- 상품 설명
UPDATE ITEMS SET CONTENT = TO_CLOB('문서 작업이나 인터넷 강의 보기에 충분한 노트북입니다. 사용감은 조금 있지만 동작에 문제없어요.'||CHR(10)||'충전기 포함이고, 직거래 때 직접 켜서 확인해 보세요.') WHERE ITEM_NUM = 1 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('무선 마우스 판매합니다. 몇 달 사용했고 클릭감과 휠 모두 정상이에요. 수신기와 상자 함께 드립니다.') WHERE ITEM_NUM = 2 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('기계식 키보드(갈축) 판매합니다. 키캡 한 번 세척했고 모든 키 정상 작동합니다. 케이블 포함입니다.') WHERE ITEM_NUM = 3 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('두세 번 입은 반팔 티셔츠예요. L 사이즈이고 목 늘어남이나 얼룩 없습니다. 세탁 후 보관했어요.') WHERE ITEM_NUM = 4 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('원목 컴퓨터 책상(가로 120cm) 판매합니다. 다리 쪽에 작은 생활 흠집이 있지만 흔들림 없이 튼튼해요.'||CHR(10)||'직접 가져가실 분만 연락 주세요.') WHERE ITEM_NUM = 5 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('테니스 입문할 때 쓰던 라켓입니다. 그립 테이프 새로 감았고 줄 상태도 괜찮아요. 라켓 가방 함께 드려요.') WHERE ITEM_NUM = 6 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('스프링 부트 3 백엔드 개발 책 판매합니다. 앞부분에만 연필로 조금 표시했고 나머지는 깨끗해요. 택배 거래도 가능합니다.') WHERE ITEM_NUM = 7 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('나이키 바람막이 L 사이즈입니다. 한 시즌 입었고 오염이나 찢어진 곳 없어요. 가볍고 방수가 잘 돼서 러닝할 때 입기 좋아요.') WHERE ITEM_NUM = 8 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('미러리스 카메라 바디와 기본 렌즈 세트입니다. 셔터 수 적고 외관 깨끗해요.'||CHR(10)||'배터리 2개, 충전기, 스트랩 포함이며 직거래 때 테스트 촬영 가능합니다.') WHERE ITEM_NUM = 9 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('풀프레임 미러리스 카메라 판매합니다. 취미로 가끔 사용했고 흠집 없이 깨끗해요. 정품 박스와 구성품 모두 있습니다.') WHERE ITEM_NUM = 10 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('아이폰 15 프로 256GB 판매합니다. 케이스와 필름 끼고 사용해서 외관 깨끗하고 배터리 성능은 94%입니다.'||CHR(10)||'박스와 충전 케이블 포함이에요.') WHERE ITEM_NUM = 11 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('아이폰 13 프로 128GB입니다. 화면과 카메라 모두 정상이고 배터리 성능 87%예요. 모서리에 작은 사용감 있습니다.') WHERE ITEM_NUM = 16 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('살로몬 데드스탁 새 상품입니다. 박스 개봉만 했고 착용하지 않았어요. 정품 영수증 있습니다.') WHERE ITEM_NUM = 17 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('살로몬 데드스탁 판매합니다. 미착용 새 상품이고 박스와 태그 모두 있어요. 사이즈는 270입니다.') WHERE ITEM_NUM = 18 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('아이폰 15 프로 128GB 판매합니다. 구매한 지 6개월 됐고 늘 케이스 끼고 써서 흠집 없어요.'||CHR(10)||'자급제 모델이라 통신사 상관없이 사용 가능합니다.') WHERE ITEM_NUM = 19 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('루이비통 모노그램 장지갑 판매합니다. 정품이고 구매 영수증 있어요. 모서리에 약간의 사용감 말고는 깨끗합니다.') WHERE ITEM_NUM = 20 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('게이밍 노트북 판매합니다. 그래픽카드 성능이 좋아서 게임이나 영상 편집도 잘 돌아가요.'||CHR(10)||'충전기 포함이고 직거래 때 성능 확인 가능합니다.') WHERE ITEM_NUM = 21 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('폴더블 스마트폰 판매합니다. 화면 주름 거의 없고 기능 모두 정상이에요. 정품 케이스 함께 드립니다.') WHERE ITEM_NUM = 22 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('리큐엠 20000mAh 대용량 보조배터리입니다. 고속 충전 지원되고 몇 번 쓰지 않아 상태 좋아요. C타입 케이블 포함입니다.') WHERE ITEM_NUM = 23 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('삼성 노트북3(NT300E5K) 판매합니다. 인터넷 · 문서 작업용으로 쓰기 좋고 SSD로 교체해서 부팅이 빨라요. 충전기 포함입니다.') WHERE ITEM_NUM = 24 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('사무용으로 쓰던 데스크톱 컴퓨터 판매합니다. 윈도우 설치되어 있고 문서 작업이나 인터넷 강의 보기에 무리 없어요. 직거래만 가능합니다.') WHERE ITEM_NUM = 25 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('중고 노트북 판매합니다. 자세한 사양과 상태는 채팅으로 문의 주세요.') WHERE ITEM_NUM = 26 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE ITEMS SET CONTENT = TO_CLOB('공기계 스마트폰 판매합니다. 서브폰이나 공부용으로 쓰기 좋아요. 화면 깨짐 없고 초기화 완료했습니다.') WHERE ITEM_NUM = 27 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;

-- 공지사항
UPDATE NOTICE SET CONTENT = TO_CLOB('Trady를 이용해 주셔서 감사합니다. 안전한 거래를 위해 아래 수칙을 꼭 지켜 주세요.'||CHR(10)||'1. 거래는 사람이 많은 공공장소에서 직접 만나서 진행해 주세요.'||CHR(10)||'2. 물건을 직접 확인하기 전에는 먼저 돈을 보내지 마세요.'||CHR(10)||'3. 외부 메신저나 링크로 대화를 유도하면 거래를 멈추고 신고해 주세요.'||CHR(10)||'4. 시세보다 지나치게 저렴한 상품은 한 번 더 확인해 주세요.'||CHR(10)||'의심스러운 거래는 화면의 🚨 신고 버튼으로 알려 주시면 빠르게 확인하겠습니다.') WHERE NOTICE_NUM = 62 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE NOTICE SET CONTENT = TO_CLOB('더 안정적인 서비스를 위해 아래 시간 동안 서버 점검을 진행합니다.'||CHR(10)||'- 일시: 8월 2일 02:00 ~ 04:00 (2시간)'||CHR(10)||'- 내용: 서버 안정화 및 성능 개선'||CHR(10)||'점검 시간에는 로그인, 상품 등록, 채팅 등 서비스 이용이 잠시 중단됩니다. 이용에 불편을 드려 죄송합니다.') WHERE NOTICE_NUM = 63 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE NOTICE SET CONTENT = TO_CLOB('이제 마음에 드는 상품에 ♥를 누르면 관심상품으로 저장됩니다.'||CHR(10)||'저장한 상품은 마이페이지의 ''찜한 상품''에서 한 번에 모아 볼 수 있고, 알림 설정은 마이페이지 > 계정 설정에서 바꿀 수 있습니다.'||CHR(10)||'앞으로도 더 편리한 기능으로 찾아오겠습니다.') WHERE NOTICE_NUM = 64 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE NOTICE SET CONTENT = TO_CLOB('Trady를 이용해 주셔서 감사합니다. 더 편리한 거래를 위해 서비스를 계속 개선하고 있습니다.'||CHR(10)||'이용 중 불편한 점은 고객센터 1:1 문의로 알려 주세요.') WHERE NOTICE_NUM = 81 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;

-- 자주 묻는 질문
UPDATE FAQ SET ANSWER = TO_CLOB('네, Trady 회원가입과 서비스 이용은 모두 무료입니다. 상품 등록이나 거래에도 별도 수수료가 없습니다.') WHERE FAQ_ID = 4 AND DBMS_LOB.COMPARE(ANSWER, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE FAQ SET ANSWER = TO_CLOB('로그인 후 메인 화면의 ''상품 올리기''나 상품 목록의 ''상품 등록'' 버튼을 눌러 주세요.'||CHR(10)||'사진(최대 5장), 제목, 카테고리, 가격, 거래 지역, 상세 설명을 입력하고 등록하면 바로 목록에 올라갑니다.') WHERE FAQ_ID = 5 AND DBMS_LOB.COMPARE(ANSWER, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE FAQ SET ANSWER = TO_CLOB('상품 상세 화면에서 ''채팅하기'' 버튼을 누르면 판매자와 1:1 채팅방이 열립니다.'||CHR(10)||'대화 내용은 채팅 메뉴에서 언제든 다시 확인할 수 있습니다.') WHERE FAQ_ID = 6 AND DBMS_LOB.COMPARE(ANSWER, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE FAQ SET ANSWER = TO_CLOB('상품, 게시글, 회원 화면의 🚨 신고 버튼을 누르고 신고 사유를 선택해 주세요.'||CHR(10)||'접수된 신고는 관리자가 확인한 뒤 처리합니다.') WHERE FAQ_ID = 7 AND DBMS_LOB.COMPARE(ANSWER, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE FAQ SET ANSWER = TO_CLOB('마음에 드는 상품에 ♥(찜)를 누르면 관심상품으로 저장됩니다.'||CHR(10)||'저장한 상품은 마이페이지의 ''찜한 상품''에서 한 번에 모아 볼 수 있습니다.') WHERE FAQ_ID = 8 AND DBMS_LOB.COMPARE(ANSWER, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE FAQ SET ANSWER = TO_CLOB('판매자가 채팅방이나 상품 화면에서 ''판매완료''를 누르면 거래가 완료되고 거래 내역에 기록됩니다.'||CHR(10)||'구매자는 채팅방의 ''거래후기 작성'' 버튼으로 후기를 남길 수 있습니다.') WHERE FAQ_ID = 9 AND DBMS_LOB.COMPARE(ANSWER, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;

-- 1:1 문의
UPDATE INQUIRIES SET CONTENT = TO_CLOB('안녕하세요. Trady를 자주 이용하는 회원인데 서비스가 마음에 들어서 함께 일해 보고 싶어요.'||CHR(10)||'채용 계획이 있다면 어디로 지원하면 되는지 알려주세요.') WHERE INQ_NUM = 4 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE INQUIRIES SET CONTENT = TO_CLOB('거래를 자주 하는 편인데, 판매를 많이 하면 등급이나 혜택 같은 게 있는지 궁금합니다.') WHERE INQ_NUM = 5 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;
UPDATE INQUIRIES SET CONTENT = TO_CLOB('판매 글을 다시 위로 올리는 끌어올리기 기능이나 가격 제안 기능이 있으면 좋겠어요. 검토 부탁드립니다.') WHERE INQ_NUM = 6 AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0;

-- 예시 사진 (Unsplash 무료 사진, 출처는 docs/photo-credits.md)
-- 상품: 사진이 없는 상품에만 넣음 (사진 파일은 앱의 static/assets/img/sample/ 에 포함되어 배포됨)
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-1.jpg') WHERE ITEM_NUM = 1 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-2.jpg') WHERE ITEM_NUM = 2 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-3.jpg') WHERE ITEM_NUM = 3 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-4.jpg') WHERE ITEM_NUM = 4 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-5.jpg') WHERE ITEM_NUM = 5 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-6.jpg') WHERE ITEM_NUM = 6 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-7.jpg') WHERE ITEM_NUM = 7 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-8.jpg') WHERE ITEM_NUM = 8 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-9.jpg') WHERE ITEM_NUM = 9 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-10.jpg') WHERE ITEM_NUM = 10 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-11.jpg') WHERE ITEM_NUM = 11 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-16.jpg') WHERE ITEM_NUM = 16 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-18.jpg') WHERE ITEM_NUM = 18 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-19.jpg') WHERE ITEM_NUM = 19 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-20.jpg') WHERE ITEM_NUM = 20 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-22.jpg') WHERE ITEM_NUM = 22 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-23.jpg') WHERE ITEM_NUM = 23 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-24.jpg') WHERE ITEM_NUM = 24 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-25.jpg') WHERE ITEM_NUM = 25 AND THUMBNAIL IS NULL;
UPDATE ITEMS SET THUMBNAIL = TO_CLOB('/assets/img/sample/item-26.jpg') WHERE ITEM_NUM = 26 AND THUMBNAIL IS NULL;
-- 게시글: 예전 PC에만 있던 업로드 파일을 가리켜 깨져 보이던 사진만 바꿈 (파일은 static/assets/upload/ 에 포함)
-- 28 · 29번(FM 전술)은 원본 캡처를 찾아 앱에 포함했으므로 원래 파일명을 그대로 사용 (예시 사진으로 바꿨던 경우 되돌림)
UPDATE BOARDS SET PHOTO = '44737b03-522d-4e5c-97d6-dd0339e4782a.png' WHERE BOARD_NUM = 28 AND PHOTO = 'sample-board-28.jpg';
UPDATE BOARDS SET PHOTO = 'e0a5489e-75a3-43bf-a95f-f9fa9ba2a1bb.png' WHERE BOARD_NUM = 29 AND PHOTO = 'sample-board-29.jpg';
UPDATE BOARDS SET PHOTO = 'sample-board-2.jpg' WHERE BOARD_NUM = 2 AND PHOTO = '4e495f42-ce71-4a41-9dd1-b0f789e14e47.gif';
UPDATE BOARDS SET PHOTO = 'sample-board-8.jpg' WHERE BOARD_NUM = 8 AND PHOTO = 'e2d6d453-5117-443a-86c8-9aad15a11e46.png';
UPDATE BOARDS SET PHOTO = 'sample-board-9.jpg' WHERE BOARD_NUM = 9 AND PHOTO = 'f2752b54-aa1f-42a6-a46f-f027a5dbd441.png';
UPDATE BOARDS SET PHOTO = 'sample-board-30.jpg' WHERE BOARD_NUM = 30 AND PHOTO = '55e719bd-2df7-4f30-8629-4bb285fc9b13.png';

-- 팀 테스트 중에 남은 의미 없는 제목 · 댓글(ㅁㄴㅇ, 하하 등)을 글 내용 · 사진에 맞는 문장으로 바꿈 (원래 문구 그대로일 때만)
UPDATE BOARDS SET TITLE = '오늘 하늘 정말 맑네요' WHERE BOARD_NUM = 2 AND TITLE = '하하';
UPDATE BOARDS SET TITLE = '퇴근길 다들 고생 많으셨어요' WHERE BOARD_NUM = 9 AND TITLE = 'ㅁㄴㅇ';
UPDATE BOARDS SET TITLE = '오랜만에 동네 소식 궁금해요' WHERE BOARD_NUM = 27 AND TITLE = 'ㅁㄴㅇㅁ';
UPDATE BOARDS SET TITLE = '오늘 거래 기분 좋게 마쳤어요' WHERE BOARD_NUM = 30 AND TITLE = '하하하하하';
UPDATE ITEMS SET TITLE = '폴더블 스마트폰 판매합니다' WHERE ITEM_NUM = 22 AND TITLE = '로딩중';
UPDATE ITEMS SET TITLE = '사무용 데스크톱 컴퓨터 팝니다' WHERE ITEM_NUM = 25 AND TITLE = '컴퓨터파라요';
UPDATE ITEMS SET TITLE = '중고 노트북 판매합니다' WHERE ITEM_NUM = 26 AND TITLE = '허위매물';
UPDATE ITEMS SET TITLE = '공기계 스마트폰 판매' WHERE ITEM_NUM = 27 AND TITLE = 'ddd';
UPDATE NOTICE SET TITLE = 'Trady 서비스 개선 안내' WHERE NOTICE_NUM = 81 AND TITLE = 'ㅇㅇㅇ';
UPDATE BOARD_REPLIES SET CONTENT = '사진은 오늘 아침에 찍었어요 :)' WHERE REPLY_NUM = 2 AND CONTENT = 'ㅁㅁ';
UPDATE BOARD_REPLIES SET CONTENT = '다들 좋은 하루 보내세요~' WHERE REPLY_NUM = 3 AND CONTENT = '노잼';
UPDATE BOARD_REPLIES SET CONTENT = '판매자분이 친절하셔서 더 좋았어요.' WHERE REPLY_NUM = 4 AND CONTENT = 'ㅁㄴㅇ';
UPDATE BOARD_REPLIES SET CONTENT = '댓글로 동네 소식 많이 알려 주세요!' WHERE REPLY_NUM = 15 AND CONTENT = 'ㅁㄴㅇ';
UPDATE BOARD_REPLIES SET CONTENT = '산책하기 딱 좋은 날씨네요.' WHERE REPLY_NUM = 16 AND CONTENT = 'ㅁㄴㅇ';
UPDATE BOARD_REPLIES SET CONTENT = '맞아요, 저도 현장에서 꼭 켜 보고 사요.' WHERE REPLY_NUM = 17 AND CONTENT = 'asdasd';
UPDATE BOARD_REPLIES SET CONTENT = '혹시 옷걸이 아직 남아 있나요?' WHERE REPLY_NUM = 22 AND CONTENT = 'ㅁㄴㅇ';
UPDATE BOARD_REPLIES SET CONTENT = '내일 저녁에 받으러 가도 될까요?' WHERE REPLY_NUM = 23 AND CONTENT = 'ㅁㄴㅇ';
UPDATE REVIEWS SET CONTENT = '시간 약속 잘 지켜 주셨어요. 좋은 거래였습니다.' WHERE REVIEW_NUM = 7 AND CONTENT = 'ㅇㅇ';

-- 도서 카테고리의 '고은' 태그 삭제 (사람 이름이라 카테고리로 맞지 않음). 혹시 이 태그로 등록된 상품이 있으면 '도서'로 옮김
UPDATE ITEMS SET CATE_NUM = (SELECT MIN(c.CATE_NUM) FROM CATEGORIES c WHERE c.NAME = '도서' AND c.PARENT_NUM = (SELECT MIN(p.CATE_NUM) FROM CATEGORIES p WHERE p.NAME = '도서' AND p.PARENT_NUM IS NULL))
 WHERE CATE_NUM IN (SELECT g.CATE_NUM FROM CATEGORIES g WHERE g.NAME = '고은')
   AND EXISTS (SELECT 1 FROM CATEGORIES c WHERE c.NAME = '도서' AND c.PARENT_NUM IS NOT NULL);
DELETE FROM CATEGORIES g WHERE g.NAME = '고은'
   AND NOT EXISTS (SELECT 1 FROM ITEMS i WHERE i.CATE_NUM = g.CATE_NUM)
   AND NOT EXISTS (SELECT 1 FROM CATEGORIES c WHERE c.PARENT_NUM = g.CATE_NUM);
COMMIT;

-- 결과 확인
SET HEADING OFF PAGESIZE 0
SELECT '안내 문구가 남은 글: 게시글 ' || (SELECT COUNT(*) FROM BOARDS WHERE DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0) || ', 상품 ' || (SELECT COUNT(*) FROM ITEMS WHERE DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0) || ', 공지 ' || (SELECT COUNT(*) FROM NOTICE WHERE DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0) || ', FAQ ' || (SELECT COUNT(*) FROM FAQ WHERE DBMS_LOB.COMPARE(ANSWER, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0) || ', 문의 ' || (SELECT COUNT(*) FROM INQUIRIES WHERE DBMS_LOB.COMPARE(CONTENT, TO_CLOB('(백업에서 복구되지 않은 내용입니다)')) = 0) FROM DUAL;
SELECT '''고은'' 카테고리: ' || COUNT(*) || '개' FROM CATEGORIES WHERE NAME = '고은';
SELECT '테스트 문구가 남은 곳: ' || ((SELECT COUNT(*) FROM BOARDS WHERE IS_DELETED = 0 AND TITLE IN ('하하', 'ㅁㄴㅇ', 'ㅁㄴㅇㅁ', '하하하하하')) + (SELECT COUNT(*) FROM ITEMS WHERE TITLE IN ('로딩중', '컴퓨터파라요', '허위매물', 'ddd') AND IS_DELETED <> 1) + (SELECT COUNT(*) FROM NOTICE WHERE TITLE = 'ㅇㅇㅇ') + (SELECT COUNT(*) FROM BOARD_REPLIES WHERE IS_DELETED = 0 AND REPLY_NUM IN (2, 3, 4, 15, 16, 17, 22, 23) AND CONTENT IN ('ㅁㅁ', '노잼', 'ㅁㄴㅇ', 'asdasd')) + (SELECT COUNT(*) FROM REVIEWS WHERE CONTENT = 'ㅇㅇ')) || '곳' FROM DUAL;
SELECT '예시 사진: 상품 ' || (SELECT COUNT(*) FROM ITEMS WHERE DBMS_LOB.SUBSTR(THUMBNAIL, 19, 1) = '/assets/img/sample/') || ', 게시글 ' || (SELECT COUNT(*) FROM BOARDS WHERE PHOTO LIKE 'sample-board-%') FROM DUAL;
