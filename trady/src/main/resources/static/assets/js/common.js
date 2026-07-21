/* ===== Trady 공통 스크립트 (common.js) =====
   - 헤더/푸터를 #site-header / #site-footer 에 주입
   - 헤더 드롭다운(알림/프로필/지역/카테고리) 동작
   - 페이지 공통 샘플 데이터(window.TRADY_DATA) 제공
   - 실제 서비스 연동 시 fetch 결과로 교체하세요.
*/

/* ---------- 공통 샘플 데이터 ---------- */
window.TRADY_DATA = {
  user: { name: '홍길동', nickname: 'gildong', email: 'gildong@trady.com', phone: '010-1234-5678', region: '서울 강남구', rating: 4.3 },
  // 상품 목록 (ITEMS) — 실제 DB 연동 전까지 비어 있음. 등록 시 채워집니다.
  items: [],
  categories: {},
  priceRanges:[
    {name:'전체',lo:0,hi:Infinity},{name:'5만원 이하',lo:0,hi:50000},
    {name:'5만~10만원',lo:50000,hi:100000},{name:'10만~30만원',lo:100000,hi:300000},
    {name:'30만~50만원',lo:300000,hi:500000},{name:'50만원 이상',lo:500000,hi:Infinity}
  ],
  notifications:[]
};

window.TRADY = {
  won(n){ return Number(n).toLocaleString() + '원'; },
  param(k){ return new URLSearchParams(location.search).get(k); }
};

/* ---------- 카테고리 : 관리자 CATEGORIES 테이블에서 실시간 로드 ----------
   /api/categories → [{cateNum, name, parentNum, ord}, ...] 를
   { 대분류명: [소분류명, ...] } 형태로 변환해 TRADY_DATA.categories 에 채움.
   다른 스크립트는 tradyOnCategoriesReady(콜백)으로 로드 완료를 기다려야 함. */
window.__tradyCategoriesLoaded = false;
window.__tradyCategoryWaiters = [];
function tradyOnCategoriesReady(cb){
  if(window.__tradyCategoriesLoaded){ cb(); } else { window.__tradyCategoryWaiters.push(cb); }
}
function tradyLoadCategories(){
  fetch('/api/categories')
    .then(function(r){ return r.ok ? r.json() : []; })
    .then(function(list){
      list = list || [];
      var byNum = {}; list.forEach(function(c){ byNum[c.cateNum] = c; });
      var majors = list.filter(function(c){ return c.parentNum == null; })
        .sort(function(a,b){ return (a.ord||0)-(b.ord||0); });
      var map = {};
      majors.forEach(function(m){ map[m.name] = []; });
      list.filter(function(c){ return c.parentNum != null; })
        .sort(function(a,b){ return (a.ord||0)-(b.ord||0); })
        .forEach(function(sub){
          var parent = byNum[sub.parentNum];
          if(parent && map[parent.name]) map[parent.name].push(sub.name);
        });
      window.TRADY_DATA.categories = map;
      window.__tradyCategoriesLoaded = true;
      window.__tradyCategoryWaiters.forEach(function(fn){ fn(); });
      window.__tradyCategoryWaiters = [];
    })
    .catch(function(){
      window.TRADY_DATA.categories = window.TRADY_DATA.categories || {};
      window.__tradyCategoriesLoaded = true;
      window.__tradyCategoryWaiters.forEach(function(fn){ fn(); });
      window.__tradyCategoryWaiters = [];
    });
}
tradyLoadCategories();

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
        '<div class="dropdown hidden" id="catMenu" style="top:46px;left:0"></div>'+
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
/* 알림: NOTIFICATIONS 테이블은 TITLE/CONTENT만 있어 서버가 CONTENT를 "href|문구"로 내려줌(NotificationVO.splitContent).
   안읽음은 로컬에 "마지막으로 알림함을 열어본 시각"을 저장해 그 이후 생성된 알림 수로 계산. */
window.tradyNotifs = window.tradyNotifs || [];
function tradyNotifSeenAt(){ try { return parseInt(localStorage.getItem('trady_notif_seen')||'0',10)||0; } catch(e){ return 0; } }
function tradyNotifIcon(title){
  if(/채팅|메시지/.test(title||'')) return ['채팅','#FBE8ED','#D62F54'];
  if(/후기/.test(title||'')) return ['후기','#FCEEE3','#E8722B'];
  if(/댓글/.test(title||'')) return ['댓글','#E7F0FB','#2F7DD6'];
  return ['알림','#F1ECEE','#8a7f82'];
}
function tradyNotifTime(ts){
  var t=new Date(ts).getTime(); if(isNaN(t)) return '';
  var df=Math.floor((Date.now()-t)/1000);
  if(df<60) return '방금 전'; if(df<3600) return Math.floor(df/60)+'분 전';
  if(df<86400) return Math.floor(df/3600)+'시간 전'; return Math.floor(df/86400)+'일 전';
}
function buildNotifMenu(){
  var seenAt = tradyNotifSeenAt();
  var rows = (window.tradyNotifs||[]).map(function(n){
    var m = tradyNotifIcon(n.title);
    var unread = new Date(n.createdAt).getTime() > seenAt;
    return '<a href="'+(n.href||'#')+'" style="display:flex;gap:12px;padding:14px 18px;border-bottom:1px solid #f7f1f3;background:'+(unread?'#fdf6f8':'#fff')+'">'+
      '<div style="width:36px;height:36px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:'+m[1]+';color:'+m[2]+';font-size:11px;font-weight:800">'+m[0]+'</div>'+
      '<div style="flex:1;min-width:0"><div style="font-size:13.5px;color:#3a3133;line-height:1.45">'+(n.text||'')+'</div><div style="font-size:12px;color:#a3939a;margin-top:3px">'+tradyNotifTime(n.createdAt)+'</div></div>'+
      (unread?'<span style="width:8px;height:8px;border-radius:50%;background:#D62F54;flex-shrink:0;margin-top:6px"></span>':'')+'</a>';
  }).join('') || '<div style="padding:34px 18px;text-align:center;color:#a3939a;font-size:13.5px">새 알림이 없어요</div>';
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
/* ===== 안읽음 배지 갱신 (카카오톡식) =====
   - 알림: TRADY_DATA.notifications 중 안읽음(!read) 개수
   - 채팅: localStorage 'trady_chat_unread' (chat.js가 갱신). 없으면 0.
   숫자 0이면 배지를 감춤. 다른 페이지에서도 tradyUpdateBadges() 호출 가능. */
function tradyUpdateBadges(){
  function setBadge(el, n, dot){
    if(!el) return;
    if(n > 0){
      el.textContent = dot ? '' : (n > 99 ? '99+' : String(n));
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  }
  var seenAt = tradyNotifSeenAt();
  var notifUnread = (window.tradyNotifs||[]).filter(function(n){ return new Date(n.createdAt).getTime() > seenAt; }).length;
  var chatUnread = 0;
  try { chatUnread = parseInt(localStorage.getItem('trady_chat_unread') || '0', 10) || 0; } catch(e){}
  setBadge(document.getElementById('notifDot'), notifUnread, true);   // 벨: 점만
  setBadge(document.getElementById('chatBadge'), chatUnread, false);  // 채팅: 숫자
}
/* 서버에서 알림/채팅 안읽음을 불러와 배지 갱신 (모든 페이지 공통) */
function tradyLoadNotifs(){
  return fetch('/api/notifications').then(function(r){ return r.ok?r.json():[]; })
    .then(function(list){ window.tradyNotifs = list||[]; tradyUpdateBadges(); }).catch(function(){});
}
function tradyLoadChatUnread(){
  return fetch('/api/chat/unread').then(function(r){ return r.ok?r.json():{count:0}; })
    .then(function(d){ try{ localStorage.setItem('trady_chat_unread', String((d&&d.count)||0)); }catch(e){} tradyUpdateBadges(); }).catch(function(){});
}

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

  // 서버(Thymeleaf)가 렌더한 로그인 사용자 정보를 공용 user 에 반영 → 마이페이지/사이드바가 헤더와 일치
  try {
    var uEl = document.querySelector('.hd-user .uname');
    if(uEl){ var nm = uEl.textContent.replace(/님\s*$/,'').trim(); if(nm) window.TRADY_DATA.user.name = nm; }
    var menu = document.getElementById('userMenu');
    if(menu){
      var strong = menu.querySelector('div[style*="font-weight:800"], div[style*="font-weight: 800"]');
      if(strong && strong.textContent.trim()) window.TRADY_DATA.user.nickname = strong.textContent.trim();
      menu.querySelectorAll('div').forEach(function(dv){
        var tx=dv.textContent.trim();
        if(dv.children.length===0 && tx.indexOf('@')>=0 && tx.length<60) window.TRADY_DATA.user.email = tx;
      });
    }
  } catch(e){}

  // ===== 안읽음 배지 (카카오톡식): 서버에서 불러와 갱신 =====
  tradyUpdateBadges();
  tradyLoadNotifs();
  tradyLoadChatUnread();
  if(!window.__tradyBadgeTimer){
    window.__tradyBadgeTimer = setInterval(function(){ tradyLoadNotifs(); tradyLoadChatUnread(); }, 20000);
  }

  function toggle(id){
    var menus = ['notifMenu','userMenu','regionMenu','catMenu'];
    menus.forEach(function(m){ if(m!==id){ var el=document.getElementById(m); if(el) el.classList.add('hidden'); }});
    var el = document.getElementById(id);
    if(el) el.classList.toggle('hidden');
  }
  var bell = document.getElementById('bellBtn');
  if(bell) bell.onclick = function(e){
    e.stopPropagation();
    var el=document.getElementById('notifMenu');
    el.innerHTML = buildNotifMenu();
    toggle('notifMenu');
    try { localStorage.setItem('trady_notif_seen', String(Date.now())); } catch(err){}
    tradyUpdateBadges();
  };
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
    catWrap.addEventListener('mouseenter', function(){ var el=document.getElementById('catMenu'); if(el.innerHTML==='') buildCatMenu(); el.classList.remove('hidden'); el.style.display='flex'; });
    catWrap.addEventListener('mouseleave', function(){ var el=document.getElementById('catMenu'); el.classList.add('hidden'); el.style.display='none'; });
  }
  document.addEventListener('click', function(){
    ['notifMenu','userMenu','regionMenu'].forEach(function(m){ var el=document.getElementById(m); if(el) el.classList.add('hidden'); });
  });
}

/* 상품 카드 HTML 헬퍼 (목록/홈/찜 공용) — 내 상품이면 하트 버튼 자체를 숨김 */
function tradyItemCard(p, opts){
  opts = opts || {};
  var T = window.TRADY;
  var liked = opts.liked ? ' on' : '';
  var login = window.TRADY_LOGIN || {};
  var isMine = p.sellerNum != null && login.userNum != null && String(login.userNum)===String(p.sellerNum);
  var heartBtn = isMine ? '' : '<button class="like-btn'+liked+'" data-like="'+p.id+'" onclick="return tradyToggleLike(event,'+p.id+')">♥</button>';
  return '<a class="card" href="item-detail.html?id='+p.id+'">'+
    '<div class="card-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span>'+
      (p.badge?'<span class="badge" style="background:'+badgeColor(p.badge)+'">'+p.badge+'</span>':'')+
      heartBtn+'</div>'+
    '<div class="card-body"><div class="card-sub" style="display:inline-block;font-size:11px;font-weight:700;color:#8E2042;background:#FBE8ED;padding:2px 8px;border-radius:6px;margin-bottom:7px">'+p.sub+'</div>'+
      '<div class="card-title">'+p.title+'</div><div class="card-price">'+T.won(p.price)+'</div>'+
      '<div class="card-meta"><span>'+p.loc+' · '+p.time+'</span><span class="cm-stat">조회 '+p.views+'</span><span class="cm-stat">♥ '+p.likes+'</span></div></div></a>';
}
function badgeColor(b){ return ({BEST:'#D62F54',HOT:'#E8722B',NEW:'#1F9D6B','인기':'#8E2042'})[b]||'#D62F54'; }

/* 찜 토글 — 실제 서버 반영 (WISHLISTS). 내 상품/비로그인은 호출 전에 막음. */
window.tradyLikes = window.tradyLikes || {};
function tradyToggleLike(e, id, sellerNum){
  e.preventDefault(); e.stopPropagation();
  var login = window.TRADY_LOGIN || {};
  if(sellerNum != null && login.userNum != null && String(sellerNum) === String(login.userNum)){ tradyToast('내 판매글은 찜할 수 없어요.'); return false; }
  // 신원은 서버 세션으로 판단 (목록/홈에서도 동작). 로그인 안 된 경우 서버가 false 반환.
  fetch('/api/items/'+id+'/wish', { method:'POST' })
    .then(function(r){ return r.json(); })
    .then(function(liked){
      window.tradyLikes[id] = liked;
      document.querySelectorAll('[data-like="'+id+'"]').forEach(function(b){ b.classList.toggle('on', !!liked); });
    })
    .catch(function(){ tradyToast('찜 처리 중 오류가 발생했습니다.'); });
  return false;
}

/* ===== 신고하기 (공용 모달) =====
   사용: tradyReport('ITEMS'|'USERS'|'REVIEW'|'BOARD', targetNum, '표시이름')
   REPORTS 스키마: TARGET_TYPE, TARGET_NUM, REASON_CODE, DETAIL, IMAGE, STATUS */
window.TRADY_REPORT_REASONS = {
  ITEMS:  ['판매 금지 품목', '허위 매물 / 사기 의심', '전문 판매업자', '다른 카테고리에 등록', '욕설 / 비방', '기타'],
  USERS:  ['사기 의심', '욕설 / 비방', '부적절한 프로필', '거래 후 연락 두절', '광고 / 스팸', '기타'],
  REVIEW: ['욕설 / 비방', '허위 후기', '광고 / 스팸', '개인정보 노출', '기타'],
  BOARD:  ['욕설 / 비방', '허위 사실 / 사기', '광고 / 스팸', '음란물 / 불법정보', '기타']
};
var TRADY_REPORT_LABEL = { ITEMS:'판매글', USERS:'사용자', REVIEW:'후기', BOARD:'게시글' };

function tradyReport(type, targetNum, targetName){
  var reasons = window.TRADY_REPORT_REASONS[type] || window.TRADY_REPORT_REASONS.ITEMS;
  var typeLabel = TRADY_REPORT_LABEL[type] || '대상';
  var general = (type === 'GENERAL');
  var old = document.getElementById('reportModal');
  if(old) old.remove();

  var typeSelectHtml = general ?
    ('<div class="rpt-label">신고 유형</div>' +
     '<select id="rptType" class="rpt-textarea" style="resize:none;margin-bottom:16px">' +
       '<option value="ITEMS">판매글 신고</option><option value="USERS">사용자 신고</option>' +
       '<option value="REVIEW">후기 신고</option><option value="BOARD">게시글 신고</option>' +
     '</select>' +
     '<div class="rpt-label">신고 대상 (닉네임 / 상품명 등)</div>' +
     '<input id="rptTarget" class="rpt-textarea" style="resize:none;margin-bottom:16px" placeholder="예: 홍길동 / 아이폰 14 Pro">') : '';
  if(general) reasons = window.TRADY_REPORT_REASONS.USERS;

  var wrap = document.createElement('div');
  wrap.id = 'reportModal';
  wrap.className = 'rpt-overlay';
  wrap.innerHTML =
    '<div class="rpt-modal">' +
      '<div class="rpt-head">' +
        '<div><div class="rpt-kicker">🚨 신고하기</div>' +
        '<div class="rpt-title">' + (general ? '신고 접수' : (typeLabel + ' 신고 · <b>' + (targetName||'') + '</b>')) + '</div></div>' +
        '<button class="rpt-x" id="rptClose" aria-label="닫기">&times;</button>' +
      '</div>' +
      '<div class="rpt-body">' +
        typeSelectHtml +
        '<div class="rpt-label">신고 사유를 선택해 주세요</div>' +
        '<div class="rpt-reasons" id="rptReasons">' +
          reasons.map(function(r,i){
            return '<label class="rpt-reason"><input type="radio" name="rptReason" value="'+r+'"'+(i===0?' checked':'')+'><span>'+r+'</span></label>';
          }).join('') +
        '</div>' +
        '<div class="rpt-label" style="margin-top:18px">상세 내용 <span style="color:#b0a6a8;font-weight:500">(선택)</span></div>' +
        '<textarea id="rptDetail" class="rpt-textarea" rows="4" placeholder="신고 사유를 자세히 적어주시면 처리에 도움이 됩니다."></textarea>' +
        '<div class="rpt-hint">허위 신고 시 이용이 제한될 수 있어요. 접수된 신고는 관리자가 확인 후 조치합니다.</div>' +
      '</div>' +
      '<div class="rpt-foot">' +
        '<button class="btn btn-ghost" id="rptCancel" style="padding:12px 22px">취소</button>' +
        '<button class="btn btn-primary" id="rptSubmit" style="padding:12px 26px">신고 접수</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(wrap);

  // 일반 신고: 유형 바꾸면 사유 목록 교체
  if(general){
    var sel = document.getElementById('rptType');
    sel.onchange = function(){
      var rs = window.TRADY_REPORT_REASONS[sel.value] || window.TRADY_REPORT_REASONS.USERS;
      document.getElementById('rptReasons').innerHTML = rs.map(function(r,i){
        return '<label class="rpt-reason"><input type="radio" name="rptReason" value="'+r+'"'+(i===0?' checked':'')+'><span>'+r+'</span></label>';
      }).join('');
    };
  }

  function close(){ wrap.remove(); }
  wrap.onclick = function(e){ if(e.target===wrap) close(); };
  document.getElementById('rptClose').onclick = close;
  document.getElementById('rptCancel').onclick = close;
  document.getElementById('rptSubmit').onclick = function(){
    var reason = (document.querySelector('input[name="rptReason"]:checked')||{}).value || reasons[0];
    var detail = document.getElementById('rptDetail').value.trim();
    var t = type, tName = targetName;
    if(general){
      t = document.getElementById('rptType').value;
      tName = document.getElementById('rptTarget').value.trim();
      if(!tName){ tradyToast('신고 대상을 입력해 주세요.'); return; }
    }
    var payload = { targetType: t, targetNum: (targetNum!=null?Number(targetNum):null), targetName: tName, reasonCode: reason, detail: detail };
    var submitBtn = document.getElementById('rptSubmit');
    if(submitBtn) submitBtn.disabled = true;
    fetch('/api/reports', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
      .then(function(r){ return r.json().catch(function(){ return { ok: r.ok }; }); })
      .then(function(res){
        close();
        if(res && res.ok === false){ tradyToast(res.msg || '신고 접수에 실패했습니다.'); }
        else { tradyToast('신고가 접수되었습니다. 검토 후 조치할게요.'); }
      })
      .catch(function(){ close(); tradyToast('신고 접수 중 오류가 발생했습니다.'); });
  };
}

/* 간단 토스트 */
function tradyToast(msg){
  var t = document.createElement('div');
  t.className = 'rpt-toast';
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(function(){ t.classList.add('show'); });
  setTimeout(function(){ t.classList.remove('show'); setTimeout(function(){ t.remove(); }, 300); }, 2400);
}
