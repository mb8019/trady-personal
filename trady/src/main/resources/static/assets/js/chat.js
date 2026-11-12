/* ===== 채팅(chat) 스크립트 =====
   GET/POST /api/chat/rooms, /api/chat/rooms/{roomNum}/messages 로 실제 DB 연동.
   자동 응답(더미) 없음 — 상대방은 실제 로그인한 다른 사용자여야 메시지가 옵니다.
   실시간 소켓이 없으므로 짧은 주기 폴링으로 상대 메시지/안읽음을 반영합니다. */
tradyInitHeader('chat');

(function(){
  var login = window.TRADY_LOGIN || {};
  var myNum = login.userNum;

  if(myNum == null){
    alert('로그인 후 이용 가능합니다.');
    location.href = '/member/login';
    return;
  }

  var rooms = [];          // 서버가 준 방 목록 원본
  var cur = null;          // 현재 선택된 roomNum
  var filter = '전체';
  var msgCache = [];       // 현재 방 메시지 캐시
  var listTimer = null, roomTimer = null;
  var shellKey = null;     // 대화방 껍데기 재생성 여부 판단 키 (방/상태 바뀔 때만 재생성)

  function esc(s){ return (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function won(n){ return Number(n||0).toLocaleString()+'원'; }
  function nowTime(ts){
    var d = ts ? new Date(ts) : new Date();
    var h=d.getHours(), ap=h<12?'오전':'오후'; h=h%12||12;
    return ap+' '+h+':'+String(d.getMinutes()).padStart(2,'0');
  }
  function roomOf(id){ for(var i=0;i<rooms.length;i++) if(String(rooms[i].roomNum)===String(id)) return rooms[i]; return null; }

  /* ===== 방 목록 ===== */
  function renderFilters(){
    document.getElementById('chatFilters').innerHTML = ['전체','안 읽음','판매','구매'].map(function(f){
      return '<button class="cf'+(filter===f?' on':'')+'" data-f="'+f+'">'+f+'</button>';
    }).join('');
    document.querySelectorAll('[data-f]').forEach(function(b){ b.onclick=function(){ filter=b.getAttribute('data-f'); renderFilters(); renderRooms(); }; });
  }

  function visibleRooms(){
    return rooms.filter(function(r){
      var role = String(r.sellerNum)===String(myNum) ? 'sell' : 'buy';
      if(filter==='안 읽음') return (r.unreadCount||0) > 0;
      if(filter==='판매') return role==='sell';
      if(filter==='구매') return role==='buy';
      return true;
    });
  }

  function renderRooms(){
    var list = visibleRooms();
    var box = document.getElementById('chatRooms');
    if(!list.length){
      box.innerHTML = '<div class="empty" style="margin:10px"><div class="ico">💬</div><div class="t">진행 중인 채팅이 없어요</div><div class="s">관심 상품에서 채팅을 시작해 보세요</div></div>';
      return;
    }
    box.innerHTML = list.map(function(r){
      var on = String(r.roomNum)===String(cur);
      var unread = (!on && r.unreadCount>0) ? '<span class="runread">'+r.unreadCount+'</span>' : '';
      return '<div class="room'+(on?' on':'')+'" data-room="'+r.roomNum+'"><div class="ravatar th-elec" style="font-size:22px">'+userSvg()+'</div>'+
        '<div style="flex:1;min-width:0"><div class="rtop"><span class="rname">'+esc(r.opponentName||'상대')+'</span><span class="rtime">'+(r.updatedAt?fmtDate(r.updatedAt):'')+'</span></div>'+
        '<div class="rlast"><span>'+esc(r.lastMessage||'대화를 시작해 보세요')+'</span>'+unread+'</div></div></div>';
    }).join('');
    document.querySelectorAll('[data-room]').forEach(function(el){
      el.onclick = function(){ selectRoom(el.getAttribute('data-room')); };
    });
  }

  function fmtDate(ts){
    var d=new Date(ts); if(isNaN(d)) return '';
    var now=new Date();
    if(d.toDateString()===now.toDateString()) return nowTime(ts);
    return (d.getMonth()+1)+'월 '+d.getDate()+'일';
  }

  function syncBadge(){
    var total=0; rooms.forEach(function(r){ total += (r.unreadCount||0); });
    try { localStorage.setItem('trady_chat_unread', String(total)); } catch(e){}
    if(typeof tradyUpdateBadges==='function') tradyUpdateBadges();
  }

  function loadRooms(preserveSelection){
    return fetch('/api/chat/rooms?userNum='+myNum)
      .then(function(r){ return r.ok ? r.json() : []; })
      .then(function(list){
        rooms = list||[];
        syncBadge();
        renderRooms();
        // 넓은 화면은 첫 대화방을 바로 열고, 휴대폰에서는 목록부터 보여 준다
        if(!preserveSelection && cur==null && rooms.length && !narrow()){ selectRoom(rooms[0].roomNum); }
        else if(cur!=null && !roomOf(cur)){ cur=null; setOpen(false); renderRoom(); }
      })
      .catch(function(){ /* 네트워크 오류 시 조용히 무시 (폴링) */ });
  }

  /* ===== 대화방 ===== */
  /* 휴대폰(720px 이하)에서는 목록과 대화방을 한 화면씩 보여 준다: body.chat-open = 대화방 화면 */
  function narrow(){ return window.matchMedia('(max-width:720px)').matches; }
  function setOpen(on){ document.body.classList.toggle('chat-open', !!on); }
  function closeRoom(){
    cur = null; shellKey = null;
    if(roomTimer){ clearInterval(roomTimer); roomTimer = null; }
    setOpen(false);
    renderRooms();
    renderRoom();
  }
  function selectRoom(roomNum){
    cur = String(roomNum);
    setOpen(true);
    shellKey = null;   // 방을 바꾸면 껍데기 강제 재생성
    renderRooms();
    loadMessages(true);
    if(roomTimer) clearInterval(roomTimer);
    roomTimer = setInterval(function(){ if(!document.hidden) loadMessages(false); }, 4000);
  }

  function renderRoomShell(){
    var r = roomOf(cur);
    if(!r){
      document.getElementById('chatRoom').innerHTML = '<div class="empty" style="margin:auto"><div class="ico">💬</div><div class="t">채팅을 선택해 주세요</div></div>';
      return;
    }
    var isSeller = String(r.sellerNum)===String(myNum);
    var doneBadge = r.itemStatus===3 ? '<span class="pdone">거래완료</span>' : '';
    var completeBtn = (isSeller && r.itemStatus!==3)
      ? '<button class="btn btn-ghost" id="crComplete" style="padding:9px 16px;font-size:13px;border-radius:10px;margin-right:8px">✓ 판매완료</button>' : '';
    var reviewBtn = (r.itemStatus===3)
      ? '<button class="btn btn-ghost" id="crReview" style="padding:9px 16px;font-size:13px;border-radius:10px;margin-right:8px">⭐ 거래후기 작성</button>' : '';
    document.getElementById('chatRoom').innerHTML =
      '<div class="cr-head"><button class="cr-back" id="crBack" aria-label="채팅 목록으로"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg></button>'+
        '<div class="avatar" style="width:40px;height:40px;font-size:20px">'+userSvg()+'</div>'+
        '<div><div style="display:flex;align-items:center;gap:7px"><span class="nm">'+esc(r.opponentName||'상대')+'</span><button class="report-btn" id="crReport" style="margin-left:4px">🚨 신고</button></div></div></div>'+
      '<div class="cr-prod"><div class="pimg th-elec">📦</div><div class="pinfo"><div style="display:flex;align-items:center;gap:8px"><span class="ptitle">'+esc(r.itemTitle||'삭제된 상품')+'</span>'+doneBadge+'</div><div class="pprice">'+(r.itemPrice!=null?won(r.itemPrice):'')+'</div></div>'+
        completeBtn+reviewBtn+
        (r.itemNum? '<a class="btn btn-ghost" href="/item-detail.html?id='+r.itemNum+'" style="padding:9px 16px;font-size:13px;border-radius:10px">상품 보기</a>' : '')+'</div>'+
      '<div class="cr-msgs" id="crMsgs"></div>'+
      '<div class="cr-input"><div class="box"><input id="crInput" placeholder="메시지를 입력하세요" autocomplete="off" maxlength="600"></div><button class="send" id="crSend">전송</button></div>';
    document.getElementById('crSend').onclick = send;
    document.getElementById('crBack').onclick = closeRoom;
    document.getElementById('crInput').onkeydown = function(e){ if(e.key==='Enter'){ e.preventDefault(); send(); } };
    var completeEl = document.getElementById('crComplete');
    var reportEl = document.getElementById('crReport');
    var reviewEl = document.getElementById('crReview');
    if(reviewEl) reviewEl.onclick = function(){ openReviewModal(r); };
    if(reportEl) reportEl.onclick = function(){ tradyReport('USERS', null, r.opponentName||'상대'); };
    if(completeEl) completeEl.onclick = function(){
      if(!confirm('판매완료 처리하시겠습니까?')) return;
      completeEl.disabled = true;
      fetch('/api/chat/rooms/'+cur+'/complete-sale', { method:'POST' })
        .then(function(resp){ return resp.json().catch(function(){ return {ok:false}; }); })
        .then(function(res){
          if(res && res.ok){ tradyToast('판매완료 처리되었습니다.'); loadRooms(true).then(function(){ renderRoom(); }); }
          else { completeEl.disabled=false; tradyToast((res&&res.msg)||'처리에 실패했습니다.'); }
        })
        .catch(function(){ completeEl.disabled=false; tradyToast('처리 중 오류가 발생했습니다.'); });
    };
  }

  function renderRoom(){ ensureShell(); renderMessages(); }

  /* 폴링 중 입력 내용이 지워지지 않도록: 방/상태가 바뀔 때만 껍데기를 다시 그린다.
     그대로일 때는 입력창을 건드리지 않는다. */
  function ensureShell(){
    var r = roomOf(cur);
    var key = r ? (cur + ':' + (r.itemStatus||'') ) : '__none__';
    if(key === shellKey && document.getElementById('crMsgs')) return; // 이미 동일 껍데기 → 유지
    shellKey = key;
    renderRoomShell();
  }

  /* 거래완료 후 거래후기 작성 모달 (상대방 대상) */
  function openReviewModal(r){
    var targetNum = String(r.sellerNum)===String(myNum) ? r.buyerNum : r.sellerNum;
    if(targetNum==null){ tradyToast('상대 정보를 찾을 수 없어요.'); return; }
    var old=document.getElementById('revModal'); if(old) old.remove();
    var score=5;
    var m=document.createElement('div'); m.id='revModal';
    m.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:9999';
    m.innerHTML='<div style="background:#fff;border-radius:18px;width:400px;max-width:92vw;padding:26px">'+
      '<div style="font-size:17px;font-weight:800;margin-bottom:6px">거래 후기 작성</div>'+
      '<div style="font-size:13px;color:#8a8082;margin-bottom:16px">'+esc(r.opponentName||'상대')+'님과의 거래는 어떠셨나요?</div>'+
      '<div id="revStars" style="display:flex;gap:4px;font-size:30px;margin-bottom:16px"></div>'+
      '<textarea id="revText" rows="4" maxlength="300" placeholder="거래 경험을 남겨주세요" style="width:100%;border:1px solid #e3d5da;border-radius:12px;padding:12px;font-size:14px;resize:none;box-sizing:border-box"></textarea>'+
      '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">'+
        '<button id="revCancel" class="btn" style="border:1px solid #e3d5da;background:#fff;padding:10px 18px">취소</button>'+
        '<button id="revOk" class="btn btn-primary" style="padding:10px 20px">등록</button></div></div>';
    document.body.appendChild(m);
    function paint(){ document.getElementById('revStars').innerHTML=[1,2,3,4,5].map(function(n){return '<span data-s="'+n+'" style="cursor:pointer;color:'+(n<=score?'#F0A500':'#dcd2d5')+'">★</span>';}).join(''); document.querySelectorAll('#revStars [data-s]').forEach(function(s){ s.onclick=function(){ score=+s.getAttribute('data-s'); paint(); }; }); }
    paint();
    m.onclick=function(e){ if(e.target===m) m.remove(); };
    document.getElementById('revCancel').onclick=function(){ m.remove(); };
    document.getElementById('revOk').onclick=function(){
      var txt=document.getElementById('revText').value.trim();
      if(!txt){ tradyToast('후기 내용을 입력해 주세요.'); return; }
      fetch('/api/reviews',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({itemNum:r.itemNum,targetNum:targetNum,score:score,content:txt})})
        .then(function(resp){return resp.json().catch(function(){return{ok:false};});})
        .then(function(res){ if(res&&res.ok){ m.remove(); tradyToast('후기가 등록되었습니다.'); } else { tradyToast((res&&res.msg)||'등록에 실패했습니다.'); } })
        .catch(function(){ tradyToast('등록 중 오류가 발생했습니다.'); });
    };
  }

  function renderMessages(){
    var wrap = document.getElementById('crMsgs');
    if(!wrap) return;
    if(!msgCache.length){
      wrap.innerHTML = '<div class="msg sys"><div class="msg-sys">채팅이 시작되었어요. 안전한 거래를 위해 무리한 가격 할인이나 선입금은 주의해 주세요.</div></div>';
      return;
    }
    var atBottom = (wrap.scrollTop + wrap.clientHeight) >= (wrap.scrollHeight - 20);
    wrap.innerHTML = msgCache.map(function(m){
      var mine = String(m.senderNum)===String(myNum);
      var unread = (mine && m.isRead==='N') ? '<span class="msg-unread">1</span>' : '';
      return '<div class="msg '+(mine?'me':'them')+'"><div class="msg-line"><div class="bubble">'+esc(m.content)+'</div>'+
        '<div class="msg-meta">'+unread+'<span class="msg-time">'+nowTime(m.createdAt)+'</span></div></div></div>';
    }).join('');
    if(atBottom || msgCache._justSent) wrap.scrollTop = wrap.scrollHeight;
    msgCache._justSent = false;
  }

  function loadMessages(scrollToBottom){
    if(cur==null) return;
    return fetch('/api/chat/rooms/'+cur+'/messages?userNum='+myNum)
      .then(function(r){ return r.ok ? r.json() : []; })
      .then(function(list){
        msgCache = list||[];
        if(scrollToBottom) msgCache._justSent = true;
        renderRoom();
        loadRooms(true);   // 목록의 안읽음/마지막 메시지 동기화
      })
      .catch(function(){});
  }

  function send(){
    var input = document.getElementById('crInput');
    var text = input.value.trim();
    if(!text || cur==null) return;
    input.value='';
    var sendBtn = document.getElementById('crSend');
    if(sendBtn) sendBtn.disabled = true;
    fetch('/api/chat/rooms/'+cur+'/messages', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ content: text })
    }).then(function(r){ return r.json().catch(function(){ return {ok:false}; }); })
      .then(function(res){
        if(!res || res.ok===false){ tradyToast((res&&res.msg)||'전송에 실패했습니다.'); input.value=text; return; }
        msgCache._justSent=true; loadMessages(true);
      })
      .catch(function(){ tradyToast('전송에 실패했습니다.'); input.value=text; })
      .finally(function(){ if(sendBtn) sendBtn.disabled=false; });
  }

  /* ===== 시작 ===== */
  renderFilters();
  renderRoom();
  loadRooms(false).then(function(){
    // 상품 상세 "채팅하기" 에서 ?room= 으로 들어온 경우 해당 방을 바로 선택
    var q = new URLSearchParams(location.search).get('room');
    if(q && roomOf(q)) selectRoom(q);
  });
  if(listTimer) clearInterval(listTimer);
  // 대화방이 열려 있으면 loadMessages가 4초마다 목록도 갱신하므로 중복 요청 생략, 다른 탭을 볼 때도 생략
  listTimer = setInterval(function(){ if(!document.hidden && cur==null) loadRooms(true); }, 6000);
  // 탭으로 돌아오면 바로 갱신
  document.addEventListener('visibilitychange', function(){
    if(document.hidden) return;
    if(cur!=null) loadMessages(false); else loadRooms(true);
  });
})();
