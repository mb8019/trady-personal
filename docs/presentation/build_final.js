// Trady 기말 발표 PPT 생성 (pptxgenjs, 16:9 와이드 13.333" x 7.5")
// 사이트 소개와 기능 설명만 담는다 (배포 · 트러블슈팅 · 시스템 구성은 중간 발표 build.js에 있음)
// 좌표는 1920x1080 px 기준으로 쓰고 P()로 인치 변환 (144px = 1in), 글자 크기는 pt
// 사용: node build_final.js <apply_theme.js 경로> [출력 pptx 경로]
const path = require('path');
const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const Fi = require('react-icons/fi');
const { applyTheme } = require(process.argv[2]);

const OUT = process.argv[3] || path.join(__dirname, 'Trady_final.pptx');
const IMG = path.join(__dirname, 'img', 'final');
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
const SITE = 'http://13.124.101.139:8081';

async function icon(Comp, hex) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: '#' + hex, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return 'image/png;base64,' + buf.toString('base64');
}

(async () => {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = 'Trady 기말 발표';
  pres.author = '공민배';
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  // ---------- 레이아웃 ----------
  const footer = (color) => ({ text: { text: 'Trady · 기말 발표', options: {
    x: P(128), y: P(982), w: P(800), h: P(34), fontSize: 12, color, margin: 0, valign: 'middle' } } });
  const eyebrow = (color) => ({ placeholder: { options: {
    name: 'eyebrow', type: 'body', x: P(128), y: P(128), w: P(1664), h: P(34),
    fontSize: 14, bold: true, color, charSpacing: 2, margin: 0, valign: 'middle', align: 'left' }, text: '' } });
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
        fontSize: 24, color: C.background2, margin: 0, valign: 'top', align: 'left' }, text: '' } },
      { placeholder: { options: { name: 'byline', type: 'body', x: P(128), y: P(660), w: P(1080), h: P(110),
        fontSize: 17, color: C.accent3, margin: 0, valign: 'top', align: 'left', lineSpacingMultiple: 1.3 }, text: '' } },
    ],
  });

  // ---------- 그리기 도우미 ----------
  const T = (s, text, b, o = {}) => s.addText(text, Object.assign({
    x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), margin: 0, isTextBox: true, valign: 'top',
    fontSize: 15, color: C.text1 }, o));
  const R = (s, b, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, Object.assign({
    x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), rectRadius: 0.14,
    fill: { color: C.background1 }, line: { color: C.accent6, width: 0.75 } }, o));
  const pill = (s, text, b, fill, color, o = {}) => s.addText(text, Object.assign({
    shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: P(b.h / 2), x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h),
    fill: { color: fill }, line: { color: fill, width: 0.75 }, color, fontSize: 13, bold: true,
    align: 'center', valign: 'middle', margin: 0, isTextBox: true }, o));
  const num = (s, n, x, y, d, fill) => s.addText(String(n), { shape: pres.shapes.OVAL, x: P(x), y: P(y), w: P(d), h: P(d),
    fill: { color: fill || C.accent1 }, line: { color: fill || C.accent1, width: 0.75 }, color: C.background2,
    fontSize: 14, bold: true, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  // 화면 사진 + 테두리 (상자 비율은 사진 비율에 맞춰 둔다)
  const shot = (s, file, b, alt) => {
    s.addImage({ path: path.join(IMG, file + '.jpg'), x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), altText: alt });
    s.addShape(pres.shapes.RECTANGLE, { x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), fill: { type: 'none' }, line: { color: C.accent6, width: 1 } });
  };
  // 오른쪽(또는 왼쪽) 설명 목록: [제목, 설명, 설명 높이(px)]
  const points = (s, items, x, y, w, gap = 20) => {
    let cy = y;
    items.forEach(([h, p, ph = 90]) => {
      T(s, h, { x, y: cy, w, h: 40 }, { fontSize: 18, bold: true, color: C.accent1 });
      T(s, p, { x, y: cy + 46, w, h: ph }, { fontSize: 15, lineSpacingMultiple: 1.2 });
      cy += 46 + ph + gap;
    });
  };
  const notes = (s, t) => s.addNotes(t);
  const content = (master, section, eyebrowText, titleText) => {
    const s = pres.addSlide({ masterName: master, sectionTitle: section });
    s.addText(eyebrowText, { placeholder: 'eyebrow' });
    s.addText(titleText, { placeholder: 'title' });
    return s;
  };
  const arrowR = (s, x, y) => s.addShape(pres.shapes.RIGHT_ARROW, { x: P(x), y: P(y), w: P(28), h: P(24),
    fill: { color: C.accent2 }, line: { color: C.accent2, width: 0.75 } });

  const ic = {};
  for (const [k, comp] of Object.entries({ search: Fi.FiSearch, zap: Fi.FiZap, chat: Fi.FiMessageCircle,
    check: Fi.FiCheckCircle, user: Fi.FiUser, users: Fi.FiUsers, help: Fi.FiHelpCircle, settings: Fi.FiSettings,
    shield: Fi.FiShield, tag: Fi.FiTag, file: Fi.FiFileText })) {
    ic[k] = await icon(comp, THEME.colors.accent1);
  }
  const I = (s, k, x, y, size) => s.addImage({ data: ic[k], x: P(x), y: P(y), w: P(size), h: P(size) });

  const S1 = '사이트 소개', S2 = '주요 기능', SD = '시연', S3 = '마무리';
  let s;

  // ===== 1. 표지 =====
  pres.addSection({ title: S1 });
  s = pres.addSlide({ masterName: 'TITLE', sectionTitle: S1 });
  pill(s, '기말 발표', { x: 128, y: 290, w: 220, h: 54 }, THEME.colors.accent5, C.accent3, { fontSize: 14, objectName: 'cover-pill' });
  s.addText([{ text: 'Tra' }, { text: 'dy', options: { color: C.accent2 } }], { placeholder: 'title' });
  s.addText('믿을 수 있는 지역 기반 중고거래 플랫폼', { placeholder: 'subtitle' });
  s.addText('발표자 공민배\n시연 사이트 ' + SITE, { placeholder: 'byline' });
  notes(s, '안녕하세요, 공민배입니다. 지역 기반 중고거래 사이트 Trady를 소개하겠습니다. 오늘은 사이트가 어떤 곳인지와 주요 기능을 중심으로 말씀드리겠습니다.');

  // ===== 2. 목차 =====
  s = content('CONTENT', S1, 'AGENDA', '목차');
  [['01', '사이트 소개', 'Trady는 어떤 사이트인가\n왜 Trady를 써야 할까\n당근과 비교'],
   ['02', '주요 기능', '상품 찾기 · 등록 · AI 추천\n채팅 · 판매완료 · 거래 후기\n마이페이지 · 커뮤니티\n고객센터 · 관리자 · 휴대폰 화면'],
   ['03', '시연 · 마무리', '실제 사이트 시연\n정리\n질의응답']].forEach(([n, t, d], i) => {
    const x = 128 + i * 565;
    R(s, { x, y: 310, w: 533, h: 470 }, { objectName: 'agenda-' + n });
    T(s, n, { x: x + 44, y: 350, w: 200, h: 50 }, { fontFace: MONO, fontSize: 28, bold: true, color: C.accent1 });
    T(s, t, { x: x + 44, y: 420, w: 445, h: 50 }, { fontSize: 24, bold: true });
    T(s, d, { x: x + 44, y: 494, w: 445, h: 250 }, { fontSize: 16, color: C.accent4, lineSpacingMultiple: 1.45 });
  });
  notes(s, '먼저 Trady가 어떤 사이트이고 당근과 무엇이 다른지 말씀드리고, 주요 기능을 화면으로 설명한 뒤, 실제 사이트로 시연하고 마무리하겠습니다.');

  // ===== 3. Trady는 =====
  s = content('CONTENT', S1, '01 · 사이트 소개', '동네 이웃과 믿고 거래하는 중고거래 사이트');
  shot(s, 'home', { x: 128, y: 300, w: 960, h: 600 }, 'Trady 메인 화면: 헤더, 배너, 실시간 인기 상품 카드');
  T(s, '상품 등록부터 거래 후기까지\n거래의 모든 과정이 한 사이트에서 이어집니다.', { x: 1152, y: 300, w: 640, h: 100 }, { fontSize: 17, bold: true, lineSpacingMultiple: 1.3 });
  [['상품 등록', '사진 · 가격 · 동네를 입력'], ['찾기 · 찜', '카테고리 · 가격 · 검색으로 찾고 ♥로 저장'], ['1:1 채팅', '판매자와 바로 대화'],
   ['판매완료', '구매자와 거래 내역이 자동으로 기록'], ['거래 후기', '별점으로 서로 평가']].forEach(([t, d], i) => {
    const y = 438 + i * 92;
    num(s, i + 1, 1152, y + 4, 52, i === 4 ? C.accent2 : C.accent1);
    T(s, t, { x: 1228, y, w: 564, h: 34 }, { fontSize: 17, bold: true });
    T(s, d, { x: 1228, y: y + 38, w: 564, h: 32 }, { fontSize: 14, color: C.accent4 });
  });
  notes(s, 'Trady는 같은 동네 이웃끼리 중고 물품을 사고파는 사이트입니다. 상품 등록, 찾기와 찜, 1:1 채팅, 판매완료, 거래 후기까지 거래의 모든 과정이 한 사이트 안에서 이어집니다.');

  // ===== 4. 왜 Trady인가 =====
  s = content('CONTENT', S1, '01 · 사이트 소개', '왜 Trady를 써야 할까?');
  [['shield', '“이 판매자,\n믿어도 될까?”', '판매자 신뢰도 안내', '가입 기간 · 거래 완료 수를 보고 상품 화면에서 바로 알려 줌'],
   ['tag', '“이 가격,\n적당한 걸까?”', '평균가 대비 가격', '비슷한 상품 평균보다 몇 % 싼지 · 비싼지 숫자로 표시'],
   ['zap', '“얼마에 올려야\n팔릴까?”', '판매자 가격 조언', '평균보다 비싸게 올리면 조금 낮추라고 알려 줌'],
   ['file', '“거래 기록 챙기기\n번거로워”', '자동 거래 기록', '판매완료만 누르면 구매자 · 거래 내역 기록, 후기로 연결']].forEach(([k, q, t, d], i) => {
    const x = 128 + i * 424;
    R(s, { x, y: 300, w: 392, h: 500 }, { objectName: 'why-' + i });
    R(s, { x: x + 20, y: 320, w: 352, h: 150 }, { fill: { color: C.accent3 }, line: { color: C.accent3, width: 0.75 }, rectRadius: 0.1 });
    T(s, q, { x: x + 20, y: 320, w: 352, h: 150 }, { fontSize: 19, bold: true, color: C.accent1, align: 'center', valign: 'middle', lineSpacingMultiple: 1.2 });
    s.addShape(pres.shapes.DOWN_ARROW, { x: P(x + 182), y: P(486), w: P(28), h: P(26), fill: { color: C.accent2 }, line: { color: C.accent2, width: 0.75 } });
    I(s, k, x + 40, 534, 40);
    T(s, t, { x: x + 40, y: 586, w: 320, h: 40 }, { fontSize: 18, bold: true });
    T(s, d, { x: x + 40, y: 636, w: 320, h: 150 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.25 });
  });
  pill(s, '이런 분께 좋아요', { x: 128, y: 836, w: 230, h: 50 }, THEME.colors.accent1, C.background2, { fontSize: 14 });
  T(s, '중고거래가 처음인 분 · 시세를 잘 모르는 분 · PC로 편하게 거래하고 싶은 분', { x: 384, y: 836, w: 1408, h: 50 }, { fontSize: 17, valign: 'middle' });
  notes(s, '중고거래를 할 때 보통 이런 고민을 합니다. 이 판매자를 믿어도 될지, 이 가격이 적당한지, 얼마에 올려야 팔릴지, 그리고 거래 기록을 챙기는 것도 번거롭습니다. Trady는 이 네 가지를 판매자 신뢰도 안내, 평균가 대비 가격, 판매자 가격 조언, 자동 거래 기록으로 해결합니다. 그래서 중고거래가 처음이거나 시세를 잘 모르는 분께 특히 도움이 됩니다.');

  // ===== 5. 당근과 비교 =====
  s = content('CONTENT', S1, '01 · 사이트 소개', '당근과 뭐가 다를까?');
  pill(s, '같은 점', { x: 128, y: 290, w: 150, h: 46 }, THEME.colors.accent4, C.background2, { fontSize: 14 });
  T(s, '동네 기반 거래 · 1:1 채팅 · 거래 후기 · 동네 커뮤니티 · 신고', { x: 300, y: 290, w: 1492, h: 46 }, { fontSize: 16, valign: 'middle' });
  const head = (t) => ({ text: t, options: { bold: true, color: C.accent1, fill: { color: C.accent3 } } });
  const k = (t) => ({ text: t, options: { bold: true } });
  const tr = (t) => ({ text: t, options: { bold: true, color: C.accent1 } });
  s.addTable([
    [head('다른 점'), head('당근'), head('Trady')],
    [k('가격 정보'), '글 쓸 때 사진을 찍으면 AI가 예상 가격 추천 (판매자용)',
      tr('상품을 열면 구매자 · 판매자 모두에게 평균보다 몇 % 싼지 · 비싼지 표시')],
    [k('판매자 확인'), '매너온도 · 거래 후기를 보고 이용자가 직접 판단',
      tr("'가입 11일째', '거래 기록 없이 평균보다 쌈'처럼 이유를 문장으로 경고")],
    [k('판단 기준'), '매너온도는 여러 활동을 종합한 하나의 점수',
      tr('가입 30일 · 거래 3건 · 평균 ±15%처럼 기준이 정해져 있고 근거가 보임')],
    [k('서비스 범위'), '중고거래 · 동네생활 · 알바 · 부동산 · 중고차 · 동네 가게',
      tr('중고거래와 동네 커뮤니티에 집중해 메뉴가 단순')],
    [k('이용 환경'), '앱 중심, PC 웹은 앱보다 쓸 수 있는 기능이 적음',
      tr('브라우저 하나로 가입부터 후기까지, PC · 휴대폰 모두')],
  ], { x: P(128), y: P(356), w: P(1664), colW: [P(240), P(712), P(712)], rowH: [P(52), P(86), P(86), P(86), P(86), P(86)],
    fontSize: 14, color: C.text1, fill: { color: C.background1 }, border: { type: 'solid', pt: 0.75, color: THEME.colors.accent6 },
    valign: 'middle', margin: [0, 0.14, 0, 0.14] });
  R(s, { x: 128, y: 856, w: 1664, h: 62 }, { fill: { color: C.accent3 }, line: { color: C.accent3, width: 0.75 }, rectRadius: 0.08, objectName: 'daangn-strength' });
  T(s, [{ text: '당근이 앞서는 점   ', options: { bold: true, color: C.accent1 } },
        { text: '이용자 · 데이터 규모, 당근페이, 채팅 사기 패턴 감지, GPS 동네 인증 → Trady가 앞으로 채울 부분' }],
    { x: 156, y: 856, w: 1608, h: 62 }, { fontSize: 14, valign: 'middle' });
  T(s, '당근 기능은 당근 보도자료 · 앱스토어 소개 · 공식 안내 기준 (2026년 11월 확인)', { x: 128, y: 928, w: 1664, h: 28 }, { fontSize: 12, color: C.accent4 });
  notes(s, '가장 많이 쓰는 당근과 비교해 보겠습니다. 동네 기반 거래, 채팅, 후기, 커뮤니티, 신고는 같습니다. 다른 점은 다섯 가지입니다. 첫째, 당근의 AI 가격 추천은 판매자가 글을 쓸 때 쓰는 기능이지만, Trady는 상품을 여는 순간 구매자에게도 평균보다 몇 퍼센트 싼지 보여 줍니다. 둘째, 당근은 매너온도를 보고 이용자가 판단해야 하지만, Trady는 가입 11일째처럼 이유를 문장으로 바로 경고합니다. 셋째, 그 기준이 정해져 있어 왜 경고했는지 설명할 수 있습니다. 넷째, 당근은 알바, 부동산, 중고차까지 넓어졌지만 Trady는 중고거래와 동네 커뮤니티에 집중해 단순합니다. 다섯째, 앱 없이 브라우저 하나로 모든 기능을 쓸 수 있습니다. 반대로 이용자 규모, 당근페이, 채팅 사기 감지, 위치 인증은 당근이 앞서 있어서 Trady가 앞으로 채울 부분입니다.');

  // ===== 6. 주요 기능 한눈에 =====
  pres.addSection({ title: S2 });
  s = content('STATEMENT', S2, '02 · 주요 기능', '주요 기능 한눈에');
  [['search', '상품 찾기 · 등록', '카테고리 · 가격 · 동네 필터, 사진 최대 5장'], ['zap', 'AI 추천', '판매자 신뢰도, 평균가 대비 가격, 가격 조언'],
   ['chat', '1:1 채팅 · 알림', '상품별 채팅방, 새 메시지 · 후기 알림'], ['check', '판매완료 · 후기', '구매자 자동 기록, 별점 후기'],
   ['user', '마이페이지', '내 거래를 한 화면에, AI 거래 분석'], ['users', '커뮤니티', '게시판 5개, 동네질문 · 나눔'],
   ['help', '고객센터 · 신고', '공지 · FAQ · 1:1 문의, 판매글 · 사용자 신고'], ['settings', '관리자', '회원 제재, 신고 처리, 금지어 관리']].forEach(([k, t, d], i) => {
    const x = 128 + (i % 4) * 424, y = 300 + Math.floor(i / 4) * 300;
    R(s, { x, y, w: 392, h: 270 }, { line: { color: C.background1, width: 0.75 }, objectName: 'feature-' + i });
    I(s, k, x + 32, y + 32, 44);
    T(s, t, { x: x + 32, y: y + 96, w: 328, h: 40 }, { fontSize: 18, bold: true });
    T(s, d, { x: x + 32, y: y + 146, w: 328, h: 100 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  notes(s, '주요 기능은 이렇게 여덟 가지입니다. 상품 찾기와 등록, AI 추천, 채팅과 알림, 판매완료와 후기, 마이페이지, 커뮤니티, 고객센터, 관리자 순서로 화면과 함께 보여 드리겠습니다.');

  // ===== 7. 메인 페이지 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '메인 페이지');
  shot(s, 'home', { x: 128, y: 300, w: 960, h: 600 }, 'Trady 메인 화면');
  points(s, [['실시간 인기 상품', '조회수와 찜 수를 더해 가장 인기 있는 상품 5개'], ['커뮤니티 인기글', '자유게시판에서 많이 본 글 4개'],
    ['바로가기', '헤더의 카테고리 메뉴 · 검색 · 인기 검색어, 상품 올리기 버튼']], 1152, 310, 640, 40);
  notes(s, '메인 페이지에서는 지금 인기 있는 상품과 글을 바로 볼 수 있습니다. 인기 상품은 조회수와 찜 수를 더해 상위 다섯 개를, 커뮤니티는 많이 본 글 네 개를 보여 줍니다. 헤더에서는 카테고리 메뉴, 검색, 인기 검색어로 바로 이동할 수 있습니다.');

  // ===== 8. 상품 찾기 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '상품 찾기: 원하는 조건만 골라 보기');
  points(s, [['2단계 카테고리', '대분류 → 소분류, 헤더 메뉴와 목록 왼쪽에서 선택'], ['가격 · 동네 필터', '가격 구간 버튼이나 직접 입력, 동네별로 보기'],
    ['검색 · 정렬', '제목 검색, 최신순 · 조회순 · 가격순'], ['찜', '마음에 드는 상품은 ♥로 저장, 마이페이지에서 모아 보기']], 128, 310, 640, 20);
  shot(s, 'list', { x: 832, y: 300, w: 960, h: 600 }, 'Trady 상품 목록 화면: 왼쪽 카테고리 · 가격 필터, 오른쪽 상품 카드와 정렬 버튼');
  notes(s, '상품 목록에서는 카테고리, 가격, 동네, 검색어 중 원하는 조건만 골라 볼 수 있습니다. 카테고리는 대분류와 소분류 두 단계이고, 정렬은 최신순, 조회순, 가격순입니다. 마음에 드는 상품은 하트로 찜해 두고 마이페이지에서 모아 볼 수 있습니다.');

  // ===== 9. 상품 등록 · 상세 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '상품 등록 · 상세');
  [['write', '상품 등록', '사진 최대 5장, 카테고리 · 가격 · 거래 지역 입력\n금지어가 들어간 글은 등록되지 않음'],
   ['detail', '상품 상세', '찜 · 채팅하기 · 판매자 프로필 · 신고\n판매자 본인에게는 수정 · 삭제 · 판매완료 버튼']].forEach(([f, t, d], i) => {
    const x = 128 + i * 880;
    shot(s, f, { x, y: 300, w: 784, h: 490 }, `Trady ${t} 화면`);
    num(s, i + 1, x, 820, 44);
    T(s, t, { x: x + 64, y: 820, w: 720, h: 44 }, { fontSize: 18, bold: true, valign: 'middle' });
    T(s, d, { x: x + 64, y: 872, w: 720, h: 80 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  notes(s, '상품은 사진 최대 다섯 장과 카테고리, 가격, 거래 지역을 입력해 등록합니다. 관리자가 정한 금지어가 들어 있으면 등록되지 않습니다. 상세 화면에서는 찜하거나 바로 채팅할 수 있고, 판매자 본인에게는 수정, 삭제, 판매완료 버튼이 보입니다.');

  // ===== 10. 판매자 페이지 · 신고 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '판매자 페이지 · 신고');
  shot(s, 'seller', { x: 128, y: 300, w: 860, h: 538 }, 'Trady 판매자 페이지: 닉네임 · 평점, 판매 물품 목록과 거래 후기 탭');
  T(s, [{ text: '판매자 페이지  ', options: { bold: true, color: C.accent1 } }, { text: '판매 물품 · 받은 거래 후기 · 평점을 한 화면에' }],
    { x: 128, y: 862, w: 860, h: 40 }, { fontSize: 16 });
  T(s, '신고하기', { x: 1036, y: 310, w: 360, h: 40 }, { fontSize: 18, bold: true, color: C.accent1 });
  [['신고 대상', '판매글 · 사용자 · 게시글 · 후기'], ['신고 사유', '허위 매물 · 사기 의심 등 6가지 + 상세 내용'], ['처리', '관리자가 확인한 뒤 제재']].forEach(([h, p], i) => {
    const y = 372 + i * 164;
    T(s, h, { x: 1036, y, w: 360, h: 34 }, { fontSize: 16, bold: true });
    T(s, p, { x: 1036, y: y + 40, w: 360, h: 96 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  shot(s, 'report', { x: 1435, y: 300, w: 357, h: 600 }, '판매글 신고 창: 신고 사유 6가지 선택과 상세 내용 입력');
  notes(s, '판매자 이름을 누르면 그 사람이 파는 물건과 받은 거래 후기, 평점을 한 화면에서 볼 수 있습니다. 문제가 있는 판매글이나 사용자는 사유를 골라 신고할 수 있고, 관리자가 확인한 뒤 제재합니다.');

  // ===== 11. AI 추천 ① 구매자 =====
  s = content('CONTENT', S2, '02 · 주요 기능 · AI 추천 ①', 'AI 추천: 상품 화면에서 바로 판단');
  shot(s, 'ai-buyer', { x: 128, y: 300, w: 664, h: 600 }, '상품 상세의 AI 추천: 새로운 유저가 올린 글입니다(가입 11일째). 사기에 조심하세요. 비슷한 상품 평균가보다 68% 싼 제품입니다');
  const rule = (y, tag, tagFill, text) => {
    pill(s, tag, { x: 856, y, w: 84, h: 40 }, tagFill, C.background2, { fontSize: 13 });
    T(s, text, { x: 960, y, w: 832, h: 40 }, { fontSize: 15, valign: 'middle' });
  };
  T(s, [{ text: '판매자 신뢰도', options: { bold: true, color: C.accent1 } }, { text: '   구매자에게만', options: { fontSize: 14, color: C.accent4 } }], { x: 856, y: 300, w: 936, h: 40 }, { fontSize: 19 });
  rule(358, '주의', THEME.colors.accent2, "가입 30일 이내 → '새로운 유저, 사기 주의'");
  rule(412, '주의', THEME.colors.accent2, '거래 기록 없음 + 평균보다 쌈 → 사기 주의');
  rule(466, '좋음', '2E7D4F', "거래 완료 3건 이상 → '판매 경험이 많은 유저'");
  T(s, [{ text: '평균가 대비 가격', options: { bold: true, color: C.accent1 } }, { text: '   판매자 · 구매자 모두', options: { fontSize: 14, color: C.accent4 } }], { x: 856, y: 548, w: 936, h: 40 }, { fontSize: 19 });
  rule(606, '비교', THEME.colors.accent4, '같은 대분류에서 제목이 비슷한 상품의 평균가와 비교');
  rule(660, '기준', THEME.colors.accent4, "평균 ±15% 안이면 '비슷', 넘으면 '싼 · 비싼 가격'");
  rule(714, '주의', THEME.colors.accent2, '평균의 절반 이하로 싸면 사기 주의 한 번 더');
  R(s, { x: 856, y: 800, w: 936, h: 76 }, { fill: { color: C.accent3 }, line: { color: C.accent3, width: 0.75 }, rectRadius: 0.1 });
  T(s, '외부 AI 없이 거래 데이터로 계산 · 비용 0원 · 근거를 숫자로', { x: 884, y: 800, w: 880, h: 76 }, { fontSize: 15, bold: true, color: C.accent1, valign: 'middle' });
  notes(s, 'Trady의 가장 큰 특징인 AI 추천입니다. 구매자가 상품을 열면 판매자 정보 아래에 바로 안내가 나옵니다. 가입한 지 30일이 안 됐거나, 거래 기록 없이 평균보다 싸게 올린 판매자면 사기에 조심하라고 알려 주고, 거래 완료가 세 건 이상이면 판매 경험이 많은 유저라고 알려 줍니다. 가격은 비슷한 상품의 평균가와 비교해서 몇 퍼센트 싼지, 비싼지 보여 줍니다. 중간 발표 때 경고가 너무 자주 뜬다는 피드백을 받아 기준을 좁혔고, 외부 AI 없이 거래 데이터로 계산해서 비용이 들지 않습니다.');

  // ===== 12. AI 추천 ② 판매자 · 마이페이지 =====
  s = content('CONTENT', S2, '02 · 주요 기능 · AI 추천 ②', 'AI 추천: 판매자에게는 가격 조언');
  shot(s, 'ai-seller', { x: 128, y: 300, w: 612, h: 600 }, '판매자가 보는 내 상품 AI 추천: 평균가보다 37% 싼 제품, 빨리 거래될 가능성이 높다는 안내');
  T(s, '내 상품을 보면 가격 조언', { x: 804, y: 300, w: 988, h: 40 }, { fontSize: 19, bold: true, color: C.accent1 });
  [['평균보다 비쌀 때', "'가격을 조금 낮추면 더 빨리 거래될 수 있어요'"], ['평균보다 쌀 때', "'평균보다 싸게 올려서 빨리 거래될 가능성이 높아요'"]].forEach(([h, p], i) => {
    const y = 360 + i * 64;
    pill(s, h, { x: 804, y, w: 200, h: 44 }, THEME.colors.accent3, C.accent1, { fontSize: 14 });
    T(s, p, { x: 1028, y, w: 764, h: 44 }, { fontSize: 15, valign: 'middle' });
  });
  T(s, '마이페이지 내 거래 분석', { x: 804, y: 528, w: 988, h: 40 }, { fontSize: 19, bold: true, color: C.accent1 });
  shot(s, 'ai-mypage', { x: 804, y: 584, w: 900, h: 226 }, '마이페이지 AI 추천: 판매중 4 · 거래완료 1 · 찜 1 · 받은 후기 1, 판매한 물건 1건, 판매 중인 물건 5개는 평균 대비 약 24% 싼 가격');
  T(s, '판매 · 구매 건수, 판매 중인 물건의 평균 대비 가격, 너무 비싸게 올린 상품 가격 조언', { x: 804, y: 830, w: 988, h: 70 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.2 });
  notes(s, '판매자가 자기 상품을 보면 가격 조언이 나옵니다. 평균보다 비싸면 조금 낮추면 더 빨리 거래될 수 있다고, 싸면 빨리 거래될 가능성이 높다고 알려 줍니다. 마이페이지에서는 내가 판매하고 구매한 건수와, 판매 중인 물건들이 평균보다 얼마나 싸거나 비싼지 한눈에 보여 줍니다.');

  // ===== 13. 1:1 채팅 · 알림 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '1:1 채팅 · 알림');
  shot(s, 'chat', { x: 128, y: 300, w: 960, h: 600 }, 'Trady 채팅 화면: 왼쪽 채팅방 목록과 필터, 오른쪽 대화 내용과 상품 정보');
  points(s, [['상품별 1:1 채팅', "상품 상세의 '채팅하기'로 바로 시작"], ['목록 필터 · 배지', '전체 · 안 읽음 · 판매 · 구매, 안 읽은 메시지 수 표시'],
    ['자동 새로고침', '대화방은 4초, 목록은 6초마다 새 메시지 확인'], ['알림 · 안전', '새 메시지 · 새 후기는 종 아이콘 알림, 금지어 메시지 차단']], 1152, 310, 640, 20);
  notes(s, '채팅은 상품별 1:1 채팅방으로, 상품 상세에서 채팅하기를 누르면 바로 시작됩니다. 목록은 안 읽음, 판매, 구매로 나눠 볼 수 있고, 새 메시지는 몇 초마다 자동으로 확인합니다. 새 메시지나 후기가 오면 종 아이콘으로 알려 주고, 금지어가 들어간 메시지는 보내지지 않습니다.');

  // ===== 14. 판매완료 → 거래 후기 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '판매완료부터 거래 후기까지 자동으로');
  [['판매완료', '판매자가 상품 상세에서 클릭'], ['구매자 자동 기록', '이 상품의 최근 채팅 상대'], ['거래 내역 저장', '마이페이지 구매 · 판매 내역'],
   ['거래 후기', '별점과 한 줄 후기'], ['평점 반영', '판매자 페이지 · 마이페이지']].forEach(([t, d], i) => {
    const x = 128 + i * 341, last = i === 4;
    R(s, { x, y: 300, w: 300, h: 164 }, last ? { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 } } : { objectName: 'flow-' + i });
    T(s, '0' + (i + 1), { x: x + 24, y: 316, w: 60, h: 28 }, { fontFace: MONO, fontSize: 13, bold: true, color: C.accent1 });
    T(s, t, { x: x + 24, y: 346, w: 260, h: 34 }, { fontSize: 17, bold: true });
    T(s, d, { x: x + 24, y: 388, w: 256, h: 66 }, { fontSize: 14, color: C.accent4, lineSpacingMultiple: 1.1 });
    if (i < 4) arrowR(s, x + 307, 370);
  });
  shot(s, 'chat-sold', { x: 128, y: 496, w: 640, h: 400 }, '거래가 끝난 채팅방: 상품에 거래완료 표시, 거래후기 작성 버튼');
  shot(s, 'trades', { x: 877, y: 496, w: 915, h: 400 }, '마이페이지 거래 내역: 전체 · 구매 · 판매 탭과 거래완료 상품');
  pill(s, '채팅방: 거래완료 → 거래후기 작성', { x: 148, y: 838, w: 400, h: 42 }, THEME.colors.accent1, C.background2, { fontSize: 13 });
  pill(s, '마이페이지: 거래 내역', { x: 897, y: 838, w: 280, h: 42 }, THEME.colors.accent1, C.background2, { fontSize: 13 });
  notes(s, '판매자가 판매완료를 누르면, 이 상품으로 가장 최근에 채팅한 사람이 구매자로 자동 기록됩니다. 거래 내역은 마이페이지에 저장되고, 채팅방에서 바로 별점과 후기를 남길 수 있습니다. 후기 평점은 판매자 페이지와 마이페이지에 반영됩니다.');

  // ===== 15. 마이페이지 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '마이페이지: 내 거래를 한 화면에');
  shot(s, 'mypage', { x: 128, y: 300, w: 960, h: 600 }, 'Trady 마이페이지: 왼쪽 메뉴 6개, 프로필 · 평점, 판매중 · 거래완료 · 찜 · 받은 후기 수, AI 추천 카드');
  [['프로필', '평점 · 거래 현황 · AI 거래 분석'], ['판매 상품', '내가 올린 상품 관리'], ['거래 내역', '전체 · 구매 · 판매로 나눠 보기'],
   ['찜한 상품', '♥ 누른 상품 모아 보기'], ['거래 후기', '내가 받은 후기'], ['계정 설정', '정보 · 비밀번호 · 프로필 사진 · 주소 검색']].forEach(([t, d], i) => {
    const y = 306 + i * 92;
    T(s, t, { x: 1152, y, w: 640, h: 34 }, { fontSize: 17, bold: true, color: C.accent1 });
    T(s, d, { x: 1152, y: y + 38, w: 640, h: 34 }, { fontSize: 15 });
  });
  T(s, '메뉴를 눌러도 페이지 이동 없이 화면만 바뀝니다', { x: 1152, y: 866, w: 640, h: 34 }, { fontSize: 14, color: C.accent4 });
  notes(s, '마이페이지에는 여섯 개 메뉴가 있습니다. 프로필에서 평점과 거래 현황, AI 분석을 보고, 판매 상품, 거래 내역, 찜한 상품, 받은 후기, 계정 설정을 페이지 이동 없이 바로 바꿔 볼 수 있습니다.');

  // ===== 16. 커뮤니티 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '커뮤니티: 동네 이웃과 이야기');
  shot(s, 'board', { x: 128, y: 300, w: 960, h: 600 }, 'Trady 커뮤니티: 게시판별 최근 글 카드, 왼쪽 게시판 메뉴와 내 활동');
  points(s, [['게시판 5개 + 인기글', '자유게시판 · 정보공유 · 거래후기 · 동네질문 · 나눔'], ['동네질문', '내 동네 이웃이 올린 질문만 모아 보기'],
    ['댓글 · 좋아요 · 저장', '마음에 드는 글은 저장해 두고 다시 보기'], ['내 활동', '작성한 글 · 댓글 단 글 · 좋아요한 글 · 저장한 글']], 1152, 310, 640, 20);
  notes(s, '커뮤니티에는 자유게시판, 정보공유, 거래후기, 동네질문, 나눔 다섯 개 게시판과 인기글이 있습니다. 동네질문은 내 동네 이웃의 질문만 모아 보여 주고, 댓글, 좋아요, 저장을 할 수 있으며, 내가 쓴 글과 댓글도 따로 모아 볼 수 있습니다.');

  // ===== 17. 고객센터 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '고객센터');
  [['notice', '공지사항', '운영 소식과 업데이트 안내'], ['faq', '자주 묻는 질문', '사기 대처 · 판매완료 · 거래 방법 등'],
   ['inquiry', '1:1 문의', '문의를 남기면 관리자가 답변, 답변 상태 표시']].forEach(([f, t, d], i) => {
    const x = 128 + i * 568;
    shot(s, f, { x, y: 340, w: 528, h: 330 }, `Trady ${t} 화면`);
    num(s, i + 1, x, 700, 44);
    T(s, t, { x: x + 64, y: 700, w: 464, h: 44 }, { fontSize: 18, bold: true, valign: 'middle' });
    T(s, d, { x: x + 64, y: 752, w: 464, h: 80 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  notes(s, '고객센터에서는 공지사항과 자주 묻는 질문을 볼 수 있고, 해결되지 않는 문제는 1:1 문의로 남기면 관리자가 답변합니다. 답변을 기다리는 중인지, 답변이 달렸는지도 표시됩니다.');

  // ===== 18. 관리자 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '관리자: 안전한 거래를 지키는 운영 도구');
  shot(s, 'admin', { x: 128, y: 300, w: 960, h: 600 }, 'Trady 관리자 대시보드: 미처리 문의 · 신고 수, 회원 현황, 카테고리별 상품 등록 차트');
  [['대시보드', '미처리 문의 · 신고, 회원 · 상품 현황'], ['회원 제재', '기간 정지, 기간이 끝나면 매일 새벽 자동 해제'],
   ['신고 · 이의신청 처리', '접수된 신고를 확인하고 제재 결정'], ['금지어 관리', '등록한 단어는 상품 · 채팅 · 게시글 · 후기에서 차단'],
   ['콘텐츠 관리', '상품 · 게시글 · 카테고리 · 공지 · FAQ, 1:1 문의 답변']].forEach(([t, d], i) => {
    const y = 306 + i * 116;
    T(s, t, { x: 1152, y, w: 640, h: 36 }, { fontSize: 17, bold: true, color: C.accent1 });
    T(s, d, { x: 1152, y: y + 40, w: 640, h: 66 }, { fontSize: 15, lineSpacingMultiple: 1.15 });
  });
  notes(s, '관리자 화면에서는 대시보드로 미처리 문의와 신고, 회원 현황을 한눈에 봅니다. 회원을 기간 정지하면 기간이 끝났을 때 매일 새벽 자동으로 풀리고, 신고 처리, 금지어 관리, 상품과 게시글, 카테고리, 공지와 FAQ 관리, 1:1 문의 답변까지 여기서 합니다.');

  // ===== 19. 휴대폰 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '휴대폰에서도 그대로');
  [['mo-home', '홈'], ['mo-list', '상품 목록'], ['mo-chat', '채팅']].forEach(([f, t], i) => {
    shot(s, f, { x: 128 + i * 317, y: 300, w: 277, h: 600 }, `휴대폰 ${t} 화면`);
  });
  points(s, [['홈', '인기 상품을 옆으로 넘겨 보기', 40], ['상품 목록', '카테고리 · 가격을 버튼 줄로, 상품 등록 버튼은 화면에 고정'],
    ['채팅', '목록과 대화방을 한 화면씩, ←로 목록으로'], ['메뉴', '카테고리 메뉴를 손가락으로 눌러서 열기', 40]], 1120, 310, 672, 24);
  T(s, '5개 화면 폭 · 212개 화면 점검, 가로 넘침 0건', { x: 1120, y: 866, w: 672, h: 34 }, { fontSize: 14, color: C.accent4 });
  notes(s, '같은 주소로 휴대폰에서도 편하게 쓸 수 있습니다. 홈에서는 인기 상품을 옆으로 넘겨 보고, 상품 목록은 카테고리와 가격을 버튼 줄로 고릅니다. 채팅은 목록과 대화방을 한 화면씩 보여 주고 화살표로 돌아갑니다.');

  // ===== 20. 시연 =====
  pres.addSection({ title: SD });
  s = content('STATEMENT', SD, '03 · 시연', '실제 사이트로 시연합니다');
  R(s, { x: 128, y: 300, w: 880, h: 600 }, { line: { color: C.background1, width: 0.75 }, objectName: 'site-card' });
  T(s, '시연 사이트', { x: 176, y: 340, w: 784, h: 36 }, { fontSize: 16, bold: true, color: C.accent1 });
  T(s, SITE, { x: 176, y: 384, w: 784, h: 60 }, { fontSize: 24, bold: true, color: C.text1, valign: 'middle' });
  s.addImage({ path: path.join(IMG, 'qr-site.png'), x: P(176), y: P(484), w: P(360), h: P(360), altText: '시연 사이트 주소 QR 코드' });
  T(s, '휴대폰 카메라로 찍으면\n바로 접속할 수 있어요', { x: 576, y: 600, w: 384, h: 100 }, { fontSize: 16, color: C.accent4, lineSpacingMultiple: 1.3 });
  T(s, '시연 순서', { x: 1072, y: 300, w: 720, h: 40 }, { fontSize: 19, bold: true, color: C.background2 });
  [['메인 · 상품 찾기', '카테고리 · 가격 필터, 검색'], ['상품 상세 · AI 추천', '판매자 신뢰도, 평균가 대비 가격'], ['채팅하기', '구매자 계정으로 판매자에게 메시지'],
   ['판매완료 → 거래 후기', '판매자 계정으로 판매완료, 후기 작성'], ['마이페이지', '거래 내역 · AI 거래 분석'], ['관리자', '대시보드 · 신고 · 금지어']].forEach(([t, d], i) => {
    const y = 360 + i * 90;
    s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: P(1072), y: P(y + 6), w: P(48), h: P(48),
      fill: { color: C.background2 }, line: { color: C.background2, width: 0.75 }, color: C.accent1,
      fontSize: 14, bold: true, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    T(s, t, { x: 1144, y, w: 648, h: 34 }, { fontSize: 17, bold: true, color: C.background2 });
    T(s, d, { x: 1144, y: y + 38, w: 648, h: 32 }, { fontSize: 14, color: C.accent3 });
  });
  notes(s, '이제 실제 사이트로 시연하겠습니다. 화면의 주소나 QR 코드로 직접 들어와 보셔도 됩니다. 상품 찾기, 상품 상세의 AI 추천, 채팅, 판매완료와 후기, 마이페이지, 관리자 순서로 보여 드리겠습니다. (준비: 판매자 · 구매자 · 관리자 계정을 브라우저나 창을 나눠 미리 로그인해 두기)');

  // ===== 21. 정리 =====
  pres.addSection({ title: S3 });
  s = content('STATEMENT', S3, '03 · 마무리', 'Trady가 만드는 거래');
  [['shield', '믿을 수 있는 거래', '판매자 신뢰도를\n이유와 함께 바로 안내'], ['tag', '적당한 가격', '평균가 대비 가격 표시\n판매자에게는 가격 조언'],
   ['check', '끝까지 이어지는 거래', '채팅 → 판매완료 →\n거래 기록 → 후기']].forEach(([k, t, d], i) => {
    const x = 128 + i * 565;
    R(s, { x, y: 320, w: 533, h: 360 }, { line: { color: C.background1, width: 0.75 }, objectName: 'summary-' + i });
    I(s, k, x + 44, 364, 56);
    T(s, t, { x: x + 44, y: 448, w: 445, h: 50 }, { fontSize: 24, bold: true });
    T(s, d, { x: x + 44, y: 516, w: 445, h: 140 }, { fontSize: 18, color: C.accent4, lineSpacingMultiple: 1.35 });
  });
  T(s, '+ 커뮤니티 · 고객센터 · 관리자 · 휴대폰 화면까지 갖춘 동네 중고거래 사이트', { x: 128, y: 730, w: 1664, h: 50 }, { fontSize: 20, color: C.background2 });
  notes(s, '정리하면 Trady는 판매자 신뢰도를 이유와 함께 알려 주는 믿을 수 있는 거래, 평균가를 보여 주는 적당한 가격, 채팅부터 후기까지 끝까지 이어지는 거래를 만듭니다. 여기에 커뮤니티, 고객센터, 관리자, 휴대폰 화면까지 갖췄습니다.');

  // ===== 22. 감사합니다 =====
  s = pres.addSlide({ masterName: 'TITLE', sectionTitle: S3 });
  pill(s, 'Q & A', { x: 128, y: 290, w: 180, h: 54 }, THEME.colors.accent5, C.accent3, { fontSize: 14, objectName: 'qa-pill' });
  s.addText('감사합니다', { placeholder: 'title' });
  s.addText('질문 받겠습니다', { placeholder: 'subtitle' });
  s.addText('Trady · ' + SITE + '\n발표자 공민배', { placeholder: 'byline' });
  notes(s, '들어 주셔서 감사합니다. 질문 받겠습니다.');

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})().catch((e) => { console.error(e); process.exit(1); });
