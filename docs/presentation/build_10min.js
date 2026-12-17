// Trady 10분 발표 PPT 생성 (pptxgenjs, 16:9 와이드 13.333" x 7.5")
// 사이트 소개 · 핵심 기능 · 실제 사이트 시연만 담는다. 세부 수치(기준값 · 통계 · 점검 결과)는 넣지 않는다.
// 좌표는 1920x1080 px 기준으로 쓰고 P()로 인치 변환 (144px = 1in), 글자 크기는 pt
// 사용: node build_10min.js <apply_theme.js 경로> [출력 pptx 경로]
//       node build_10min.js --notes   (발표자 노트 = 대본을 JSON으로 출력)
const path = require('path');

const SITE = 'http://13.124.101.139:8081';

// 발표자 노트 = 대본 문장. Docs 대본과 같은 문장이다 (한쪽을 고치면 다른 쪽도 고친다).
const NOTES = {
  cover: '안녕하세요, 공민배입니다. 믿을 수 있는 동네 중고거래 사이트, Trady를 소개하겠습니다.',
  intro: 'Trady는 같은 동네 이웃끼리 중고 물건을 사고파는 사이트입니다. 상품을 올리고, 찾아서 찜하고, 판매자와 1:1로 채팅하고, 판매완료를 누르면 거래 기록이 남고, 마지막으로 서로 후기를 남깁니다. 이렇게 거래의 처음부터 끝까지가 한 사이트 안에서 이어집니다. 메인 화면에서는 지금 인기 있는 상품과 커뮤니티 글을 바로 볼 수 있습니다.',
  why: '제가 Trady를 만든 이유는 직접 중고거래를 하면서 느낀 불편함 때문입니다. 시세를 몰라 비싸게 사거나, 처음 보는 판매자에게 선입금을 해도 될지 망설인 적이 많았습니다. 그래서 거래 전에 판단을 도와주는 사이트를 직접 만들어 보고 싶었습니다. 중고거래를 할 때 보통 이런 고민을 합니다. 이 판매자를 믿어도 될까? 이 가격이 적당할까? 얼마에 올려야 팔릴까? 거래 기록은 어떻게 챙기지? Trady는 이 네 가지를 판매자 신뢰도 안내, 평균가 대비 가격, 판매자 가격 조언, 자동 거래 기록으로 해결합니다. 그래서 중고거래가 처음이거나 시세를 잘 모르는 분께 특히 도움이 됩니다.',
  daangn: '그럼 가장 많이 쓰는 당근과는 뭐가 다를까요? 동네 거래, 채팅, 후기, 커뮤니티, 신고는 같습니다. 다른 점은 네 가지입니다. 첫째, 당근의 AI 가격 추천은 판매자가 글을 쓸 때 쓰는 기능이지만, Trady는 상품을 여는 순간 구매자에게도 평균보다 싼지 비싼지 보여 줍니다. 둘째, 당근은 매너온도를 보고 직접 판단해야 하지만, Trady는 왜 조심해야 하는지 이유를 문장으로 알려 줍니다. 셋째, 당근은 알바, 부동산, 중고차까지 넓어졌지만, Trady는 중고거래와 동네 이야기에 집중해 메뉴가 단순합니다. 넷째, 앱을 설치하지 않아도 브라우저로 PC와 휴대폰 모두에서 쓸 수 있습니다. 반대로 이용자 수, 간편결제, 채팅 사기 감지, 위치 인증은 당근이 앞서 있습니다. Trady는 제가 한 학기 동안 기획부터 서버 배포까지 혼자 만든 프로젝트라, 거래 흐름과 신뢰 안내라는 핵심을 먼저 완성하는 데 집중했습니다. 결제와 위치 인증은 외부 서비스 계약과 연동이 필요해서 다음 단계에서 채워 가겠습니다.',
  features: '주요 기능은 이렇게 여덟 가지입니다. 커뮤니티와 고객센터, 관리자 기능까지 갖추고 있고, 이 중에서 상품 찾기와 등록, AI 추천, 채팅부터 후기까지의 거래 흐름, 그리고 안전한 거래를 위한 장치를 차례로 보여 드리겠습니다.',
  find: '상품 목록에서는 카테고리, 가격, 동네, 검색어로 원하는 상품만 골라 볼 수 있고, 마음에 드는 상품은 하트로 찜해 둡니다. 판매자 이름을 누르면 그 사람이 파는 물건과 받은 후기도 볼 수 있습니다. 판매할 때는 사진과 가격, 거래 지역을 입력하면 바로 등록되고, 금지어가 들어간 글은 올라가지 않습니다.',
  ai: 'Trady의 가장 큰 특징인 AI 추천입니다. 구매자가 상품을 열면 판매자 정보 바로 아래에 안내가 나옵니다. 새로 가입한 판매자라면 사기에 조심하라고, 거래 경험이 많은 판매자라면 판매 경험이 많다고 알려 줍니다. 가격은 비슷한 상품의 평균과 비교해 몇 퍼센트 싼지, 비싼지 보여 줍니다. 판매자가 자기 상품을 보면, 평균보다 비쌀 때 가격을 조금 낮추면 더 빨리 팔린다고 조언해 줍니다. 중간 발표 때 경고가 너무 자주 뜬다는 피드백을 받아, 꼭 필요한 경우에만 뜨도록 기준을 다듬었습니다.',
  flow: '상품이 마음에 들면 채팅하기를 눌러 판매자와 바로 대화합니다. 거래가 끝나 판매자가 판매완료를 누르면, 채팅한 구매자와 거래 내역이 자동으로 기록됩니다. 구매자를 따로 고를 필요가 없어서 기록이 빠짐없이 남습니다. 그러면 채팅방에 거래후기 버튼이 생겨서 서로 별점과 후기를 남기고, 이 평점이 판매자 페이지에 쌓입니다.',
  safety: '안전한 거래를 위한 장치도 있습니다. 문제가 있는 판매글이나 사용자는 사유를 골라 신고할 수 있고, 관리자가 확인한 뒤 기간을 정해 이용을 정지하고, 기간이 끝나면 자동으로 풀립니다. 관리자가 등록한 금지어는 상품, 채팅, 게시글에서 자동으로 막힙니다.',
  demo: '이제 실제 사이트로 보여 드리겠습니다. 화면의 주소나 QR 코드로 직접 들어와 보셔도 됩니다.',
  summary: '정리하면, Trady는 판매자를 믿어도 되는지 이유와 함께 알려 주고, 가격이 적당한지 평균가로 보여 주고, 채팅부터 후기까지 거래가 끝까지 이어지는 동네 중고거래 사이트입니다. 앞으로는 간편결제와 위치 인증을 더해 더 안전한 거래를 만들어 가겠습니다.',
  thanks: '들어 주셔서 감사합니다. 질문 받겠습니다.',
};

// 시연(10번 슬라이드): [누가, 무엇을, 하는 일, 말할 내용, 초]
const DEMO = [
  ['구매자', '상품 찾기 · AI 추천', '카테고리 메뉴에서 시연용 상품이 있는 소분류를 누르고, 시연용 상품을 엽니다.',
    '카테고리로 원하는 상품만 골라 보겠습니다. 상품을 열면 판매자 아래에 AI 추천이 나옵니다. 새로 가입한 판매자라서 조심하라는 안내와, 비슷한 상품보다 몇 퍼센트 싼지가 보입니다.', 50],
  ['구매자', '채팅하기', "'채팅하기'를 누르고 '안녕하세요, 아직 판매 중인가요?'를 보냅니다.",
    '채팅하기를 누르면 판매자와 바로 대화할 수 있습니다.', 30],
  ['판매자', '판매완료', "판매자 창의 채팅 목록에서 새 메시지가 온 방을 열고, '네, 판매 중이에요'로 답한 뒤 '✓ 판매완료'를 누릅니다.",
    '판매자 화면입니다. 새 메시지가 와 있고, 거래가 끝나면 채팅방에서 바로 판매완료를 누릅니다.', 35],
  ['구매자', '거래 후기', "구매자 창의 채팅방에서 '⭐ 거래후기 작성'을 누르고 별 5개와 '친절하게 거래했어요'를 남깁니다. 버튼이 안 보이면 새로고침(F5)합니다.",
    '구매자 채팅방에도 거래후기 버튼이 생겼습니다. 별점과 한 줄 후기를 남깁니다.', 30],
  ['구매자', '마이페이지', "마이페이지의 '거래 내역'을 엽니다.",
    '마이페이지 거래 내역에 방금 한 거래가 기록된 것을 볼 수 있습니다.', 20],
];

if (process.argv[2] === '--notes') {
  console.log(JSON.stringify({ NOTES, DEMO }, null, 1));
  process.exit(0);
}

const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const Fi = require('react-icons/fi');
const { applyTheme } = require(process.argv[2]);

const OUT = process.argv[3] || path.join(__dirname, 'Trady_10min.pptx');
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
const GOOD = '2E7D4F';

async function icon(Comp, hex) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: '#' + hex, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return 'image/png;base64,' + buf.toString('base64');
}

(async () => {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = 'Trady 발표 (10분)';
  pres.author = '공민배';
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  // ---------- 레이아웃 ----------
  const footer = (color) => ({ text: { text: 'Trady · 동네 중고거래 사이트', options: {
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
  const num = (s, n, x, y, d, fill, color) => s.addText(String(n), { shape: pres.shapes.OVAL, x: P(x), y: P(y), w: P(d), h: P(d),
    fill: { color: fill || C.accent1 }, line: { color: fill || C.accent1, width: 0.75 }, color: color || C.background2,
    fontSize: 14, bold: true, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  // 화면 사진 + 테두리 (상자 비율은 사진 비율에 맞춰 둔다)
  const shot = (s, file, b, alt) => {
    s.addImage({ path: path.join(IMG, file + '.jpg'), x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), altText: alt });
    s.addShape(pres.shapes.RECTANGLE, { x: P(b.x), y: P(b.y), w: P(b.w), h: P(b.h), fill: { type: 'none' }, line: { color: C.accent6, width: 1 } });
  };
  const content = (master, section, eyebrowText, titleText) => {
    const s = pres.addSlide({ masterName: master, sectionTitle: section });
    s.addText(eyebrowText, { placeholder: 'eyebrow' });
    s.addText(titleText, { placeholder: 'title' });
    return s;
  };
  const arrowR = (s, x, y) => s.addShape(pres.shapes.RIGHT_ARROW, { x: P(x), y: P(y), w: P(24), h: P(24),
    fill: { color: C.accent2 }, line: { color: C.accent2, width: 0.75 } });

  const ic = {};
  for (const [k, comp] of Object.entries({ search: Fi.FiSearch, zap: Fi.FiZap, chat: Fi.FiMessageCircle,
    check: Fi.FiCheckCircle, user: Fi.FiUser, users: Fi.FiUsers, help: Fi.FiHelpCircle, settings: Fi.FiSettings,
    shield: Fi.FiShield, tag: Fi.FiTag, file: Fi.FiFileText, flag: Fi.FiFlag, userx: Fi.FiUserX, slash: Fi.FiSlash })) {
    ic[k] = await icon(comp, THEME.colors.accent1);
  }
  const I = (s, k, x, y, size) => s.addImage({ data: ic[k], x: P(x), y: P(y), w: P(size), h: P(size) });

  const S1 = '사이트 소개', S2 = '주요 기능', SD = '시연', S3 = '마무리';
  let s;

  // ===== 1. 표지 =====
  pres.addSection({ title: S1 });
  s = pres.addSlide({ masterName: 'TITLE', sectionTitle: S1 });
  pill(s, '프로젝트 발표', { x: 128, y: 290, w: 240, h: 54 }, THEME.colors.accent5, C.accent3, { fontSize: 14, objectName: 'cover-pill' });
  s.addText([{ text: 'Tra' }, { text: 'dy', options: { color: C.accent2 } }], { placeholder: 'title' });
  s.addText('믿을 수 있는 동네 중고거래 사이트', { placeholder: 'subtitle' });
  s.addText('발표자 공민배\n시연 사이트 ' + SITE, { placeholder: 'byline' });
  s.addNotes(NOTES.cover);

  // ===== 2. Trady는 =====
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
  s.addNotes(NOTES.intro);

  // ===== 3. 왜 Trady인가 =====
  s = content('CONTENT', S1, '01 · 사이트 소개', '왜 Trady를 써야 할까?');
  [['shield', '“이 판매자,\n믿어도 될까?”', '판매자 신뢰도 안내', '가입 기간과 거래 기록을 보고 상품 화면에서 바로 알려 줌'],
   ['tag', '“이 가격,\n적당한 걸까?”', '평균가 대비 가격', '비슷한 상품 평균보다 싼지 · 비싼지 바로 표시'],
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
  s.addNotes(NOTES.why);

  // ===== 4. 당근과 비교 =====
  s = content('CONTENT', S1, '01 · 사이트 소개', '당근과 뭐가 다를까?');
  pill(s, '같은 점', { x: 128, y: 290, w: 150, h: 46 }, THEME.colors.accent4, C.background2, { fontSize: 14 });
  T(s, '동네 기반 거래 · 1:1 채팅 · 거래 후기 · 동네 커뮤니티 · 신고', { x: 300, y: 290, w: 1492, h: 46 }, { fontSize: 16, valign: 'middle' });
  const head = (t) => ({ text: t, options: { bold: true, color: C.accent1, fill: { color: C.accent3 } } });
  const k = (t) => ({ text: t, options: { bold: true } });
  const tr = (t) => ({ text: t, options: { bold: true, color: C.accent1 } });
  s.addTable([
    [head('다른 점'), head('당근'), head('Trady')],
    [k('가격 정보'), '판매자가 글을 쓸 때 AI가 예상 가격 추천', tr('상품을 열면 구매자에게도 평균보다 싼지 · 비싼지 표시')],
    [k('판매자 확인'), '매너온도 점수를 보고 이용자가 직접 판단', tr('왜 조심해야 하는지 이유를 문장으로 안내')],
    [k('서비스 범위'), '중고거래 · 동네생활 · 알바 · 부동산 · 중고차까지', tr('중고거래와 동네 커뮤니티에 집중해 메뉴가 단순')],
    [k('이용 환경'), '앱 중심', tr('설치 없이 브라우저로 PC · 휴대폰 모두')],
  ], { x: P(128), y: P(360), w: P(1664), colW: [P(240), P(712), P(712)], rowH: [P(56), P(100), P(100), P(100), P(100)],
    fontSize: 16, color: C.text1, fill: { color: C.background1 }, border: { type: 'solid', pt: 0.75, color: THEME.colors.accent6 },
    valign: 'middle', margin: [0, 0.16, 0, 0.16] });
  R(s, { x: 128, y: 840, w: 1664, h: 66 }, { fill: { color: C.accent3 }, line: { color: C.accent3, width: 0.75 }, rectRadius: 0.08, objectName: 'daangn-strength' });
  T(s, [{ text: '당근이 앞서는 점   ', options: { bold: true, color: C.accent1 } },
        { text: '이용자 수 · 간편결제 · 채팅 사기 감지 · 위치 인증 → 1인 프로젝트라 핵심 흐름 먼저, 다음 단계에서 추가' }],
    { x: 160, y: 840, w: 1600, h: 66 }, { fontSize: 15, valign: 'middle' });
  T(s, '당근 기능은 당근 공식 보도자료 · 안내 기준 (2026년 11월 확인)', { x: 128, y: 926, w: 1664, h: 28 }, { fontSize: 12, color: C.accent4 });
  s.addNotes(NOTES.daangn);

  // ===== 5. 주요 기능 한눈에 =====
  pres.addSection({ title: S2 });
  s = content('STATEMENT', S2, '02 · 주요 기능', '주요 기능 한눈에');
  [['search', '상품 찾기 · 등록', '카테고리 · 가격 · 동네로 찾고, 사진을 올려 등록'], ['zap', 'AI 추천', '판매자 신뢰도, 평균가 대비 가격, 가격 조언'],
   ['chat', '1:1 채팅 · 알림', '상품별 채팅방, 새 메시지 알림'], ['check', '판매완료 · 후기', '구매자 자동 기록, 별점 후기'],
   ['user', '마이페이지', '내 판매 · 구매 · 찜 · 후기를 한 화면에'], ['users', '커뮤니티', '동네질문 · 나눔 · 정보공유'],
   ['help', '고객센터', '공지 · 자주 묻는 질문 · 1:1 문의'], ['settings', '관리자', '신고 처리 · 회원 제재 · 금지어 관리']].forEach(([kk, t, d], i) => {
    const x = 128 + (i % 4) * 424, y = 300 + Math.floor(i / 4) * 300;
    R(s, { x, y, w: 392, h: 270 }, { line: { color: C.background1, width: 0.75 }, objectName: 'feature-' + i });
    I(s, kk, x + 32, y + 32, 44);
    T(s, t, { x: x + 32, y: y + 96, w: 328, h: 40 }, { fontSize: 18, bold: true });
    T(s, d, { x: x + 32, y: y + 146, w: 328, h: 100 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  s.addNotes(NOTES.features);

  // ===== 6. 상품 찾기 · 등록 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '상품 찾기 · 등록');
  [['list', '상품 찾기', '카테고리 · 가격 · 동네 · 검색어로 골라 보기\n마음에 드는 상품은 ♥로 찜'],
   ['write', '상품 등록', '사진 · 가격 · 거래 지역을 입력하면 바로 등록\n금지어가 들어간 글은 등록되지 않음']].forEach(([f, t, d], i) => {
    const x = 128 + i * 880;
    shot(s, f, { x, y: 300, w: 784, h: 490 }, `Trady ${t} 화면`);
    num(s, i + 1, x, 820, 44);
    T(s, t, { x: x + 64, y: 820, w: 720, h: 44 }, { fontSize: 18, bold: true, valign: 'middle' });
    T(s, d, { x: x + 64, y: 872, w: 720, h: 80 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.2 });
  });
  s.addNotes(NOTES.find);

  // ===== 7. AI 추천 =====
  s = content('CONTENT', S2, '02 · 주요 기능', 'AI 추천: 상품 화면에서 바로 판단');
  shot(s, 'ai-buyer', { x: 128, y: 300, w: 664, h: 600 }, '상품 상세의 AI 추천: 새로운 유저가 올린 글입니다. 사기에 조심하세요. 비슷한 상품 평균가보다 68% 싼 제품입니다');
  const say = (y, tag, fill, text) => {
    pill(s, tag, { x: 856, y, w: 84, h: 44 }, fill, C.background2, { fontSize: 13 });
    T(s, text, { x: 960, y, w: 832, h: 44 }, { fontSize: 16, valign: 'middle' });
  };
  T(s, '구매자가 상품을 열면', { x: 856, y: 300, w: 936, h: 40 }, { fontSize: 19, bold: true, color: C.accent1 });
  say(356, '주의', THEME.colors.accent2, '“새로운 유저가 올린 글입니다. 사기에 조심하세요.”');
  say(414, '안심', GOOD, '“판매 경험이 많은 유저입니다.”');
  say(472, '가격', THEME.colors.accent4, '“비슷한 상품 평균가보다 68% 싼 제품입니다.”');
  T(s, '판매자가 내 상품을 열면', { x: 856, y: 566, w: 936, h: 40 }, { fontSize: 19, bold: true, color: C.accent1 });
  say(622, '조언', THEME.colors.accent1, '“가격을 조금 낮추면 더 빨리 거래될 수 있어요.”');
  R(s, { x: 856, y: 760, w: 936, h: 120 }, { fill: { color: C.accent3 }, line: { color: C.accent3, width: 0.75 }, rectRadius: 0.1 });
  T(s, '이유와 숫자를 함께 보여 줘서\n처음 거래하는 사람도 바로 판단할 수 있어요', { x: 892, y: 760, w: 870, h: 120 }, { fontSize: 17, bold: true, color: C.accent1, valign: 'middle', lineSpacingMultiple: 1.25 });
  s.addNotes(NOTES.ai);

  // ===== 8. 채팅 → 판매완료 → 후기 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '채팅부터 거래 후기까지 한 번에');
  [['1:1 채팅', '상품에서 바로 대화'], ['판매완료', '판매자가 채팅방에서 클릭'],
   ['거래 기록', '구매자 · 내역 자동 저장'], ['거래 후기', '별점과 한 줄 후기']].forEach(([t, d], i) => {
    const x = 128 + i * 424, last = i === 3;
    R(s, { x, y: 300, w: 380, h: 164 }, last ? { fill: { color: C.accent3 }, line: { color: C.accent1, width: 1.5 } } : { objectName: 'flow-' + i });
    T(s, '0' + (i + 1), { x: x + 28, y: 318, w: 60, h: 28 }, { fontFace: MONO, fontSize: 13, bold: true, color: C.accent1 });
    T(s, t, { x: x + 28, y: 350, w: 330, h: 36 }, { fontSize: 18, bold: true });
    T(s, d, { x: x + 28, y: 394, w: 330, h: 56 }, { fontSize: 15, color: C.accent4, lineSpacingMultiple: 1.1 });
    if (!last) arrowR(s, x + 390, 370);
  });
  shot(s, 'chat-sold', { x: 128, y: 500, w: 640, h: 400 }, '거래가 끝난 채팅방: 상품에 거래완료 표시, 거래후기 작성 버튼');
  shot(s, 'trades', { x: 877, y: 500, w: 915, h: 400 }, '마이페이지 거래 내역: 전체 · 구매 · 판매 탭과 거래완료 상품');
  pill(s, '채팅방: 판매완료 → 거래후기 작성', { x: 148, y: 842, w: 400, h: 42 }, THEME.colors.accent1, C.background2, { fontSize: 13 });
  pill(s, '마이페이지: 거래 내역', { x: 897, y: 842, w: 280, h: 42 }, THEME.colors.accent1, C.background2, { fontSize: 13 });
  s.addNotes(NOTES.flow);

  // ===== 9. 안전한 거래 =====
  s = content('CONTENT', S2, '02 · 주요 기능', '안전한 거래를 위한 장치');
  [['flag', '신고', '판매글 · 사용자 · 게시글 · 후기를 사유와 함께 신고'],
   ['userx', '관리자 확인 · 이용 정지', '관리자가 신고를 확인하고 기간을 정해 이용 정지'],
   ['slash', '금지어 차단', '관리자가 등록한 단어는 상품 · 채팅 · 게시글에서 자동으로 막힘']].forEach(([kk, t, d], i) => {
    const y = 300 + i * 206;
    R(s, { x: 128, y, w: 1220, h: 182 }, { objectName: 'safety-' + i });
    s.addShape(pres.shapes.OVAL, { x: P(168), y: P(y + 47), w: P(88), h: P(88), fill: { color: C.accent3 }, line: { color: C.accent3, width: 0.75 } });
    I(s, kk, 190, y + 69, 44);
    T(s, t, { x: 292, y: y + 44, w: 1020, h: 40 }, { fontSize: 20, bold: true });
    T(s, d, { x: 292, y: y + 96, w: 1020, h: 40 }, { fontSize: 16, color: C.accent4 });
  });
  shot(s, 'report', { x: 1420, y: 300, w: 372, h: 626 }, '판매글 신고 창: 신고 사유 선택과 상세 내용 입력');
  s.addNotes(NOTES.safety);

  // ===== 10. 시연 =====
  pres.addSection({ title: SD });
  s = content('STATEMENT', SD, '03 · 시연', '실제 사이트로 시연합니다');
  R(s, { x: 128, y: 300, w: 880, h: 600 }, { line: { color: C.background1, width: 0.75 }, objectName: 'site-card' });
  T(s, '시연 사이트', { x: 176, y: 340, w: 784, h: 36 }, { fontSize: 16, bold: true, color: C.accent1 });
  T(s, SITE, { x: 176, y: 384, w: 784, h: 60 }, { fontSize: 24, bold: true, color: C.text1, valign: 'middle' });
  s.addImage({ path: path.join(IMG, 'qr-site.png'), x: P(176), y: P(484), w: P(360), h: P(360), altText: '시연 사이트 주소 QR 코드' });
  T(s, '휴대폰 카메라로 찍으면\n바로 접속할 수 있어요', { x: 576, y: 600, w: 384, h: 100 }, { fontSize: 16, color: C.accent4, lineSpacingMultiple: 1.3 });
  T(s, '시연 순서', { x: 1072, y: 300, w: 720, h: 40 }, { fontSize: 19, bold: true, color: C.background2 });
  [['상품 찾기 · AI 추천', '구매자 · 카테고리로 찾고 AI 추천 확인'], ['채팅하기', '구매자 · 판매자에게 메시지 보내기'],
   ['판매완료', '판매자 · 채팅방에서 판매완료 누르기'], ['거래 후기', '구매자 · 별점과 한 줄 후기 남기기'],
   ['마이페이지', '구매자 · 거래 내역에 기록된 것 확인']].forEach(([t, d], i) => {
    const y = 360 + i * 106;
    num(s, i + 1, 1072, y + 6, 48, C.background2, C.accent1);
    T(s, t, { x: 1144, y, w: 648, h: 34 }, { fontSize: 18, bold: true, color: C.background2 });
    T(s, d, { x: 1144, y: y + 40, w: 648, h: 32 }, { fontSize: 15, color: C.accent3 });
  });
  s.addNotes(NOTES.demo + '\n\n[시연 순서 · 말할 내용]\n' + DEMO.map(([who, t, act, line], i) =>
    `${i + 1}. ${t} (${who} 창) ${act}\n   "${line}"`).join('\n') +
    '\n\n[사이트가 안 열리면] "화면으로 대신 보여 드리겠습니다" 하고 6~8번 슬라이드로 돌아가 설명합니다.');

  // ===== 11. 정리 =====
  pres.addSection({ title: S3 });
  s = content('STATEMENT', S3, '04 · 마무리', 'Trady가 만드는 거래');
  [['shield', '믿을 수 있는 거래', '판매자 신뢰도를\n이유와 함께 바로 안내'], ['tag', '적당한 가격', '평균가 대비 가격 표시\n판매자에게는 가격 조언'],
   ['check', '끝까지 이어지는 거래', '채팅 → 판매완료 →\n거래 기록 → 후기']].forEach(([kk, t, d], i) => {
    const x = 128 + i * 565;
    R(s, { x, y: 320, w: 533, h: 360 }, { line: { color: C.background1, width: 0.75 }, objectName: 'summary-' + i });
    I(s, kk, x + 44, 364, 56);
    T(s, t, { x: x + 44, y: 448, w: 445, h: 50 }, { fontSize: 24, bold: true });
    T(s, d, { x: x + 44, y: 516, w: 445, h: 140 }, { fontSize: 18, color: C.accent4, lineSpacingMultiple: 1.35 });
  });
  T(s, '+ 커뮤니티 · 고객센터 · 관리자까지, PC와 휴대폰에서 모두 쓰는 동네 중고거래 사이트', { x: 128, y: 730, w: 1664, h: 50 }, { fontSize: 20, color: C.background2 });
  s.addNotes(NOTES.summary);

  // ===== 12. 감사합니다 =====
  s = pres.addSlide({ masterName: 'TITLE', sectionTitle: S3 });
  pill(s, 'Q & A', { x: 128, y: 290, w: 180, h: 54 }, THEME.colors.accent5, C.accent3, { fontSize: 14, objectName: 'qa-pill' });
  s.addText('감사합니다', { placeholder: 'title' });
  s.addText('질문 받겠습니다', { placeholder: 'subtitle' });
  s.addText('Trady · ' + SITE + '\n발표자 공민배', { placeholder: 'byline' });
  s.addNotes(NOTES.thanks);

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})().catch((e) => { console.error(e); process.exit(1); });
