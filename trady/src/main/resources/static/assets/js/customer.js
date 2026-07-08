/* ===== 고객센터 인터랙션 (customer.js) =====
   페이지에 존재하는 요소를 감지해 자동 동작. */
tradyInitHeader('');

(function () {
  var SS_KEY = 'trady_inquiries';

  /* 세션 문의 목록 (시드 + 사용자가 작성한 것) */
  function loadInquiries() {
    try {
      var raw = sessionStorage.getItem(SS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    var seed = (window.CS_INQUIRIES_SEED || []).slice();
    saveInquiries(seed);
    return seed;
  }
  function saveInquiries(list) {
    try { sessionStorage.setItem(SS_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function nextNum(list) { var m = 0; list.forEach(function (i) { if (i.inqNum > m) m = i.inqNum; }); return m + 1; }
  function today() {
    var d = new Date();
    return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0');
  }

  /* ===== 공지사항 ===== */
  function renderNotices() {
    var box = document.getElementById('noticeList');
    if (!box) return;
    var html = (window.CS_NOTICES || []).map(function (n) {
      return '<a class="notice-row" href="#" onclick="return false;">' +
        '<span class="tag' + (n.pinned ? ' pin' : '') + '">' + (n.pinned ? '중요' : '공지') + '</span>' +
        '<span class="nt">' + esc(n.title) + '</span>' +
        '<span class="nd">' + n.date + ' · 조회 ' + n.views.toLocaleString() + '</span></a>';
    }).join('');
    box.innerHTML = html;
  }

  /* ===== FAQ ===== */
  var faqCat = '전체';
  function renderFaqs() {
    var box = document.getElementById('faqList');
    if (!box) return;
    var kw = (document.getElementById('faqSearch') || {}).value || '';
    kw = kw.trim();
    var list = (window.CS_FAQS || []).filter(function (f) {
      var okCat = faqCat === '전체' || f.category === faqCat;
      var okKw = !kw || f.q.indexOf(kw) >= 0 || f.a.indexOf(kw) >= 0;
      return okCat && okKw;
    });
    if (!list.length) { box.innerHTML = '<div class="inq-empty"><div class="em-ico">🔍</div><div class="em-t">검색 결과가 없어요</div></div>'; return; }
    box.innerHTML = list.map(function (f) {
      return '<div class="faq-item"><div class="faq-q">' +
        '<span class="qmark">Q</span><span class="qtext">' + esc(f.q) + '</span>' +
        '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></div>' +
        '<div class="faq-a">' + esc(f.a) + '</div></div>';
    }).join('');
    box.querySelectorAll('.faq-q').forEach(function (q) {
      q.onclick = function () { q.parentElement.classList.toggle('open'); };
    });
  }
  function initFaq() {
    if (!document.getElementById('faqList')) return;
    document.querySelectorAll('.faq-cat').forEach(function (c) {
      c.onclick = function () {
        document.querySelectorAll('.faq-cat').forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on'); faqCat = c.getAttribute('data-cat'); renderFaqs();
      };
    });
    var s = document.getElementById('faqSearch');
    if (s) s.oninput = renderFaqs;
    renderFaqs();
  }

  /* ===== 1:1 문의 목록 ===== */
  function renderInquiries() {
    var box = document.getElementById('inqList');
    if (!box) return;
    var list = loadInquiries();
    if (!list.length) {
      box.innerHTML = '<div class="inq-empty"><div class="em-ico">💬</div><div class="em-t">문의 내역이 없어요</div>' +
        '<div class="em-s">궁금한 점이 있으면 1:1 문의를 남겨주세요</div></div>';
      return;
    }
    box.innerHTML = list.map(function (i) {
      var done = i.status === 1;
      return '<a class="inq-card" href="/inquiry-detail.html?id=' + i.inqNum + '">' +
        '<span class="inq-status ' + (done ? 'done' : 'wait') + '">' + (done ? '답변완료' : '답변대기') + '</span>' +
        '<span class="ic-body"><span class="ic-title">' + esc(i.title) + '</span>' +
        '<span class="ic-meta">' + (i.category || '문의') + ' · ' + i.date + '</span></span>' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c3b4b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a>';
    }).join('');
  }

  /* ===== 1:1 문의 작성 ===== */
  function initInquiryWrite() {
    var btn = document.getElementById('inqSubmit');
    if (!btn) return;
    btn.onclick = function () {
      var cat = document.getElementById('inqCategory').value;
      var title = document.getElementById('inqTitle').value.trim();
      var content = document.getElementById('inqContent').value.trim();
      var err = document.getElementById('inqError');
      if (!title || !content) {
        if (err) { err.style.display = 'block'; err.textContent = '제목과 내용을 모두 입력해 주세요.'; }
        return;
      }
      var list = loadInquiries();
      list.unshift({ inqNum: nextNum(list), category: cat, title: title, status: 0, date: today(), content: content, reply: '', replyDate: '' });
      saveInquiries(list);
      location.href = '/inquiry-list.html';
    };
  }

  /* ===== 1:1 문의 상세 ===== */
  function renderInquiryDetail() {
    var box = document.getElementById('inqDetail');
    if (!box) return;
    var id = parseInt(new URLSearchParams(location.search).get('id'), 10);
    var item = loadInquiries().filter(function (i) { return i.inqNum === id; })[0];
    if (!item) { box.innerHTML = '<div class="inq-empty"><div class="em-t">문의를 찾을 수 없어요</div></div>'; return; }
    var done = item.status === 1;
    var html = '<div class="inq-detail">' +
      '<div class="d-head"><span class="inq-status ' + (done ? 'done' : 'wait') + '">' + (done ? '답변완료' : '답변대기') + '</span>' +
      '<h2>' + esc(item.title) + '</h2>' +
      '<div style="font-size:13px;color:#a3939a;margin-top:8px">' + (item.category || '문의') + ' · ' + item.date + '</div></div>' +
      '<div class="d-body">' + esc(item.content) + '</div></div>';
    if (done) {
      html += '<div class="inq-reply"><div class="r-tag">💬 Trady 고객센터 답변' +
        (item.replyDate ? ' · ' + item.replyDate : '') + '</div><div class="r-body">' + esc(item.reply) + '</div></div>';
    } else {
      html += '<div class="inq-wait">⏳ 답변을 준비 중이에요. 보통 1~2 영업일 내에 답변드립니다.</div>';
    }
    box.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderNotices();
    initFaq();
    renderInquiries();
    initInquiryWrite();
    renderInquiryDetail();
    var csBtn = document.getElementById('csReport');
    if (csBtn) csBtn.onclick = function () { tradyReport('GENERAL'); };
  });
})();
