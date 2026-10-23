// Trady 발표 PPT 생성 (pptxgenjs, 16:9 와이드 13.333" x 7.5")
// 좌표는 1920x1080 px 기준으로 쓰고 P()로 인치 변환 (144px = 1in), 글자 크기는 pt
const path = require('path');
const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const Fi = require('react-icons/fi');
const { applyTheme } = require(process.argv[2]); // apply_theme.js 경로

const OUT = path.join(__dirname, 'Trady_presentation.pptx');
const IMG = path.join(__dirname, 'img');
const P = (px) => px / 144;

const THEME = {
  name: 'Trady',
  headFontFace: 'Pretendard',
  bodyFontFace: 'Pretendard',
  colors: {
    dk1: '2A2122', lt1: 'FFFCFB', dk2: '1E1416', lt2: 'FBF8F7',
    accent1: '901E2E', accent2: 'D62F54', accent3: 'F0E8EA',
    accent4: '5E5053', accent5: '8A1C2C', accent6: 'EADDE0',
    hlink: '901E2E', folHlink: '5E5053',
  },
};
const MONO = 'Consolas';

async function icon(Comp, hex) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: '#' + hex, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return 'image/png;base64,' + buf.toString('base64');
}

(async () => {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = 'Trady 프로젝트 발표';
  pres.author = '공민배';
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  // 가독성: 슬라이드 글자를 한 단계 키운다 (바닥글 · 쪽번호는 레이아웃이라 그대로)
  const FS = { 12: 14, 13: 15, 14: 16, 15: 16, 16: 17, 17: 18, 18: 19 }, MFS = { 12: 13, 13: 14 };
  const up = (o, mono) => {
    if (!o || !o.fontSize) return o;
    const m = o.fontFace ? o.fontFace === MONO : mono;
    return Object.assign({}, o, { fontSize: (m ? MFS : FS)[o.fontSize] || o.fontSize });
  };
  const upRun = (r, mono) => (r && typeof r === 'object' && r.options ? Object.assign({}, r, { options: up(r.options, mono) }) : r);
  const addSlide0 = pres.addSlide.bind(pres);
  pres.addSlide = (opts) => {
    const sl = addSlide0(opts);
    const addText0 = sl.addText.bind(sl), addTable0 = sl.addTable.bind(sl);
    sl.addText = (t, o = {}) => {
      if (o.placeholder) return addText0(t, o);
      return addText0(Array.isArray(t) ? t.map((r) => upRun(r, o.fontFace === MONO)) : t, up(o, false));
    };
    sl.addTable = (rows, o = {}) => addTable0(rows.map((row) => row.map((c) => upRun(c, o.fontFace === MONO))), up(o, false));
    return sl;
  };

  // ---------- 레이아웃 ----------
  const footer = (color) => ({ text: { text: 'Trady · 개인 프로젝트 포트폴리오', options: {
    x: P(128), y: P(982), w: P(800), h: P(34), fontSize: 12, color, margin: 0, valign: 'middle' } } });
  const eyebrow = (color) => ({ placeholder: { options: {
    name: 'eyebrow', type: 'body', x: P(128), y: P(128), w: P(1664), h: P(34),
    fontSize: 13, bold: true, color, charSpacing: 2, margin: 0, valign: 'middle', align: 'left' }, text: '' } });
  const title = (color) => ({ placeholder: { options: {
    name: 'title', type: 'title', x: P(128), y: P(170), w: P(1664), h: P(96),
    fontSize: 36, bold: true, color, margin: 0, valign: 'top', align: 'left' }, text: '' } });
  const slideNo = (hex) => ({ x: P(1592), y: P(982), w: P(200), h: P(34), fontSize: 12, color: hex, fontFace: MONO, align: 'right' });

  pres.defineSlideMaster({
    title: 'CONTENT', background: { color: THEME.colors.lt2 },
    objects: [eyebrow(C.accent1), title(C.text1), footer(C.accent4)],
    slideNumber: slideNo(THEME.colors.accent4),
  });
  pres.defineSlideMaster({
    title: 'CONTENT_TINT', background: { color: THEME.colors.accent3 },
    objects: [eyebrow(C.accent1), title(C.text1), footer(C.accent4)],
    slideNumber: slideNo(THEME.colors.accent4),
  });
  pres.defineSlideMaster({
    title: 'STATEMENT', background: { color: THEME.colors.accent5 },
    objects: [eyebrow(C.accent3), title(C.background2), footer(C.accent3)],
    slideNumber: slideNo(THEME.colors.accent3),
  });
  pres.defineSlideMaster({
    title: 'TITLE', background: { color: THEME.colors.dk2 },
    objects: [
      { text: { text: '', options: { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.95, x: P(1240), y: P(400), w: P(520), h: P(520), fill: { color: C.accent2 }, line: { color: C.accent2, width: 0.75 }, rotate: 24 } } },
      { placeholder: { options: { name: 'title', type: 'title', x: P(128), y: P(370), w: P(1080), h: P(180),
        fontSize: 80, bold: true, color: C.background2, margin: 0, valign: 'middle', align: 'left' }, text: '' } },
      { placeholder: { options: { name: 'subtitle', type: 'body', x: P(128), y: P(560), w: P(1080), h: P(70),
        fontSize: 22, color: C.background2, margin: 0, valign: 'top', align: 'left' }, text: '' } },
      { placeholder: { options: { name: 'byline', type: 'body', x: P(128), y: P(660), w: P(1080), h: P(110),
        fontSize: 16, color: C.accent3, margin: 0, valign: 'top', align: 'left', lineSpacingMultiple: 1.3 }, text: '' } },
    ],
  });

  // ---------- 그리기 도우미 ----------
  const T = (s, text, b, o = {}) => s.addText(text, Object.assign({
    x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), margin: 0, isTextBox: true, valign: 'top',
    fontSize: 14, color: C.text1 }, o));
  const R = (s, b, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, Object.assign({
    x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), rectRadius: 0.14,
    fill: { color: C.background1 }, line: { color: C.accent6, width: 0.75 } }, o));
  const pill = (s, text, b, fill, color, o = {}) => s.addText(text, Object.assign({
    shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: P(b.h / 2), x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h),
    fill: { color: fill }, line: { color: fill, width: 0.75 }, color, fontSize: 12, bold: true,
    align: 'center', valign: 'middle', margin: 0, isTextBox: true }, o));
  const line = (s, x1, y1, x2, y2, o = {}) => s.addShape(pres.shapes.LINE, Object.assign({
    x: P(Math.min(x1, x2)), y: P(Math.min(y1, y2)), w: P(Math.abs(x2 - x1)), h: P(Math.abs(y2 - y1)),
    line: { color: THEME.colors.accent4, width: 1.5 } }, o));
  const notes = (s, t) => s.addNotes(t);
  const content = (master, section, eyebrowText, titleText) => {
    const s = pres.addSlide({ masterName: master, sectionTitle: section });
    s.addText(eyebrowText, { placeholder: 'eyebrow' });
    s.addText(titleText, { placeholder: 'title' });
    return s;
  };

  const ic = {};
  for (const [k, comp] of Object.entries({ send: Fi.FiSend, search: Fi.FiSearch, chat: Fi.FiMessageCircle,
    check: Fi.FiCheckCircle, star: Fi.FiStar, lock: Fi.FiLock, users: Fi.FiUsers, book: Fi.FiBookOpen,
    settings: Fi.FiSettings, server: Fi.FiServer, layout: Fi.FiLayout, db: Fi.FiDatabase, cloud: Fi.FiCloud })) {
    ic[k] = await icon(comp, THEME.colors.accent1);
  }
  const I = (s, k, x, y, size) => s.addImage({ data: ic[k], x: P(x), y: P(y), w: P(size), h: P(size) });

  const S1 = '프로젝트 소개', S2 = '핵심 기능', SD = '시연', S3 = '시스템 구성 · ERD', S4 = '배포 · 트러블슈팅', S5 = '회고 · 마무리';
  let s;

  // ===== 1. 표지 =====
  pres.addSection({ title: S1 });
  s = pres.addSlide({ masterName: 'TITLE', sectionTitle: S1 });
  pill(s, '개인 프로젝트 포트폴리오', { x: 128, y: 290, w: 350, h: 54 }, THEME.colors.accent5, C.accent3, { objectName: 'cover-pill' });
  s.addText([{ text: 'Tra' }, { text: 'dy', options: { color: C.accent2 } }], { placeholder: 'title' });
  s.addText('믿을 수 있는 지역 기반 중고거래 플랫폼', { placeholder: 'subtitle' });
  s.addText('발표자 공민배\n기획 · 개발 · 배포 1인 진행', { placeholder: 'byline' });
  notes(s, "안녕하세요, 공민배입니다. 지역 기반 중고거래 플랫폼 Trady를 소개하겠습니다. 기획부터 개발, AWS 배포 자동화까지 혼자 진행한 프로젝트입니다.");

  // ===== 2. 목차 =====
  s = content('CONTENT', S1, 'AGENDA', '목차');
  [['01', '프로젝트 소개', '서비스 개요 · 주요 기능 · 기술 스택'], ['02', '핵심 기능', '메인 · 마이페이지 · 거래 · AI 추천 · 카테고리'],
   ['03', '시연', '회원가입부터 판매완료 · 후기까지'], ['04', '시스템 구성 · ERD', '아키텍처 · 테이블 22개의 관계'],
   ['05', '배포 · 트러블슈팅', '자동 배포 · 문제 해결 6가지 · 보안 · 최적화'], ['06', '회고', '배운 점과 다음 목표']].forEach(([n, t, d], i) => {
    const x = 128 + (i % 2) * 852, y = 310 + Math.floor(i / 2) * 182;
    R(s, { x, y, w: 812, h: 150 }, { objectName: 'agenda-card-' + n });
    T(s, n, { x: x + 40, y, w: 90, h: 150 }, { fontFace: MONO, fontSize: 24, bold: true, color: C.accent1, valign: 'middle' });
    T(s, t, { x: x + 150, y: y + 30, w: 620, h: 46 }, { fontSize: 18, bold: true });
    T(s, d, { x: x + 150, y: y + 84, w: 620, h: 40 }, { fontSize: 13, color: C.accent4 });
  });
  notes(s, "프로젝트 소개, 핵심 기능, 시연, 시스템 구성, 배포와 트러블슈팅, 회고 순서로 말씀드리겠습니다.");

  // ===== 3. 프로젝트 소개 =====
  s = content('CONTENT', S1, '01 · 프로젝트 소개', '동네 중고거래의 처음부터 끝까지');
  T(s, [{ text: 'Trady는 상품 등록과 검색부터 채팅으로 거래하고, 판매완료 후 후기를 남기는 ' },
        { text: '거래 흐름 전체', options: { bold: true } },
        { text: '와 커뮤니티 · 고객센터 · 관리자 기능을 갖춘 웹 서비스입니다.' }],
    { x: 128, y: 310, w: 1664, h: 110 }, { fontSize: 16, lineSpacingMultiple: 1.4 });
  [['send', '상품 등록', '가격 · 지역 · 사진'], ['search', '검색 · 필터', '카테고리 · 가격대'], ['chat', '1:1 채팅', '판매자와 대화'],
   ['check', '판매완료', '거래 내역 기록'], ['star', '거래 후기', '판매자 평가']].forEach(([k, t, d], i) => {
    const x = 128 + i * 349;
    R(s, { x, y: 560, w: 268, h: 280 }, { objectName: 'flow-step-' + (i + 1) });
    I(s, k, x + 102, 600, 64);
    T(s, t, { x: x + 16, y: 690, w: 236, h: 44 }, { fontSize: 16, bold: true, align: 'center' });
    T(s, d, { x: x + 16, y: 744, w: 236, h: 40 }, { fontSize: 12, color: C.accent4, align: 'center' });
    if (i < 4) s.addShape(pres.shapes.RIGHT_ARROW, { x: P(x + 288), y: P(688), w: P(42), h: P(26),
      fill: { color: C.accent2 }, line: { color: C.accent2, width: 0.75 } });
  });
  notes(s, "Trady는 같은 동네 사람들끼리 중고 물품을 사고파는 서비스입니다. 상품 등록, 검색, 1:1 채팅, 판매완료, 거래 후기까지 거래 흐름 전체가 한 서비스 안에서 이어집니다.");

  // ===== 4. 주요 기능 =====
  s = content('CONTENT', S1, '01 · 프로젝트 소개', '주요 기능');
  [['lock', '회원', '회원가입 · 로그인, BCrypt 암호화, 정보 수정'], ['search', '중고거래', '등록 · 수정 · 찜, 카테고리 · 가격 필터, AI 추천'],
   ['chat', '채팅', '상품별 1:1 채팅, 안 읽은 메시지 배지'], ['users', '커뮤니티', '4개 게시판, 댓글 · 좋아요 · 북마크'],
   ['book', '고객센터', '공지사항 · FAQ · 1:1 문의 답변'], ['settings', '관리자', '회원 제재와 자동 해제, 신고 · 이의신청 처리']].forEach(([k, t, d], i) => {
    const x = 128 + (i % 3) * 565, y = 310 + Math.floor(i / 3) * 262;
    R(s, { x, y, w: 533, h: 250 }, { objectName: 'feature-' + i });
    I(s, k, x + 40, y + 32, 44);
    T(s, t, { x: x + 40, y: y + 92, w: 453, h: 40 }, { fontSize: 17, bold: true });
    T(s, d, { x: x + 40, y: y + 140, w: 453, h: 80 }, { fontSize: 14, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  notes(s, "기능은 회원, 중고거래, 채팅, 커뮤니티, 고객센터, 관리자 여섯 영역입니다. 비밀번호는 BCrypt로 암호화하고, 정지된 회원은 스케줄러로 자동 해제합니다.");

  // ===== 5. 기술 스택 =====
  s = content('CONTENT', S1, '01 · 프로젝트 소개', '기술 스택');
  [['server', 'BACKEND', ['Java 17', 'Spring Boot 3.4', 'Spring Security', 'MyBatis 3']],
   ['layout', 'FRONTEND', ['Thymeleaf', 'Layout Dialect', 'JavaScript', 'jQuery']],
   ['db', 'DATABASE', ['Oracle', 'Oracle 23ai Free', 'Docker로 실행']],
   ['cloud', 'INFRA · CI/CD', ['AWS EC2', 'GitHub Actions', 'Docker', 'Ubuntu 24.04']]].forEach(([k, label, items], i) => {
    const x = 128 + i * 424;
    R(s, { x, y: 310, w: 392, h: 420 }, { objectName: 'stack-' + label });
    I(s, k, x + 40, 346, 44);
    T(s, label, { x: x + 40, y: 408, w: 312, h: 30 }, { fontSize: 12, bold: true, color: C.accent1, charSpacing: 2 });
    T(s, items.map((t, j) => ({ text: t, options: { breakLine: j < items.length - 1 } })),
      { x: x + 40, y: 456, w: 312, h: 240 }, { fontSize: 16, bold: true, paraSpaceAfter: 10 });
  });
  T(s, '외부 API: Daum 우편번호 서비스 (마이페이지 주소 검색)', { x: 128, y: 776, w: 1664, h: 40 }, { fontSize: 14, color: C.accent4 });
  notes(s, "Spring Boot와 MyBatis로 백엔드를 만들었고, 화면은 Thymeleaf 틀에 JavaScript가 REST API로 데이터를 채우는 구조입니다. DB는 Oracle, 배포는 AWS EC2와 GitHub Actions입니다.");

  // ===== 6. 핵심 화면 =====
  pres.addSection({ title: S2 });
  s = content('STATEMENT', S2, '02 · 핵심 기능', '핵심 화면 다섯 가지');
  T(s, '사용자가 가장 먼저 보고, 가장 자주 쓰는 화면', { x: 128, y: 330, w: 1664, h: 80 }, { fontSize: 24, color: C.background2 });
  [['01', '메인 페이지', '인기 상품 · 인기글'], ['02', '마이페이지', '6개 메뉴 · 정보 수정'], ['03', '거래 페이지', '목록 · 상세 · 판매완료 · AI 추천'],
   ['04', '공통 레이아웃', 'header · footer · sidebar'], ['05', '카테고리', '대 · 소분류 · 관리자']].forEach(([n, t, d], i) => {
    const x = 128 + i * 338;
    R(s, { x, y: 560, w: 314, h: 290 }, { line: { color: C.background1, width: 0.75 }, objectName: 'focus-' + n });
    T(s, n, { x: x + 32, y: 596, w: 250, h: 50 }, { fontFace: MONO, fontSize: 22, bold: true, color: C.accent1 });
    T(s, t, { x: x + 32, y: 662, w: 250, h: 44 }, { fontSize: 17, bold: true });
    T(s, d, { x: x + 32, y: 716, w: 250, h: 100 }, { fontSize: 13, color: C.accent4 });
  });
  notes(s, "이 중 사용자가 가장 자주 쓰는 메인, 마이페이지, 거래 페이지, 공통 레이아웃, 카테고리를 자세히 보여 드리겠습니다.");

  // ===== 7. 메인 페이지 =====
  s = content('CONTENT', S2, '02 · 핵심 기능', '메인 페이지');
  s.addImage({ path: path.join(IMG, 'main.png'), x: P(128), y: P(300), w: P(960), h: P(600), altText: 'Trady 메인 페이지 화면: 상단 header, 히어로 배너, 실시간 인기 상품 카드 5개' });
  s.addShape(pres.shapes.RECTANGLE, { x: P(128), y: P(300), w: P(960), h: P(600), fill: { type: 'none' }, line: { color: C.accent6, width: 1 } });
  [['실시간 인기 상품', '조회수 + 찜 수를 합산해 상위 5개를 카드로 노출'], ['커뮤니티 인기글', '자유게시판 글 중 조회수 상위 4개를 함께 노출'],
   ['카드 표시 규칙', "사진이 없으면 카테고리 아이콘, 등록 시간은 'n분 전'으로 표시"]].forEach(([h, p], i) => {
    const y = 310 + i * 168;
    T(s, h, { x: 1152, y, w: 640, h: 40 }, { fontSize: 17, bold: true, color: C.accent1 });
    T(s, p, { x: 1152, y: y + 48, w: 640, h: 90 }, { fontSize: 14, lineSpacingMultiple: 1.25 });
  });
  pill(s, 'GET /api/items · /api/boards', { x: 1152, y: 830, w: 520, h: 56 }, THEME.colors.accent3, C.text1, { fontFace: MONO, bold: false, rectRadius: 0.08 });
  notes(s, "메인 페이지는 지금 활발한 거래와 글을 바로 보여 줍니다. 인기 상품은 조회수와 찜 수를 합산해 상위 다섯 개를, 커뮤니티는 자유게시판 조회수 상위 네 개를 보여 줍니다.");

  // ===== 8. 마이페이지 =====
  s = content('CONTENT', S2, '02 · 핵심 기능', '마이페이지: 6개 메뉴, 한 화면');
  const head = (t) => ({ text: t, options: { bold: true, color: C.accent1, fill: { color: C.accent3 } } });
  const api = (t) => ({ text: t, options: { fontFace: MONO, fontSize: 13 } });
  const rows = [
    [head('메뉴'), head('내용'), head('사용 API')],
    ['프로필', '회원 정보 요약', api('GET /api/member/account')],
    ['판매 상품', '내가 올린 상품 목록 · 삭제', api('GET /api/items/mine')],
    ['거래 내역', '전체 / 구매 / 판매 탭으로 구분', api('GET /api/trades/mine')],
    ['찜한 상품', '찜한 상품 목록', api('GET /api/items/wish')],
    ['거래 후기', '내가 받은 후기', api('GET /api/reviews/received')],
    ['계정 설정', '정보 · 비밀번호 · 사진 · 주소 검색', api('POST /api/member/update')],
  ];
  s.addTable(rows, { x: P(128), y: P(310), w: P(1664), colW: [P(333), P(699), P(632)], rowH: P(70),
    fontSize: 14, color: C.text1, fill: { color: C.background1 }, border: { type: 'solid', pt: 0.75, color: THEME.colors.accent6 },
    valign: 'middle', margin: [0, 0.15, 0, 0.15] });
  T(s, '사이드바 메뉴로 화면만 바꾸는 단일 페이지 구성: 페이지 이동 없이 메뉴마다 필요한 API만 호출', { x: 128, y: 840, w: 1664, h: 44 }, { fontSize: 14, color: C.accent4 });
  notes(s, "마이페이지는 여섯 개 메뉴를 한 페이지에 모았습니다. 사이드바로 메뉴를 바꾸면 페이지를 새로 불러오지 않고 그 메뉴에 필요한 API만 호출합니다.");

  // ===== 9. 거래 페이지 =====
  s = content('CONTENT', S2, '02 · 핵심 기능', '거래 페이지: 상품 목록과 필터');
  T(s, '원하는 조건만 골라 보기', { x: 128, y: 310, w: 640, h: 40 }, { fontSize: 17, bold: true, color: C.accent1 });
  [['대분류', '전자제품'], ['소분류', '스마트폰'], ['지역', '서울 강남구'], ['가격', '10만 ~ 30만 원'], ['검색어', '아이폰'], ['정렬', '최신순']].forEach(([k, v], i) => {
    const x = 128 + (i % 2) * 330, y = 364 + Math.floor(i / 2) * 108;
    R(s, { x, y, w: 310, h: 96 }, { objectName: 'filter-' + i });
    T(s, k, { x: x + 24, y: y + 14, w: 262, h: 34 }, { fontSize: 12, bold: true, color: C.accent1, valign: 'middle' });
    T(s, v, { x: x + 24, y: y + 48, w: 262, h: 38 }, { fontSize: 15, bold: true, valign: 'middle' });
  });
  T(s, '조건을 바꿀 때마다 목록이 바로 바뀜', { x: 128, y: 692, w: 640, h: 40 }, { fontSize: 14, color: C.accent4 });
  T(s, '상품 관리', { x: 128, y: 756, w: 640, h: 40 }, { fontSize: 17, bold: true, color: C.accent1 });
  T(s, '등록 · 수정 · 삭제 · 판매 상태 변경, 찜 토글, 판매자 페이지', { x: 128, y: 804, w: 640, h: 90 }, { fontSize: 14, lineSpacingMultiple: 1.25 });
  s.addImage({ path: path.join(IMG, 'item-list.png'), x: P(832), y: P(300), w: P(960), h: P(600), altText: 'Trady 상품 목록 화면: 왼쪽 카테고리와 가격 범위 필터, 오른쪽 상품 카드 목록과 정렬 버튼' });
  s.addShape(pres.shapes.RECTANGLE, { x: P(832), y: P(300), w: P(960), h: P(600), fill: { type: 'none' }, line: { color: C.accent6, width: 1 } });
  notes(s, "상품 목록에서는 카테고리, 지역, 가격, 검색어, 정렬 중 원하는 조건만 골라서 볼 수 있고, 조건을 바꾸면 같은 목록 API를 다시 불러 바로 반영됩니다.");

  // ===== 10. 판매완료 처리 흐름 =====
  s = content('CONTENT', S2, '02 · 핵심 기능', '판매완료 처리 흐름');
  [['판매완료 요청', '판매자가 상품 상세에서 버튼 클릭'], ['본인 상품 검증', '로그인한 사용자가 판매자가 아니면 거절'],
   ['구매자 자동 확정', '이 상품으로 가장 최근에 채팅한 구매자'], ['상품 상태 변경', '판매완료로 바꾸고 구매자 기록'],
   ['거래 내역 기록', 'TRADE에 저장 → 마이페이지 거래 내역 · 후기']].forEach(([t, d], i) => {
    const y = 310 + i * 118;
    s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: P(128), y: P(y + 14), w: P(60), h: P(60),
      fill: { color: i === 4 ? C.accent2 : C.accent1 }, line: { color: i === 4 ? C.accent2 : C.accent1, width: 0.75 },
      color: C.background2, fontSize: 14, bold: true, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    T(s, t, { x: 220, y: y + 4, w: 720, h: 40 }, { fontSize: 16, bold: true });
    T(s, d, { x: 220, y: y + 48, w: 720, h: 36 }, { fontSize: 13, color: C.accent4 });
  });
  R(s, { x: 1032, y: 330, w: 760, h: 480 }, { fill: { color: C.text2 }, line: { color: C.text2, width: 0.75 }, objectName: 'code-card' });
  T(s, 'POST /api/items/{itemNum}/complete-sale', { x: 1080, y: 372, w: 680, h: 40 }, { fontFace: MONO, fontSize: 13, bold: true, color: C.accent3 });
  line(s, 1080, 436, 1744, 436, { line: { color: THEME.colors.accent4, width: 1 } });
  ['if (로그인 X || 판매자 ≠ 나) → 거절', 'buyer = 최근 채팅 구매자', 'completeSale(itemNum, buyer)', 'if (buyer != null)', '    trade.upsert(item, 나, buyer)']
    .forEach((t, i) => T(s, t, { x: 1080, y: 470 + i * 60, w: 680, h: 40 }, { fontFace: MONO, fontSize: 13, color: C.accent3 }));
  notes(s, "가장 신경 쓴 부분은 판매완료 처리입니다. 요청한 사람이 판매자인지 확인한 뒤, 이 상품으로 가장 최근에 채팅한 사람을 구매자로 자동 확정합니다. 그리고 거래 내역에 기록해서 마이페이지의 거래 내역과 후기로 이어지게 했습니다.");

  // ===== 10-2. AI 추천 (피드백 반영) =====
  s = content('CONTENT', S2, '02 · 핵심 기능', 'AI 추천: 거래 데이터로 판단을 돕는다');
  [['판매자 신뢰도', '구매자에게', '가입 30일 이내, 거래 0건 + 평균보다 쌈 → 사기 주의\n거래 완료 3건 이상 → 판매 경험이 많은 유저'],
   ['평균가 대비 가격', '판매자 · 구매자 모두', '제목이 비슷한 상품의 평균가와 비교\n±15% 기준 비싼 · 싼 · 비슷한 가격'],
   ['마이페이지 요약', '내 거래 분석', '판매 · 구매 건수, 판매 중인 물건의 평균 대비 가격']].forEach(([t, who, d], i) => {
    const y = 300 + i * 140;
    s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: P(128), y: P(y + 6), w: P(52), h: P(52),
      fill: { color: C.accent1 }, line: { color: C.accent1, width: 0.75 }, color: C.background2, fontSize: 14, bold: true, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    T(s, [{ text: t, options: { bold: true } }, { text: '  ' + who, options: { fontSize: 12, color: C.accent4 } }], { x: 204, y, w: 760, h: 40 }, { fontSize: 16 });
    T(s, d, { x: 204, y: y + 44, w: 760, h: 84 }, { fontSize: 13, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  s.addImage({ path: path.join(IMG, 'ai-mypage.png'), x: P(204), y: P(716), w: P(760), h: P(124), altText: '마이페이지 AI 추천 카드: 판매한 물건 2건, 구매한 물건 0건, 판매 중인 물건 4개는 평균과 비슷한 가격, 가장 비싼 상품 가격 조언' });
  s.addShape(pres.shapes.RECTANGLE, { x: P(204), y: P(716), w: P(760), h: P(124), fill: { type: 'none' }, line: { color: C.accent6, width: 1 } });
  T(s, '외부 AI API 없이 서버가 거래 데이터로 계산 · 추가 비용 0원', { x: 204, y: 860, w: 760, h: 36 }, { fontSize: 13, bold: true, color: C.accent1 });
  s.addImage({ path: path.join(IMG, 'ai-detail.png'), x: P(1106), y: P(300), w: P(686), h: P(600), altText: '상품 상세 AI 추천 카드: 새로운 유저가 올린 글입니다, 사기에 조심하세요. 비슷한 상품 평균가보다 50% 비싼 제품입니다' });
  s.addShape(pres.shapes.RECTANGLE, { x: P(1106), y: P(300), w: P(686), h: P(600), fill: { type: 'none' }, line: { color: C.accent6, width: 1 } });
  notes(s, "피드백을 받아 AI 추천을 추가했습니다. 구매자가 상품을 보면 판매자 정보 아래에, 가입한 지 30일이 안 됐거나 거래 기록 없이 평균보다 싸게 올린 판매자면 사기에 조심하라고, 거래 완료가 세 건 이상이면 판매 경험이 많은 유저라고 알려 줍니다. 가격은 제목이 비슷한 상품의 평균가와 비교해 비싼지 싼지 판매자와 구매자 모두에게 보여 주고, 마이페이지에서는 내 판매 · 구매 건수와 가격 수준을 요약합니다. 외부 AI 서비스 없이 거래 데이터로 계산해 추가 비용은 없습니다.");

  // ===== 11. 공통 레이아웃 · 카테고리 =====
  s = content('CONTENT', S2, '02 · 핵심 기능', '공통 레이아웃 · 카테고리');
  R(s, { x: 128, y: 300, w: 808, h: 580 }, { objectName: 'layout-card' });
  T(s, '공통 레이아웃', { x: 168, y: 336, w: 728, h: 40 }, { fontSize: 17, bold: true });
  s.addText('header: 카테고리 · 검색 · 알림 배지', { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: P(168), y: P(400), w: P(728), h: P(64),
    fill: { color: C.accent1 }, line: { color: C.accent1, width: 0.75 }, color: C.background2, fontSize: 13, bold: true, margin: [0, 0.17, 0, 0.17], valign: 'middle', isTextBox: true });
  s.addText('sidebar\n스크롤해도 고정', { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: P(168), y: P(480), w: P(180), h: P(180),
    fill: { color: C.accent3 }, line: { color: C.accent3, width: 0.75 }, color: C.accent1, fontSize: 13, bold: true, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  s.addText('각 페이지 본문', { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: P(364), y: P(480), w: P(532), h: P(180),
    fill: { type: 'none' }, line: { color: C.accent4, width: 1, dashType: 'dash' }, color: C.accent4, fontSize: 13, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  s.addText('footer', { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: P(168), y: P(676), w: P(728), h: P(64),
    fill: { color: C.text1 }, line: { color: C.text1, width: 0.75 }, color: C.background2, fontSize: 13, bold: true, margin: [0, 0.17, 0, 0.17], valign: 'middle', isTextBox: true });
  T(s, 'layout_basic + fragment로 분리해 모든 페이지가 공유\nsidebar는 헤더 아래 고정(sticky), 길면 자체 스크롤', { x: 168, y: 760, w: 728, h: 90 }, { fontSize: 13, color: C.accent4, lineSpacingMultiple: 1.2 });

  R(s, { x: 984, y: 300, w: 808, h: 580 }, { objectName: 'category-card' });
  T(s, '카테고리 2단계', { x: 1024, y: 336, w: 728, h: 40 }, { fontSize: 17, bold: true });
  const catRow = (y, parent, pw, kids) => {
    pill(s, parent, { x: 1024, y, w: pw, h: 50 }, THEME.colors.accent1, C.background2, { fontSize: 13 });
    let cx = 1024 + pw + 20;
    kids.forEach(([k, w]) => { pill(s, k, { x: cx, y, w, h: 50 }, THEME.colors.accent3, C.text1, { fontSize: 12, bold: false }); cx += w + 10; });
  };
  catRow(400, '전자제품', 140, [['스마트폰', 128], ['노트북·PC', 146], ['태블릿', 110], ['카메라', 110]]);
  catRow(470, '의류', 100, [['남성의류', 128], ['여성의류', 128], ['신발', 90]]);
  catRow(540, '가구/인테리어', 210, [['소파', 90], ['침대', 90], ['책상·식탁', 150]]);
  T(s, 'CATEGORIES.PARENT_NUM → 자기참조', { x: 1024, y: 660, w: 728, h: 36 }, { fontFace: MONO, fontSize: 13 });
  T(s, '관리자 화면에서 등록 · 수정 · 삭제, 목록 필터와 header 메뉴에서 공통 사용', { x: 1024, y: 712, w: 728, h: 80 }, { fontSize: 13, color: C.accent4 });
  notes(s, "header와 footer는 공통 레이아웃으로 분리해 한 곳만 고치면 전체에 반영되고, 사이드바는 페이지를 내려도 제자리에 고정됩니다. 카테고리는 한 테이블에서 자기 자신을 참조해 대분류와 소분류 두 단계로 만들었습니다.");

  // ===== 13~16. 시연 =====
  pres.addSection({ title: SD });
  const demo = (n, titleText, shots, note) => {
    s = content('CONTENT', SD, `03 · 시연 ${n}/4`, titleText);
    // 사진 2장은 784px, 3장은 528px 폭으로 같은 영역(128~1792)에 나눠 배치
    const three = shots.length === 3, w = three ? 528 : 784, h = three ? 330 : 490, gap = three ? 568 : 880;
    const y = three ? 340 : 300, cy = y + h + 30;
    shots.forEach(([file, title, d], i) => {
      const x = 128 + i * gap;
      s.addImage({ path: path.join(IMG, 'demo', file + '.jpg'), x: P(x), y: P(y), w: P(w), h: P(h), altText: `Trady ${title} 화면` });
      s.addShape(pres.shapes.RECTANGLE, { x: P(x), y: P(y), w: P(w), h: P(h), fill: { type: 'none' }, line: { color: C.accent6, width: 1 } });
      s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: P(x), y: P(cy), w: P(44), h: P(44),
        fill: { color: C.accent1 }, line: { color: C.accent1, width: 0.75 }, color: C.background2, fontSize: 13, bold: true, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
      T(s, title, { x: x + 64, y: cy, w: w - 64, h: 44 }, { fontSize: 17, bold: true, valign: 'middle' });
      T(s, d, { x: x + 64, y: cy + 52, w: w - 64, h: 70 }, { fontSize: 14, color: C.accent4, lineSpacingMultiple: 1.2 });
    });
    notes(s, note);
  };
  demo(1, '회원가입 · 로그인', [['register', '회원가입', '아이디 · 닉네임 · 이메일 중복 확인, 거래 지역 선택'], ['login', '로그인', 'Spring Security 폼 로그인, BCrypt로 비밀번호 확인']],
    '이제 실제 화면으로 시연하겠습니다. 회원가입에서는 아이디, 닉네임, 이메일 중복을 확인하고, 로그인은 Spring Security와 BCrypt로 처리합니다.');
  demo(2, '상품 등록 · 상세', [['item-write', '상품 등록', '사진 최대 5장, 제목 · 카테고리 · 가격 · 지역 입력'], ['detail-buyer', '상품 상세', '찜(♥) · 채팅하기 · AI 추천(판매자 신뢰도 · 평균가)']],
    '상품은 사진 최대 다섯 장과 제목, 카테고리, 가격, 지역을 입력해 등록합니다. 상세 화면에서는 AI 추천을 확인하고 찜하거나 바로 채팅할 수 있습니다.');
  demo(3, '채팅 → 판매완료', [['chat', '1:1 채팅', '상품별 채팅방, 안 읽은 메시지 배지'], ['detail-sold', '판매완료', '최근 채팅 상대가 구매자로 기록 → 구매자 후기']],
    '구매자와 판매자는 상품별 채팅방에서 대화합니다. 판매자가 판매완료를 누르면 최근 채팅 상대가 구매자로 기록되고, 구매자는 후기를 남길 수 있습니다.');
  demo(4, '커뮤니티 · 고객센터 · 관리자', [['board-main', '커뮤니티', '게시판별 인기글을 한 화면에'], ['notice', '고객센터', '공지사항 · FAQ · 1:1 문의'], ['admin-main', '관리자', '미처리 문의 · 신고, 회원 현황']],
    '그 밖에 커뮤니티, 공지와 1:1 문의를 받는 고객센터, 문의와 신고를 처리하는 관리자 화면이 있습니다.');

  // ===== 19. 시스템 구성 =====
  pres.addSection({ title: S3 });
  s = content('CONTENT', S3, '04 · 시스템 구성 · ERD', '시스템 구성');
  const ox = 128, oy = 300;
  const node = (b, h3, sub, o = {}) => {
    R(s, { x: ox + b.x, y: oy + b.y, w: b.w, h: b.h }, Object.assign({ line: { color: 'D9C7CB', width: 0.75 } }, o.box || {}));
    T(s, h3, { x: ox + b.x, y: oy + b.y + (sub ? b.h / 2 - 44 : b.h / 2 - 22), w: b.w, h: 44 }, { fontSize: 15, bold: true, align: 'center', color: o.color || C.text1 });
    if (sub) T(s, sub, { x: ox + b.x, y: oy + b.y + b.h / 2 + 6, w: b.w, h: 36 }, { fontSize: 12, align: 'center', color: o.sub || C.accent4, fontFace: o.mono ? MONO : undefined });
  };
  R(s, { x: ox + 520, y: oy, w: 1144, h: 300 }, { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 }, objectName: 'ec2' });
  T(s, 'AWS EC2 · Ubuntu 24.04 · t3.small', { x: ox + 552, y: oy + 22, w: 700, h: 36 }, { fontSize: 12, bold: true, color: C.accent1 });
  node({ x: 0, y: 115, w: 300, h: 120 }, '사용자 브라우저');
  node({ x: 580, y: 90, w: 440, h: 170 }, 'Spring Boot 앱', 'Thymeleaf + REST API');
  node({ x: 1140, y: 90, w: 460, h: 170 }, 'Oracle Database Free', 'Docker 컨테이너');
  node({ x: 0, y: 410, w: 300, h: 120 }, '개발자', 'git push', { mono: true });
  node({ x: 520, y: 400, w: 760, h: 140 }, 'GitHub Actions', '빌드 → jar 업로드 → 재시작 → 헬스체크',
    { box: { fill: { color: C.text2 }, line: { color: C.text2, width: 0.75 } }, color: C.background2, sub: C.accent3 });
  const arrow = { color: THEME.colors.accent4, width: 2, endArrowType: 'triangle' };
  line(s, ox + 300, oy + 175, ox + 580, oy + 175, { line: Object.assign({}, arrow) });
  line(s, ox + 1020, oy + 175, ox + 1140, oy + 175, { line: Object.assign({}, arrow, { beginArrowType: 'triangle' }) });
  line(s, ox + 300, oy + 470, ox + 520, oy + 470, { line: Object.assign({}, arrow) });
  line(s, ox + 900, oy + 300, ox + 900, oy + 400, { line: { color: THEME.colors.accent2, width: 2, beginArrowType: 'triangle' } });
  T(s, 'HTTP :8081', { x: ox + 326, y: oy + 126, w: 200, h: 34 }, { fontFace: MONO, fontSize: 12 });
  T(s, 'JDBC', { x: ox + 1036, y: oy + 126, w: 100, h: 34 }, { fontFace: MONO, fontSize: 12 });
  T(s, 'push', { x: ox + 330, y: oy + 422, w: 180, h: 34 }, { fontFace: MONO, fontSize: 12 });
  T(s, 'SSH · SCP', { x: ox + 920, y: oy + 330, w: 300, h: 34 }, { fontFace: MONO, fontSize: 12, color: C.accent1 });
  T(s, 'DB 포트(1521)는 서버 내부(127.0.0.1)에만 열려 있어 외부에서 직접 접속할 수 없습니다', { x: 128, y: 878, w: 1664, h: 40 }, { fontSize: 14, color: C.accent4 });
  notes(s, "서버는 EC2 한 대입니다. Spring Boot 앱이 같은 서버의 Docker Oracle에 연결하고, DB 포트는 서버 내부에만 열었습니다. main에 push하면 GitHub Actions가 빌드해서 배포합니다.");

  // ===== 13. ERD =====
  s = content('CONTENT', S3, '04 · 시스템 구성 · ERD', 'ERD: 거래 도메인 중심');
  [['22', '테이블'], ['31', '외래키'], ['3', '도메인: 회원 · 거래 / 커뮤니티 / 고객센터 · 관리']].forEach(([n, l], i) => {
    const y = 300 + i * 140;
    T(s, n, { x: 128, y, w: 420, h: 70 }, { fontSize: 36, bold: true, color: C.accent1 });
    T(s, l, { x: 128, y: y + 74, w: 420, h: 60 }, { fontSize: 13, color: C.text1 });
  });
  T(s, '전체 ERD: docs/ERD.md', { x: 128, y: 740, w: 420, h: 36 }, { fontFace: MONO, fontSize: 12, color: C.accent4 });
  const ex = 612, ey = 300;
  const ent = (x, y, name, ko, hi) => {
    R(s, { x: ex + x, y: ey + y, w: 240, h: 100 }, { fill: { color: hi ? C.accent1 : C.background1 }, line: { color: C.accent1, width: 1.5 }, rectRadius: 0.08, objectName: 'erd-' + name });
    T(s, name, { x: ex + x, y: ey + y + 14, w: 240, h: 36 }, { fontFace: MONO, fontSize: 13, bold: true, align: 'center', color: hi ? C.background2 : C.text1 });
    T(s, ko, { x: ex + x, y: ey + y + 54, w: 240, h: 32 }, { fontSize: 12, align: 'center', color: hi ? C.accent3 : C.accent4 });
  };
  const L = (x1, y1, x2, y2) => line(s, ex + x1, ey + y1, ex + x2, ey + y2, { line: { color: THEME.colors.accent4, width: 1.5 } });
  L(240, 280, 440, 280); L(560, 120, 560, 230); L(680, 280, 800, 280); L(800, 50, 800, 500);
  [50, 200, 350, 500].forEach((y) => L(800, y, 920, y));
  ent(0, 230, 'USERS', '회원'); ent(440, 230, 'ITEMS', '상품', true); ent(440, 20, 'CATEGORIES', '카테고리');
  ent(920, 0, 'WISHLISTS', '찜'); ent(920, 150, 'CHAT_ROOMS', '채팅방'); ent(920, 300, 'TRADE', '거래 내역'); ent(920, 450, 'REVIEWS', '거래 후기');
  T(s, '판매 · 구매', { x: ex + 256, y: ey + 236, w: 180, h: 32 }, { fontSize: 12, color: C.accent4 });
  T(s, '자기참조\n대 → 소분류', { x: ex + 240, y: ey + 30, w: 180, h: 70 }, { fontSize: 12, color: C.accent4, align: 'right' });
  notes(s, "DB는 테이블 22개, 외래키 31개입니다. 거래 도메인에서는 상품이 회원과 카테고리를 참조하고, 찜, 채팅방, 거래 내역, 후기가 상품을 참조합니다. 거래 내역은 상품당 한 건만 기록됩니다.");

  // ===== 14. 배포 자동화 =====
  pres.addSection({ title: S4 });
  s = content('CONTENT', S4, '05 · 배포 자동화', 'push 한 번으로 배포까지');
  [['git push', 'main 브랜치'], ['빌드', 'Gradle bootJar'], ['업로드', '실행 jar만 SCP'], ['DB 설정', '접속 정보 파일 전달'],
   ['재시작', '기존 프로세스 종료 대기'], ['헬스체크', '최대 90초, 실패 시 로그']].forEach(([t, d], i) => {
    const x = 128 + i * 285, last = i === 5;
    R(s, { x, y: 300, w: 240, h: 220 }, last ? { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 } } : {});
    T(s, '0' + (i + 1), { x: x + 24, y: 324, w: 192, h: 30 }, { fontFace: MONO, fontSize: 12, bold: true, color: C.accent1 });
    T(s, t, { x: x + 24, y: 362, w: 192, h: 40 }, { fontSize: 15, bold: true });
    T(s, d, { x: x + 24, y: 410, w: 192, h: 90 }, { fontSize: 12, color: last ? C.text1 : C.accent4 });
    if (i < 5) s.addShape(pres.shapes.RIGHT_ARROW, { x: P(x + 247), y: P(398), w: P(30), h: P(24), fill: { color: C.accent2 }, line: { color: C.accent2, width: 0.75 } });
  });
  R(s, { x: 128, y: 556, w: 1664, h: 230 }, { fill: { color: C.text2 }, line: { color: C.text2, width: 0.75 }, objectName: 'setup-db' });
  T(s, 'Setup Oracle DB · 최초 1회 수동 실행', { x: 168, y: 588, w: 1584, h: 40 }, { fontSize: 15, bold: true, color: C.background2 });
  T(s, '디스크 확장 · 스왑 2GB · Docker 설치 · Oracle 컨테이너(127.0.0.1, 한국 시간) · 메모리 축소 · 백업 복원', { x: 168, y: 640, w: 1584, h: 84 }, { fontSize: 14, color: C.accent3, lineSpacingMultiple: 1.25 });
  T(s, '다시 실행해도 이미 끝난 단계는 건너뜀', { x: 168, y: 732, w: 1584, h: 36 }, { fontSize: 12, color: C.accent3 });
  T(s, '문서(README · ERD)만 바뀐 push는 배포를 건너뜀 (paths-ignore)', { x: 128, y: 812, w: 1664, h: 40 }, { fontSize: 14, color: C.accent4 });
  T(s, [{ text: '배포 후 점검  ', options: { bold: true, color: C.accent1 } },
        { text: 'Smoke Test 워크플로(수동 실행 · 읽기 전용) · 화면 · API · 로그인 · 시간대 · 권한 확인' }],
    { x: 128, y: 862, w: 1664, h: 40 }, { fontSize: 14 });
  notes(s, "main에 push하면 빌드부터 헬스체크까지 여섯 단계가 자동으로 진행됩니다. 서버 주소와 SSH 키는 GitHub Secrets로 관리하고, 값이 없으면 첫 단계에서 멈춥니다. DB 설치는 별도 워크플로로 한 번만 실행하고, 배포 뒤에는 점검 워크플로로 다시 확인합니다.");

  // ===== 15~18. 트러블슈팅 =====
  const four = (s, items) => items.forEach(([label, text], i) => {
    const x = 128 + (i % 2) * 848, y = 300 + Math.floor(i / 2) * 292, res = label === '결과';
    R(s, { x, y, w: 816, h: 272 }, res ? { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 } } : {});
    pill(s, label, { x: x + 40, y: y + 36, w: 92, h: 40 }, res ? THEME.colors.accent1 : THEME.colors.accent3, res ? C.background2 : C.accent1);
    T(s, text, { x: x + 40, y: y + 92, w: 736, h: 150 }, { fontSize: 14, lineSpacingMultiple: 1.2 });
  });
  s = content('CONTENT', S4, '05 · 트러블슈팅 1/6', '외부 DB에 접속할 수 없는 서버');
  four(s, [['문제', '새 EC2 서버에서 기존 개발 DB(외부 Oracle 서버)로 접속하면 No route to host'],
    ['원인', '기존 DB 서버가 외부 네트워크에서는 접근할 수 없는 환경'],
    ['해결', 'EC2에 Docker로 Oracle Database Free를 띄우고 백업 데이터를 복원, 1521 포트는 127.0.0.1에만 바인딩'],
    ['결과', '별도 클라우드 DB 가입 없이 서버 한 대에서 앱과 DB를 운영하고, DB는 외부에 노출되지 않음']]);
  notes(s, "첫 번째는 개발 때 쓰던 외부 Oracle에 새 서버에서 접속할 수 없었던 문제입니다. EC2 안에 Docker로 Oracle을 띄우고 기존 백업을 복원했습니다.");

  s = content('CONTENT', S4, '05 · 트러블슈팅 2/6', '2GB 서버에서 Oracle + 앱 실행');
  [['Oracle SGA 설정', '512MB', '기본 1.5GB에서 축소'], ['Oracle 메모리 사용', '약 880MB', '기존 약 1.2GB (로컬 측정)'], ['앱 메모리 사용', '약 320MB', '+ 스왑 2GB로 여유 확보']].forEach(([l, n, d], i) => {
    const x = 128 + i * 565;
    R(s, { x, y: 300, w: 533, h: 250 }, { objectName: 'mem-' + i });
    T(s, l, { x: x + 40, y: 336, w: 453, h: 32 }, { fontSize: 12, bold: true, color: C.accent1 });
    T(s, n, { x: x + 40, y: 380, w: 453, h: 80 }, { fontSize: 36, bold: true });
    T(s, d, { x: x + 40, y: 472, w: 453, h: 40 }, { fontSize: 12, color: C.accent4 });
  });
  [['원인', 'Oracle 기본 설정(SGA 1.5GB)으로는 t3.small(2GB)에서 앱과 함께 실행하기에 메모리가 부족'],
   ['결과', '축소한 설정으로 데이터 복원 오류 0건, API 반복 요청 120회 모두 정상 응답 (로컬 검증)']].forEach(([label, text], i) => {
    const x = 128 + i * 848, res = label === '결과';
    R(s, { x, y: 582, w: 816, h: 250 }, res ? { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 } } : {});
    pill(s, label, { x: x + 40, y: 618, w: 92, h: 40 }, res ? THEME.colors.accent1 : THEME.colors.accent3, res ? C.background2 : C.accent1);
    T(s, text, { x: x + 40, y: 678, w: 736, h: 130 }, { fontSize: 14, lineSpacingMultiple: 1.3 });
  });
  notes(s, "두 번째는 메모리입니다. 서버 메모리는 2GB인데 Oracle 기본 설정은 SGA만 1.5GB입니다. 로컬에서 먼저 재 보고 SGA를 512MB로 줄이고 스왑 2GB를 더했더니, Oracle 사용량이 약 880MB로 줄었습니다. 서버를 키우지 않고 비용을 그대로 유지했습니다.");

  s = content('CONTENT', S4, '05 · 트러블슈팅 3/6', '백업 복원 시 본문이 사라진 이유');
  four(s, [['문제', '기존 DB 백업 파일을 새 DB에 넣자 NOT NULL 제약 5개가 실패'],
    ['원인', 'SQL Developer의 INSERT 형식 내보내기는 CLOB 컬럼(게시글 본문 · 상품 설명)을 아예 제외'],
    ['해결', '누락된 본문은 안내 문구로 채운 뒤 제약 적용, 스키마 이름 · 테이블스페이스 옵션을 뺀 복원 스크립트로 정리'],
    ['결과', '테이블 22개 · 제약조건 전체 · 데이터 436행을 오류 없이 복원']]);
  notes(s, "세 번째로, 기존 DB 백업을 복원하자 NOT NULL 제약 다섯 개가 실패했습니다. SQL Developer 내보내기가 CLOB 본문 컬럼을 빼고 저장했기 때문입니다. 빠진 본문을 채운 뒤 제약을 적용해 데이터 436행을 오류 없이 복원했습니다.");

  s = content('CONTENT', S4, '05 · 트러블슈팅 4/6', '배포한 서버에서만 로그인이 안 된 이유');
  four(s, [['문제', '메인 페이지는 정상(헬스체크 통과)인데 로그인 · 회원가입만 Invalid bound statement 오류로 실패'],
    ['원인', '회원 SQL 파일(MemberMapper.xml)이 src/main/java 아래에 있어 Gradle로 만든 jar에 포함되지 않음'],
    ['해결', '다른 SQL 파일과 같은 src/main/resources/mapper로 옮기고, jar 안에 들어갔는지 확인'],
    ['결과', '로그인 · 회원가입 정상 동작, 배포 후 로그인까지 확인하는 점검 워크플로 추가']]);
  notes(s, "네 번째는 배포한 서버에서만 로그인이 안 된 문제입니다. 메인 페이지는 정상이라 헬스체크도 통과했는데, 로그인과 회원가입만 오류가 났습니다. 회원 SQL 파일이 Java 소스 폴더에 있어서 빌드된 jar에 빠진 것이 원인이었고, 다른 SQL 파일과 같은 위치로 옮겨 해결했습니다.");

  s = content('CONTENT', S4, '05 · 트러블슈팅 5/6', '채팅 시간이 9시간 어긋난 이유');
  four(s, [['문제', "채팅 시간이 9시간 늦게 보이고, 방금 올린 상품이 '-417분 전'처럼 음수로 표시"],
    ['원인', 'DB와 기존 데이터는 한국 시간인데 서버의 Java 앱은 UTC로 실행되어 같은 시각을 다르게 해석'],
    ['해결', '배포 스크립트에서 앱을 TZ=Asia/Seoul로 실행해 DB와 시간대를 맞춤'],
    ['결과', "채팅 시간 · 'n분 전' 표시 정상, 점검 워크플로에서 앱 시간대도 함께 확인"]]);
  notes(s, "다섯 번째는 시간 문제입니다. DB는 한국 시간인데 서버의 Java 앱은 UTC로 돌아서 채팅 시간이 9시간 어긋났습니다. 배포할 때 앱을 한국 시간대로 실행하도록 바꿨습니다.");

  s = content('CONTENT', S4, '05 · 트러블슈팅 6/6', "회원가입 '네트워크 오류'의 진짜 원인");
  four(s, [['문제', "회원가입 완료를 누르면 '네트워크 오류'만 뜨고, 로그인 화면의 회원가입 링크는 404"],
    ['원인', 'DB는 휴대폰 번호 중복을 막는데(유니크 제약) 가입 화면에는 휴대폰 중복확인이 없어 저장 단계에서 서버 오류'],
    ['해결', '서버 로그로 원인 확인 → 저장 전에 닉네임 · 이메일 · 휴대폰 중복을 서버에서 다시 확인, 링크 주소 수정'],
    ['결과', "겹치면 '이미 가입된 휴대폰 번호입니다'로 안내, 새 번호는 가입 · 로그인까지 정상"]]);
  notes(s, "마지막은 회원가입 오류입니다. 화면에는 '네트워크 오류'만 떠서 원인을 알 수 없었는데, 서버 로그를 보니 이미 가입된 휴대폰 번호로 저장하다가 DB 제약에 걸린 것이었습니다. 저장하기 전에 서버에서 중복을 다시 확인하고, 어떤 값이 겹쳤는지 화면에 알려 주도록 고쳤습니다.");

  // ===== 숨은 기능 점검 (보안) =====
  s = content('CONTENT', S4, '05 · 숨은 기능 점검', '눈에 잘 안 띄는 곳까지 직접 점검');
  T(s, '어떻게 점검했나', { x: 128, y: 310, w: 600, h: 40 }, { fontSize: 17, bold: true, color: C.accent1 });
  T(s, [
    { text: '4가지 로그인 상태로 화면 90개 자동 점검', options: { bullet: true, breakLine: true } },
    { text: '남의 상품 · 글 · 채팅 수정 요청 보내 보기', options: { bullet: true, breakLine: true } },
    { text: '제목에 HTML · 긴 한글 넣어 보기', options: { bullet: true } }],
    { x: 128, y: 366, w: 600, h: 200 }, { fontSize: 14, paraSpaceAfter: 10 });
  R(s, { x: 128, y: 650, w: 600, h: 284 }, { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 }, objectName: 'sec-lesson' });
  T(s, '버튼이 화면에 없어도 주소로 직접 요청하면 열려 있었다 → 권한은 서버에서 확인', { x: 164, y: 670, w: 528, h: 244 }, { fontSize: 16, bold: true, lineSpacingMultiple: 1.3, valign: 'middle' });
  {
    const bad = (t) => ({ text: t, options: { color: C.accent2, bold: true } });
    const th = (t) => ({ text: t, options: { bold: true, color: C.accent1, fill: { color: C.accent3 } } });
    s.addTable([
      [th('발견한 문제'), th('수정 전'), th('수정 후')],
      ['관리자 화면 · API 접근', bad('누구나 열림'), '관리자만'],
      ['남의 상품 수정 · 삭제', bad('가능'), '거절'],
      ['채팅방 위조로 판매완료', bad('가능'), '거절'],
      ['제목 · 후기 속 스크립트', bad('실행됨'), '글자로 표시'],
      ['신고 · 이의신청 관리', bad('서버 오류'), '정상'],
      ['상품 수정 화면', bad('빈 화면'), '정상'],
      ['계정 설정 중복 값 저장', bad('서버 오류'), '안내 문구'],
      ['긴 한글 제목 · 댓글', bad('서버 오류'), '안내 문구'],
      ['거래내역 링크 · 통계', bad('잘못 표시'), '정상'],
      ['사진 업로드 (배포 서버)', bad('서버 오류'), '정상'],
      [{ text: '결과', options: { bold: true } }, bad('10건'), { text: '모두 해결', options: { bold: true, color: C.accent1 } }],
    ], { x: P(800), y: P(310), w: P(992), colW: [P(452), P(270), P(270)], rowH: P(52),
      fontSize: 14, color: C.text1, fill: { color: C.background1 }, border: { type: 'solid', pt: 0.75, color: THEME.colors.accent6 },
      valign: 'middle', margin: [0, 0.15, 0, 0.15] });
  }
  notes(s, "배포 뒤에는 잘 안 보이는 기능까지 점검했습니다. 네 가지 로그인 상태로 화면 90개를 돌고 남의 데이터를 고치는 요청도 보내 봤더니, 일반 회원에게 관리자 화면이 열리고 남의 상품을 수정하거나 판매완료시킬 수 있었습니다. 서버에서 권한을 확인하도록 고쳤고, 한글 제목이 DB 칸을 넘치던 오류와 배포 서버에서 사진 업로드가 실패하던 문제도 함께 잡았습니다.");

  // ===== 최적화 =====
  s = content('CONTENT', S4, '05 · 최적화', '서버를 키우지 않고 가볍게');
  [['공통 JavaScript', '-74%', '42.9KB → 11.2KB (gzip 압축)'], ['상품 목록 데이터', '-77%', '63KB → 14.6KB (로컬 측정)'], ['다른 탭을 볼 때 요청', '0회', '알림 · 채팅 자동 갱신 일시 중지']].forEach(([l, n, d], i) => {
    const x = 128 + i * 565;
    R(s, { x, y: 300, w: 533, h: 250 }, { objectName: 'opt-' + i });
    T(s, l, { x: x + 40, y: 336, w: 453, h: 32 }, { fontSize: 12, bold: true, color: C.accent1 });
    T(s, n, { x: x + 40, y: 380, w: 453, h: 80 }, { fontSize: 36, bold: true });
    T(s, d, { x: x + 40, y: 472, w: 453, h: 40 }, { fontSize: 12, color: C.accent4 });
  });
  [['방법', 'HTML · CSS · JS · JSON 응답 압축, 배포 환경 템플릿 캐시, 보이지 않는 탭에서는 자동 갱신 중지'],
   ['결과', '설정 변경만으로 전송량 최대 77% 감소, 채팅 목록 중복 조회 약 절반으로 감소']].forEach(([label, text], i) => {
    const x = 128 + i * 848, res = label === '결과';
    R(s, { x, y: 582, w: 816, h: 250 }, res ? { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 } } : {});
    pill(s, label, { x: x + 40, y: 618, w: 92, h: 40 }, res ? THEME.colors.accent1 : THEME.colors.accent3, res ? C.background2 : C.accent1);
    T(s, text, { x: x + 40, y: 678, w: 736, h: 130 }, { fontSize: 14, lineSpacingMultiple: 1.3 });
  });
  notes(s, "성능도 손봤습니다. 응답을 gzip으로 압축해 전송량을 최대 77% 줄였고, 다른 탭을 보고 있을 때는 알림과 채팅 자동 갱신을 멈췄습니다. 서버를 키우지 않고 설정만으로 얻은 결과입니다.");

  // ===== 28. 배포 후 점검 =====
  s = content('CONTENT', S4, '05 · 배포 후 점검', '고친 뒤에는 실제 서버를 점검으로 확인');
  T(s, '읽기 전용 점검 워크플로 (Smoke Test)', { x: 128, y: 310, w: 600, h: 40 }, { fontSize: 17, bold: true, color: C.accent1 });
  T(s, [
    { text: 'Actions 탭에서 버튼 한 번, 1분 안에 결과', options: { bullet: true, breakLine: true } },
    { text: 'DB에 쓰지 않음: 조회, 없는 아이디 로그인, 권한 거절 확인만', options: { bullet: true, breakLine: true } },
    { text: '최근 서버 오류 로그도 함께 출력', options: { bullet: true } }],
    { x: 128, y: 366, w: 600, h: 200 }, { fontSize: 14, paraSpaceAfter: 10 });
  R(s, { x: 128, y: 610, w: 600, h: 190 }, { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 }, objectName: 'smoke-lesson' });
  T(s, '메인 페이지 200만 보는 헬스체크로는 로그인 고장을 잡지 못했다', { x: 164, y: 630, w: 528, h: 150 }, { fontSize: 16, bold: true, lineSpacingMultiple: 1.3, valign: 'middle' });
  const bad = (t) => ({ text: t, options: { color: C.accent2, bold: true } });
  const th = (t) => ({ text: t, options: { bold: true, color: C.accent1, fill: { color: C.accent3 } } });
  s.addTable([
    [th('점검 항목'), th('수정 전'), th('수정 후')],
    ['주요 화면 · API 10개', '200', '200'],
    ['로그인 화면 회원가입 링크', bad('404'), '200'],
    ['로그인 쿼리 파일 (jar)', bad('없음'), '있음'],
    ['없는 아이디로 로그인 시도', bad('서버 오류'), '정상 거절'],
    ['앱 시간대', bad('UTC'), '한국 시간'],
    ['관리자 API · 상품 삭제 권한', bad('열림'), '차단'],
    [{ text: '결과', options: { bold: true } }, bad('5건 실패'), { text: '전체 통과', options: { bold: true, color: C.accent1 } }],
  ], { x: P(800), y: P(310), w: P(992), colW: [P(452), P(270), P(270)], rowH: P(70),
    fontSize: 14, color: C.text1, fill: { color: C.background1 }, border: { type: 'solid', pt: 0.75, color: THEME.colors.accent6 },
    valign: 'middle', margin: [0, 0.15, 0, 0.15] });
  notes(s, "고친 뒤에는 읽기 전용 점검 워크플로로 실제 서버를 확인했습니다. 화면 응답만 보면 수정 전에도 정상이었지만, 로그인 · 시간대 · 권한까지 보면 수정 전 버전은 다섯 항목이 실패하고 수정 후에는 전부 통과합니다. DB에 쓰지 않아 운영 중에도 안전합니다.");

  // ===== 19. 회고 =====
  pres.addSection({ title: S5 });
  s = content('CONTENT_TINT', S5, '06 · 회고', '배운 점');
  [['01', '공통 구조부터', 'header · footer를 fragment로 분리해 두니, 페이지가 늘어도 수정은 한 곳에서 끝났다'],
   ['02', '배포는 확인까지', '메인 페이지가 열린다고 끝이 아니라, 로그인 같은 핵심 기능까지 점검해야 배포가 끝난다'],
   ['03', '재고 나서 줄이기', '2GB라는 제약 앞에서 감이 아니라 실제 사용량을 측정하고 설정을 조정했다']].forEach(([n, t, d], i) => {
    const x = 128 + i * 565;
    R(s, { x, y: 300, w: 533, h: 330 }, { line: { color: 'E2CFD4', width: 0.75 }, objectName: 'retro-' + n });
    T(s, n, { x: x + 40, y: 336, w: 200, h: 50 }, { fontFace: MONO, fontSize: 22, bold: true, color: C.accent1 });
    T(s, t, { x: x + 40, y: 400, w: 453, h: 44 }, { fontSize: 17, bold: true });
    T(s, d, { x: x + 40, y: 456, w: 453, h: 150 }, { fontSize: 14, lineSpacingMultiple: 1.3 });
  });
  R(s, { x: 128, y: 670, w: 1664, h: 170 }, { fill: { color: C.text2 }, line: { color: C.text2, width: 0.75 }, objectName: 'next-goal' });
  T(s, '다음 목표', { x: 168, y: 702, w: 600, h: 32 }, { fontSize: 12, bold: true, color: C.accent3, charSpacing: 2 });
  T(s, '업로드 이미지 외부 저장소(S3) 분리 · 배포 직후 점검 자동 실행 · 휴대폰 번호 중복확인 버튼 추가', { x: 168, y: 746, w: 1584, h: 60 }, { fontSize: 15, color: C.background2 });
  notes(s, "세 가지를 배웠습니다. 공통 구조를 먼저 잡으면 유지보수가 쉽고, 메인 페이지가 열린다고 끝이 아니라 로그인 같은 핵심 기능까지 점검해야 배포가 끝나며, 제한된 자원에서는 먼저 측정하고 조정하는 것이 효과적이었습니다. 다음 목표는 업로드 이미지를 외부 저장소로 분리하고, 배포가 끝나면 점검이 자동으로 돌도록 만드는 것입니다.");

  // ===== 20. 마무리 =====
  s = pres.addSlide({ masterName: 'TITLE', sectionTitle: S5 });
  s.addText('감사합니다', { placeholder: 'title' });
  s.addText([{ text: 'Q & A', options: { bold: true, color: C.accent2 } }], { placeholder: 'subtitle' });
  s.addText([{ text: 'github.com/mb8019/trady-personal', options: { fontFace: MONO } }], { placeholder: 'byline' });
  notes(s, "들어 주셔서 감사합니다. 질문 받겠습니다.");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('written', OUT);
})().catch((e) => { console.error(e); process.exit(1); });
