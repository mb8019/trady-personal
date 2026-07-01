/* ===== 채팅(chat) 스크립트 ===== */
tradyInitHeader('chat');

(function(){
  var rooms = {
    r1:{ name:'이서준', region:'서울 강남구', rate:'★4.3', product:'아이폰 14 Pro 256GB 딥퍼플', price:'850,000원', icon:'📱', th:'th-elec', unread:2, time:'방금' },
    r2:{ name:'김민지', region:'경기 성남시', rate:'★3.9', product:'LG 그램 16인치 노트북', price:'720,000원', icon:'💻', th:'th-elec', unread:0, time:'오전 11:10' },
    r3:{ name:'박지훈', region:'서울 마포구', rate:'★4.1', product:'에어팟 프로 2세대', price:'190,000원', icon:'🎧', th:'th-elec', unread:1, time:'어제' },
    r4:{ name:'최유리', region:'서울 송파구', rate:'★4.0', product:'캠핑 의자 2개 세트', price:'나눔', icon:'⛺', th:'th-sports', unread:0, time:'6월 22일' }
  };
  var threads = {
    r1:[ {f:'sys',t:'이서준님과의 채팅이 시작되었어요. 거래 예절을 지켜주세요!'},
         {f:'me',t:'안녕하세요! 아이폰 14 Pro 아직 판매하시나요?',tm:'오후 2:14'},
         {f:'them',t:'네 판매중입니다 :)',tm:'오후 2:15'},
         {f:'me',t:'혹시 80만원에 가능할까요?',tm:'오후 2:16'},
         {f:'them',t:'상태가 거의 새것이라 83만원까지는 맞춰드릴 수 있어요!',tm:'오후 2:18'} ],
    r2:[ {f:'sys',t:'채팅이 시작되었어요.'}, {f:'them',t:'그램 노트북 직거래 가능할까요?',tm:'오전 11:02'}, {f:'me',t:'네 강남역에서 가능합니다!',tm:'오전 11:10'} ],
    r3:[ {f:'sys',t:'채팅이 시작되었어요.'}, {f:'them',t:'에어팟 프로 택배 가능한가요?',tm:'어제'} ],
    r4:[ {f:'sys',t:'채팅이 시작되었어요.'}, {f:'me',t:'캠핑 의자 나눔 받고 싶어요!',tm:'6월 22일'}, {f:'them',t:'넵 가져가세요~',tm:'6월 22일'} ]
  };
  var replies = { r1:'네 그 가격이면 거래 가능해요! 언제 시간 괜찮으세요?', r2:'넵 확인했습니다 :)', r3:'택배 가능합니다~ 주소 보내주세요!', r4:'넵 편하게 가져가세요!' };
  var cur = 'r1', filter='전체';
  var order = ['r1','r2','r3','r4'];

  function lastOf(id){ var a=threads[id]; for(var i=a.length-1;i>=0;i--) if(a[i].f!=='sys') return a[i].t; return ''; }

  function renderFilters(){
    document.getElementById('chatFilters').innerHTML = ['전체','안 읽음','판매','구매'].map(function(f){
      return '<button class="cf'+(filter===f?' on':'')+'" data-f="'+f+'">'+f+'</button>';
    }).join('');
    document.querySelectorAll('[data-f]').forEach(function(b){ b.onclick=function(){ filter=b.getAttribute('data-f'); renderRooms(); renderFilters(); }; });
  }
  function renderRooms(){
    var list = order.filter(function(id){
      var r=rooms[id];
      if(filter==='안 읽음') return r.unread>0;
      if(filter==='판매') return id==='r2'||id==='r4';
      if(filter==='구매') return id==='r1'||id==='r3';
      return true;
    });
    document.getElementById('chatRooms').innerHTML = list.map(function(id){
      var r=rooms[id], on=id===cur;
      return '<div class="room'+(on?' on':'')+'" data-room="'+id+'"><div class="ravatar '+r.th+'" style="font-size:22px">'+r.icon+'</div>'+
        '<div style="flex:1;min-width:0"><div class="rtop"><span class="rname">'+r.name+'</span><span class="rregion">'+r.region+'</span><span class="rtime">'+r.time+'</span></div>'+
        '<div class="rlast"><span>'+lastOf(id)+'</span>'+(!on&&r.unread>0?'<span class="runread">'+r.unread+'</span>':'')+'</div></div></div>';
    }).join('');
    document.querySelectorAll('[data-room]').forEach(function(el){ el.onclick=function(){ cur=el.getAttribute('data-room'); renderRoom(); renderRooms(); }; });
  }
  function renderRoom(){
    var r=rooms[cur];
    var msgs = threads[cur].map(function(m){
      if(m.f==='sys') return '<div class="msg sys"><div class="msg-sys">'+m.t+'</div></div>';
      var unread = m.f==='me'&&m.read===false ? '<span class="msg-unread">1</span>':'';
      return '<div class="msg '+m.f+'"><div class="msg-line"><div class="bubble">'+m.t+'</div><div class="msg-meta">'+unread+'<span class="msg-time">'+(m.tm||'')+'</span></div></div></div>';
    }).join('');
    document.getElementById('chatRoom').innerHTML =
      '<div class="cr-head"><div class="avatar" style="width:40px;height:40px;font-size:20px" >'+userSvg()+'</div>'+
        '<div><div style="display:flex;align-items:center;gap:7px"><span class="nm">'+r.name+'</span><span class="rate">'+r.rate+'</span></div><div class="rg">'+r.region+'</div></div></div>'+
      '<div class="cr-prod"><div class="pimg '+r.th+'">'+r.icon+'</div><div class="pinfo"><div style="display:flex;align-items:center;gap:8px"><span class="status-badge st-sold">판매중</span><span class="ptitle">'+r.product+'</span></div><div class="pprice">'+r.price+'</div></div>'+
        '<a class="btn btn-ghost" href="item-detail.html?id=1" style="padding:9px 16px;font-size:13px;border-radius:10px">상품 보기</a></div>'+
      '<div class="cr-msgs" id="crMsgs"><div class="cr-date"><span>2026년 6월 25일</span></div>'+msgs+'</div>'+
      '<div class="cr-quick">'+['네고 가능한가요?','직거래 가능할까요?','택배 되나요?','지금 거래 가능해요'].map(function(q){return '<button class="qchip" data-q="'+q+'">'+q+'</button>';}).join('')+'</div>'+
      '<div class="cr-input"><div class="box"><input id="crInput" placeholder="메시지를 입력하세요"></div><button class="send" id="crSend">전송</button></div>';
    scrollDown();
    document.getElementById('crSend').onclick = send;
    document.getElementById('crInput').onkeydown = function(e){ if(e.key==='Enter'){ e.preventDefault(); send(); } };
    document.querySelectorAll('[data-q]').forEach(function(b){ b.onclick=function(){ sendText(b.getAttribute('data-q')); }; });
  }
  function scrollDown(){ var el=document.getElementById('crMsgs'); if(el) el.scrollTop=el.scrollHeight; }
  function nowTime(){ var d=new Date(),h=d.getHours(),ap=h<12?'오전':'오후'; h=h%12||12; return ap+' '+h+':'+String(d.getMinutes()).padStart(2,'0'); }
  function send(){ var i=document.getElementById('crInput'); var t=i.value.trim(); if(!t) return; sendText(t); i.value=''; }
  function sendText(t){
    var msg={f:'me',t:t,tm:nowTime(),read:false};
    threads[cur].push(msg); renderRoom();
    // 카카오톡식 읽음 처리 + 자동 답장
    setTimeout(function(){
      msg.read=true;
      threads[cur].push({f:'them',t:replies[cur]||'넵 확인했습니다!',tm:nowTime()});
      renderRoom(); renderRooms();
    }, 2400);
  }
  renderFilters(); renderRooms(); renderRoom();
})();
