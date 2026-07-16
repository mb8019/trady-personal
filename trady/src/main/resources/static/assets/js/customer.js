/* ===== 고객센터 인터랙션 (customer.js) =====
   페이지에 존재하는 요소를 감지해 자동 동작. */
tradyInitHeader('');

(function () {
	
	initInquiryWrite();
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

  /* ========================================
     1:1 문의 작성
  ======================================== */
  function initInquiryWrite() {

      // 문의 등록 버튼
      const $submitBtn = $('#inqSubmit');

      /*
       * 현재 페이지에 문의 등록 버튼이 없으면
       * 문의 작성 페이지가 아니므로 실행 종료
       */
      if ($submitBtn.length === 0) {
          return;
      }


      /*
       * 문의 등록 버튼 클릭
       */
      $submitBtn.on('click', function () {

          // 제목 입력값
          const title = $('#inqTitle').val().trim();

          // 내용 입력값
          const content = $('#inqContent').val().trim();

          // 오류 메시지 영역
          const $error = $('#inqError');


          /*
           * 기존 오류 메시지 초기화
           */
          hideInquiryError();


          /*
           * 제목 검사
           */
          if (title === '') {

              showInquiryError('문의 제목을 입력해 주세요.');

              $('#inqTitle').focus();

              return;
          }


          /*
           * 내용 검사
           */
          if (content === '') {

              showInquiryError('문의 내용을 입력해 주세요.');

              $('#inqContent').focus();

              return;
          }


          /*
           * CSRF 토큰 정보
           *
           * inquiryWrite.html의 meta 태그에서 가져옴
           */
          const csrfToken =
              $('meta[name="_csrf"]').attr('content');

          const csrfHeader =
              $('meta[name="_csrf_header"]').attr('content');


          /*
           * 중복 등록 방지를 위해 버튼 비활성화
           */
          $submitBtn.prop('disabled', true);


          /*
           * 서버로 문의 등록 요청
           */
          $.ajax({

              // CustomerController의 문의 등록 주소
              url: '/customer/inquiry/write',

              // POST 방식
              type: 'post',

              /*
               * 서버로 전송할 데이터
               *
               * InquiryVO의 필드명과 같아야 함
               */
              data: {
                  title: title,
                  content: content
              },

              // 서버에서 JSON으로 응답받음
              dataType: 'json',


              /*
               * 서버 요청을 보내기 직전에 실행
               */
              beforeSend: function (xhr) {

                  /*
                   * Spring Security CSRF 토큰을
                   * 요청 헤더에 저장
                   */
                  if (csrfHeader && csrfToken) {

                      xhr.setRequestHeader(
                          csrfHeader,
                          csrfToken
                      );
                  }
              },


              /*
               * 서버 통신 성공
               */
              success: function (param) {

                  /*
                   * 문의 등록 성공
                   */
                  if (param.result === 'success') {

                      alert('문의가 등록되었습니다.');

                      /*
                       * 문의 목록 페이지로 이동
                       */
                      location.href =
                          '/customer/inquiry/list';

                      return;
                  }


                  /*
                   * 로그인하지 않은 상태
                   */
                  if (param.result === 'logout') {

                      alert('로그인이 필요한 서비스입니다.');

                      location.href =
                          '/member/login';

                      return;
                  }


                  /*
                   * 회원 정보를 찾지 못한 경우
                   */
                  if (param.result === 'memberNotFound') {

                      alert('회원 정보를 찾을 수 없습니다.');

                      $submitBtn.prop('disabled', false);

                      return;
                  }


                  /*
                   * 정의되지 않은 결과
                   */
                  alert('문의 등록 중 오류가 발생했습니다.');

                  $submitBtn.prop('disabled', false);
              },


              /*
               * 서버 통신 실패
               */
              error: function (xhr) {

                  console.log('문의 등록 오류');
                  console.log('HTTP 상태 코드:', xhr.status);
                  console.log('서버 응답:', xhr.responseText);


                  /*
                   * CSRF 또는 접근 권한 오류
                   */
                  if (xhr.status === 403) {

                      alert(
                          '요청 권한이 없거나 CSRF 인증에 실패했습니다.'
                      );

                  } else if (xhr.status === 401) {

                      alert('로그인이 필요한 서비스입니다.');

                      location.href =
                          '/member/login';

                  } else {

                      alert(
                          '서버 통신 중 오류가 발생했습니다.'
                      );
                  }


                  /*
                   * 다시 등록할 수 있도록 버튼 활성화
                   */
                  $submitBtn.prop('disabled', false);
              }

          });

      });


      /*
       * 제목이나 내용에 다시 입력하면
       * 기존 오류 메시지 숨김
       */
      $('#inqTitle, #inqContent').on('input', function () {

          hideInquiryError();

      });

  }


  /* ========================================
     문의 작성 오류 메시지 표시
  ======================================== */
  function showInquiryError(message) {

      $('#inqError')
          .text(message)
          .show();

  }


  /* ========================================
     문의 작성 오류 메시지 숨김
  ======================================== */
  function hideInquiryError() {

      $('#inqError')
          .text('')
          .hide();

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
