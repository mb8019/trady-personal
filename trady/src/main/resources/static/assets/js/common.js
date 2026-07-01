/* ===== Trady 공통 스크립트 (common.js) =====
   - 헤더/푸터를 #site-header / #site-footer 에 주입
   - 헤더 드롭다운(알림/프로필/지역/카테고리) 동작
   - 페이지 공통 샘플 데이터(window.TRADY_DATA) 제공
   - 실제 서비스 연동 시 fetch 결과로 교체하세요.
*/

/* ---------- 공통 샘플 데이터 ---------- */
window.TRADY_DATA = {
  user: { name: '홍길동', nickname: 'gildong', email: 'gildong@trady.com', region: '서울 강남구', rating: 4.3 },
  // 상품 목록 (ITEMS)
  items: [
    { id:1,  title:'아이폰 14 Pro 256GB 딥퍼플 풀구성', price:850000, loc:'서울 강남구', time:'12분 전', likes:42, views:380, badge:'BEST', cat:'전자기기', sub:'스마트폰', icon:'📱', th:'th-elec', seller:'이서준' },
    { id:2,  title:'LG 그램 16인치 노트북 (2023)', price:720000, loc:'경기 성남시', time:'35분 전', likes:38, views:264, badge:'HOT', cat:'전자기기', sub:'노트북·PC', icon:'💻', th:'th-elec', seller:'김민지' },
    { id:3,  title:'나이키 에어포스1 270 새상품급', price:65000, loc:'서울 마포구', time:'1시간 전', likes:51, views:432, badge:'인기', cat:'의류·패션', sub:'신발', icon:'👟', th:'th-fashion', seller:'박지훈' },
    { id:4,  title:'무인양품 원목 4인 식탁 세트', price:110000, loc:'서울 송파구', time:'2시간 전', likes:29, views:208, badge:'NEW', cat:'가구·인테리어', sub:'책상·식탁', icon:'🪑', th:'th-furniture', seller:'최유리' },
    { id:5,  title:'다이슨 V11 무선청소기 정품', price:230000, loc:'인천 연수구', time:'3시간 전', likes:33, views:288, badge:'HOT', cat:'전자기기', sub:'생활가전', icon:'🧹', th:'th-elec', seller:'정호연' },
    { id:6,  title:'캐논 EOS R6 바디 셔터수 적음', price:1450000, loc:'서울 강서구', time:'4시간 전', likes:47, views:401, badge:'BEST', cat:'전자기기', sub:'카메라', icon:'📷', th:'th-elec', seller:'이서준' },
    { id:7,  title:'트렉 카본 로드자전거 54사이즈', price:380000, loc:'경기 고양시', time:'5시간 전', likes:22, views:176, badge:'인기', cat:'스포츠·레저', sub:'자전거', icon:'🚲', th:'th-sports', seller:'김민지' },
    { id:8,  title:'닌텐도 스위치 OLED + 게임 2종', price:250000, loc:'서울 동작구', time:'6시간 전', likes:60, views:504, badge:'BEST', cat:'전자기기', sub:'게임기', icon:'🎮', th:'th-elec', seller:'박지훈' },
    { id:9,  title:'이케아 패브릭 1인 소파 (그레이)', price:75000, loc:'부산 해운대구', time:'7시간 전', likes:18, views:168, badge:'NEW', cat:'가구·인테리어', sub:'소파', icon:'🛋️', th:'th-furniture', seller:'최유리' },
    { id:10, title:'무라카미 하루키 소설 전집 (16권)', price:45000, loc:'서울 종로구', time:'8시간 전', likes:14, views:136, badge:'인기', cat:'도서·취미', sub:'도서', icon:'📚', th:'th-hobby', seller:'정호연' },
    { id:11, title:'몽클레어 패딩 M사이즈 정품', price:540000, loc:'서울 용산구', time:'9시간 전', likes:27, views:240, badge:'HOT', cat:'의류·패션', sub:'남성의류', icon:'🧥', th:'th-fashion', seller:'이서준' },
    { id:12, title:'윌슨 테니스 라켓 + 가방', price:88000, loc:'경기 수원시', time:'10시간 전', likes:9, views:96, badge:'NEW', cat:'스포츠·레저', sub:'구기·라켓', icon:'🎾', th:'th-sports', seller:'김민지' }
  ], 
  categories: { 
    '전자기기':['스마트폰','노트북·PC','태블릿','카메라','음향기기','게임기','생활가전'],
    '의류·패션':['남성의류','여성의류','신발','가방·지갑','패션잡화'],
    '가구·인테리어':['소파','침대','책상·식탁','수납·정리','주방용품','조명'],
    '스포츠·레저':['자전거','캠핑','헬스','구기·라켓','골프','낚시'],
    '도서·취미':['도서','음반','피규어·키덜트','보드게임','악기'],
    '자동차':['국산차','수입차','오토바이','자동차용품']
  },
  priceRanges:[
    {name:'전체',lo:0,hi:Infinity},{name:'5만원 이하',lo:0,hi:50000},
    {name:'5만~10만원',lo:50000,hi:100000},{name:'10만~30만원',lo:100000,hi:300000},
    {name:'30만~50만원',lo:300000,hi:500000},{name:'50만원 이상',lo:500000,hi:Infinity}
  ],
  notifications:[
    { type:'chat', text:'박지훈님이 메시지를 보냈어요: "에어팟 프로 택배 가능한가요?"', time:'5분 전', unread:true, href:'chat.html' },
    { type:'comment', text:'내 글 「중고거래 사기 유형과 예방법」에 댓글이 달렸어요', time:'22분 전', unread:true, href:'board-detail.html' },
    { type:'like', text:"누군가 회원님의 '아이폰 13 미니'를 찜했어요", time:'1시간 전', unread:false, href:'mypage.html?tab=listings' }
  ]
};

window.TRADY = {
  won(n){ return Number(n).toLocaleString() + '원'; },
  param(k){ return new URLSearchParams(location.search).get(k); }
};

/* ---------- 헤더 마크업 ---------- */
function tradyHeaderHTML(active){
  var d = window.TRADY_DATA, u = d.user;
  var unread = d.notifications.filter(function(n){return n.unread;}).length;
  function tabCls(k){ return 'hd-tab' + (active===k?' on':''); }
  function navCls(k){ return 'nav-tab' + (active===k?' on':''); }
  return ''+
  '<header class="hd">'+
    '<div class="hd-row1">'+
      '<a class="hd-logo" href="index.html"><div class="mark">T</div><span class="name">Tra<b>dy</b></span></a>'+
      '<div style="position:relative">'+
        '<button class="region-btn" id="regionBtn">'+
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D62F54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>'+
          '<span id="regionLabel">'+u.region+'</span>'+
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a3939a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>'+
        '</button>'+
        '<div class="dropdown hidden" id="regionMenu" style="top:50px;left:0;width:440px"></div>'+
      '</div>'+
      '<form class="search-box" id="searchForm" action="item-list.html" method="get">'+
        '<input name="q" placeholder="찾고 싶은 상품을 검색해 보세요">'+
        '<button type="submit" aria-label="검색"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.5" y2="16.5"></line></svg></button>'+
      '</form>'+
      '<div class="hd-right">'+
        '<div style="position:relative">'+
          '<button class="icon-btn" id="bellBtn">'+
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a4d50" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.7 21a2 2 0 0 1-3.4 0"></path></svg>'+
            (unread? '<span class="dot">'+unread+'</span>':'')+
          '</button>'+
          '<div class="dropdown hidden" id="notifMenu" style="top:50px;right:0;width:344px"></div>'+
        '</div>'+
        '<a class="hd-tab '+(active==='chat'?'on':'')+'" href="chat.html">채팅<span class="hd-badge">3</span></a>'+
        '<a class="hd-tab '+(active==='mypage'?'on':'')+'" href="mypage.html">마이페이지</a>'+
        '<div class="hd-sep"></div>'+
        '<div style="position:relative">'+
          '<div class="hd-user" id="userBtn"><div class="avatar">'+userSvg()+'</div><span class="uname">'+u.name+'님</span>'+
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a3939a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></div>'+
          '<div class="dropdown hidden" id="userMenu" style="top:48px;right:0;width:204px">'+
            '<div style="padding:15px 18px;border-bottom:1px solid #f4eef0"><div style="font-size:15px;font-weight:800">'+u.name+'</div><div style="font-size:12.5px;color:#a3939a;margin-top:2px">'+u.email+'</div></div>'+
            '<div style="padding:6px">'+
              '<a href="mypage.html" style="display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:9px;font-size:14px;font-weight:600;color:#3a3133"><span>👤</span>마이페이지</a>'+
              '<a href="index.html" style="display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:9px;font-size:14px;font-weight:600;color:#D62F54"><span>🚪</span>로그아웃</a>'+
            '</div>'+
          '</div>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<div class="hd-row2">'+
      '<div style="position:relative;align-self:stretch">'+
        '<button class="cat-btn" id="catBtn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>카테고리</button>'+
        '<div class="dropdown hidden" id="catMenu" style="top:46px;left:0;display:flex"></div>'+
      '</div>'+
      '<a class="'+navCls('home')+'" href="index.html">홈</a>'+
      '<a class="'+navCls('market')+'" href="item-list.html">중고거래</a>'+
      '<a class="'+navCls('community')+'" href="board-list.html">커뮤니티</a>'+
      '<div class="hd-sep"></div>'+
      '<a class="quick" href="item-list.html?sort=best">🏷️ 베스트</a>'+
      '<a class="quick" href="event.html">🎫 이벤트</a>'+
      '<div class="hot-wrap"><span style="font-size:13px;color:#b0a6a8;white-space:nowrap">인기 검색어</span>'+
        '<a class="hot-chip" href="item-list.html?q=아이폰"><b style="opacity:.6">1</b>아이폰</a>'+
        '<a class="hot-chip" href="item-list.html?q=노트북"><b style="opacity:.6">2</b>노트북</a>'+
        '<a class="hot-chip" href="item-list.html?q=에어팟"><b style="opacity:.6">3</b>에어팟</a>'+
      '</div>'+
    '</div>'+
  '</header>';
}

function userSvg(){ return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a3939a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4 4-6 8-6s8 2 8 6"></path></svg>'; }

/* ---------- 푸터 ---------- */
function tradyFooterHTML(){
  return ''+
  '<footer class="ft"><div class="ft-inner">'+
    '<div class="ft-col ft-brand"><div class="name">Tra<b>dy</b></div><p>믿을 수 있는 중고 거래 플랫폼. 안전하고 즐거운 거래를 만들어갑니다.</p></div>'+
    '<div class="ft-col"><h4>서비스</h4><a href="item-list.html">중고거래</a><a href="board-list.html">커뮤니티</a><a href="event.html">이벤트</a></div>'+
    '<div class="ft-col"><h4>고객지원</h4><a href="#">공지사항</a><a href="#">자주 묻는 질문</a><a href="#">1:1 문의</a></div>'+
    '<div class="ft-col"><h4>회사</h4><a href="#">회사소개</a><a href="#">이용약관</a><a href="#">개인정보처리방침</a></div>'+
  '</div><div class="ft-bottom"><div>© 2026 Trady. All rights reserved.</div></div></footer>';
}

/* ---------- 드롭다운 내용 ---------- */
function buildNotifMenu(){
  var d = window.TRADY_DATA;
  var meta = { chat:['채팅','#FBE8ED','#D62F54'], comment:['댓글','#E7F0FB','#2F7DD6'], like:['찜','#FCEEE3','#E8722B'] };
  var rows = d.notifications.map(function(n){
    var m = meta[n.type]||meta.chat;
    return '<a href="'+n.href+'" style="display:flex;gap:12px;padding:14px 18px;border-bottom:1px solid #f7f1f3;background:'+(n.unread?'#fdf6f8':'#fff')+'">'+
      '<div style="width:36px;height:36px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:'+m[1]+';color:'+m[2]+';font-size:11px;font-weight:800">'+m[0]+'</div>'+
      '<div style="flex:1;min-width:0"><div style="font-size:13.5px;color:#3a3133;line-height:1.45">'+n.text+'</div><div style="font-size:12px;color:#a3939a;margin-top:3px">'+n.time+'</div></div>'+
      (n.unread?'<span style="width:8px;height:8px;border-radius:50%;background:#D62F54;flex-shrink:0;margin-top:6px"></span>':'')+'</a>';
  }).join('');
  return '<div style="display:flex;align-items:center;justify-content:space-between;padding:15px 18px;border-bottom:1px solid #f4eef0"><span style="font-size:15px;font-weight:800">알림</span></div>'+
    '<div style="max-height:382px;overflow-y:auto">'+rows+'</div>';
}

function buildRegionMenu(){
  var R = (window.TRADY_REGIONS||{});
  var sidos = Object.keys(R);
  var cur = sidos[0]||'서울';
  function render(main){
    var left = sidos.map(function(s){
      return '<div data-sido="'+s+'" class="rg-sido" style="display:flex;align-items:center;padding:10px 13px;border-radius:9px;font-size:14px;cursor:pointer;'+(s===main?'background:#f6eef1;color:#D62F54;font-weight:700':'color:#5a4d50')+'">'+s+'</div>';
    }).join('');
    var gus = (R[main]||[]).map(function(g){
      return '<a href="/item-list.html?region='+encodeURIComponent(main+' '+g)+'" style="padding:9px 11px;border-radius:8px;font-size:13.5px;color:#4a4244">'+g+'</a>';
    }).join('');
    return '<div style="width:150px;max-height:340px;overflow-y:auto;border-right:1px solid #f4eef0;padding:8px">'+left+'</div>'+
      '<div style="flex:1;max-height:340px;overflow-y:auto;padding:10px"><div style="font-size:12px;font-weight:700;color:#a3939a;padding:6px 10px 8px">'+main+' · 시·군·구</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:3px">'+gus+'</div></div>';
  }
  var el = document.getElementById('regionMenu');
  el.style.display='flex';
  el.innerHTML = render(cur);
  el.addEventListener('mouseover', function(e){
    var t = e.target.closest('.rg-sido'); if(!t) return;
    el.innerHTML = render(t.getAttribute('data-sido'));
  });
}

function buildCatMenu(){
  var C = window.TRADY_DATA.categories;
  var majors = Object.keys(C);
  var cur = majors[0];
  function render(main){
    var left = majors.map(function(m){
      return '<div data-cat="'+m+'" class="cm-major" style="display:flex;align-items:center;padding:11px 14px;border-radius:10px;font-size:14.5px;cursor:pointer;'+(m===main?'background:#f6eef1;color:#2a2122;font-weight:700':'color:#5a4d50')+'">'+m+'</div>';
    }).join('');
    var subs = (C[main]||[]).map(function(sub){
      return '<a href="item-list.html?cat='+encodeURIComponent(main)+'&sub='+encodeURIComponent(sub)+'" style="padding:11px 14px;border-radius:10px;font-size:14.5px;color:#4a4244">'+sub+'</a>';
    }).join('');
    return '<div style="width:228px;max-height:540px;overflow-y:auto;padding:10px;border-right:1px solid #f4eef0">'+left+'</div>'+
      '<div style="width:248px;max-height:540px;overflow-y:auto;padding:16px 12px;display:flex;flex-direction:column">'+subs+'</div>';
  }
  var el = document.getElementById('catMenu');
  el.style.display='flex';
  el.innerHTML = render(cur);
  el.addEventListener('mouseover', function(e){
    var t = e.target.closest('.cm-major'); if(!t) return;
    el.innerHTML = render(t.getAttribute('data-cat'));
  });
}

/* ---------- 초기화 ----------
   Thymeleaf fragment 가 헤더/푸터를 서버 렌더하므로 주입하지 않고 이벤트만 연결.
   active: 현재 탭 강조 (home/market/community/chat/mypage) */
function tradyInitHeader(active){
  // #site-header 가 있으면(정적 HTML 방식) 주입, 없으면(Thymeleaf) 건너뜀
  var h = document.getElementById('site-header');
  if(h && typeof tradyHeaderHTML === 'function') h.innerHTML = tradyHeaderHTML(active);
  var f = document.getElementById('site-footer');
  if(f && typeof tradyFooterHTML === 'function') f.innerHTML = tradyFooterHTML();

  // 활성 탭 표시 (fragment/injected 공통)
  var act = active || (document.querySelector('header.hd') && document.querySelector('header.hd').getAttribute('data-active'));
  if(act){
    document.querySelectorAll('[data-tab="'+act+'"]').forEach(function(el){ el.classList.add('on'); });
  }

  function toggle(id){
    var menus = ['notifMenu','userMenu','regionMenu','catMenu'];
    menus.forEach(function(m){ if(m!==id){ var el=document.getElementById(m); if(el) el.classList.add('hidden'); }});
    var el = document.getElementById(id);
    if(el) el.classList.toggle('hidden');
  }
  var bell = document.getElementById('bellBtn');
  if(bell) bell.onclick = function(e){ e.stopPropagation(); var el=document.getElementById('notifMenu'); if(el.innerHTML==='') el.innerHTML=buildNotifMenu(); toggle('notifMenu'); };
  var ub = document.getElementById('userBtn');
  if(ub) ub.onclick = function(e){ e.stopPropagation(); toggle('userMenu'); };
  var rb = document.getElementById('regionBtn');
  if(rb) rb.onclick = function(e){ e.stopPropagation(); var el=document.getElementById('regionMenu'); if(el.innerHTML==='') buildRegionMenu(); toggle('regionMenu'); };
  // URL의 region 값으로 헤더 지역 라벨 갱신 (선택한 지역이 고정 안 되게)
  var rParam = new URLSearchParams(location.search).get('region');
  if(rParam){ var rl = document.getElementById('regionLabel'); if(rl) rl.textContent = rParam; }
  // 카테고리: hover로 열기
  var cb = document.getElementById('catBtn');
  var catWrap = cb ? cb.parentElement : null;
  if(catWrap){
    catWrap.addEventListener('mouseenter', function(){ var el=document.getElementById('catMenu'); if(el.innerHTML==='') buildCatMenu(); el.classList.remove('hidden'); });
    catWrap.addEventListener('mouseleave', function(){ document.getElementById('catMenu').classList.add('hidden'); });
  }
  document.addEventListener('click', function(){
    ['notifMenu','userMenu','regionMenu'].forEach(function(m){ var el=document.getElementById(m); if(el) el.classList.add('hidden'); });
  });
}

/* 상품 카드 HTML 헬퍼 (목록/홈/찜 공용) */
function tradyItemCard(p, opts){
  opts = opts || {};
  var T = window.TRADY;
  var liked = opts.liked ? ' on' : '';
  return '<a class="card" href="item-detail.html?id='+p.id+'">'+
    '<div class="card-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span>'+
      (p.badge?'<span class="badge" style="background:'+badgeColor(p.badge)+'">'+p.badge+'</span>':'')+
      '<button class="like-btn'+liked+'" data-like="'+p.id+'" onclick="return tradyToggleLike(event,'+p.id+')">♥</button></div>'+
    '<div class="card-body"><div class="card-sub" style="display:inline-block;font-size:11px;font-weight:700;color:#8E2042;background:#FBE8ED;padding:2px 8px;border-radius:6px;margin-bottom:7px">'+p.sub+'</div>'+
      '<div class="card-title">'+p.title+'</div><div class="card-price">'+T.won(p.price)+'</div>'+
      '<div class="card-meta"><span>'+p.loc+' · '+p.time+'</span><span class="cm-stat">조회 '+p.views+'</span><span class="cm-stat">♥ '+p.likes+'</span></div></div></a>';
}
function badgeColor(b){ return ({BEST:'#D62F54',HOT:'#E8722B',NEW:'#1F9D6B','인기':'#8E2042'})[b]||'#D62F54'; }

/* 찜 토글 (localStorage 미사용, 세션 메모리) */
window.tradyLikes = window.tradyLikes || {6:true,9:true,5:true,1:true};
function tradyToggleLike(e, id){
  e.preventDefault(); e.stopPropagation();
  window.tradyLikes[id] = !window.tradyLikes[id];
  var btns = document.querySelectorAll('[data-like="'+id+'"]');
  btns.forEach(function(b){ b.classList.toggle('on', !!window.tradyLikes[id]); });
  return false;
}
