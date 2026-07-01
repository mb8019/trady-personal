/* ===== 마이페이지(mypage) 스크립트 ===== */
tradyInitHeader('mypage');

(function(){
  var T = window.TRADY, d = window.TRADY_DATA;
  var tab = T.param('tab') || 'profile';

  var navDefs = [['profile','프로필'],['listings','판매 상품'],['trades','거래 내역'],['wishlist','찜한 상품'],['reviews','거래 후기'],['settings','계정 설정']];
  var meta = {
    profile:['마이페이지','내 활동과 거래 현황을 한눈에'],
    listings:['판매 상품','내가 등록한 상품'],
    trades:['거래 내역','구매·판매 내역을 확인하세요'],
    wishlist:['찜한 상품','관심 있게 본 상품'],
    reviews:['거래 후기','거래 상대에게 받은 후기'],
    settings:['계정 설정','프로필과 알림 설정']
  };
  var statusColor = {'판매중':'st-sold','예약중':'st-reserved','거래완료':'st-done'};

  var myListings = [
    {id:101,title:'아이폰 13 미니 128GB 풀구성',price:540000,status:'판매중',icon:'📱',th:'th-elec'},
    {id:102,title:'게이밍 모니터 27인치 144Hz',price:180000,status:'예약중',icon:'💻',th:'th-elec'},
    {id:103,title:'캠핑 의자 2개 세트',price:35000,status:'판매중',icon:'⛺',th:'th-sports'},
    {id:104,title:'에어팟 프로 2세대',price:190000,status:'거래완료',icon:'🎧',th:'th-elec'}
  ];
  var trades = [
    {type:'buy',title:'아이폰 14 Pro 256GB 딥퍼플',price:850000,counter:'이서준',status:'거래완료',date:'2026.06.20',icon:'📱',th:'th-elec'},
    {type:'buy',title:'나이키 에어포스1 270',price:65000,counter:'박지훈',status:'거래완료',date:'2026.06.12',icon:'👟',th:'th-fashion'},
    {type:'sell',title:'에어팟 프로 2세대',price:190000,counter:'최유리',status:'거래완료',date:'2026.06.05',icon:'🎧',th:'th-elec'},
    {type:'buy',title:'다이슨 V11 무선청소기',price:230000,counter:'정호연',status:'예약중',date:'2026.06.28',icon:'🧹',th:'th-elec'}
  ];
  var reviews = [
    {name:'김민지',rating:5,date:'2026.06.11',text:'약속 시간 잘 지키시고 물건도 설명 그대로였어요. 또 거래하고 싶습니다!'},
    {name:'이서준',rating:5,date:'2026.06.05',text:'상태 좋은 제품을 합리적인 가격에 잘 샀습니다. 포장도 꼼꼼하셨어요.'},
    {name:'박지훈',rating:4,date:'2026.05.28',text:'응답이 조금 늦었지만 거래 자체는 만족스러웠어요. 감사합니다.'}
  ];
  var notif = { chat:true, deal:true, marketing:false };
  var tradeFilter='all', reviewScore=5;

  function renderNav(){
    document.getElementById('mpNav').innerHTML = navDefs.map(function(a){
      return '<button class="side-item'+(tab===a[0]?' on':'')+'" data-t="'+a[0]+'">'+a[1]+'</button>';
    }).join('');
    document.querySelectorAll('[data-t]').forEach(function(el){ el.onclick=function(){ tab=el.getAttribute('data-t'); render(); }; });
  }
  function stars(n){ return '<span style="color:#F0A500">'+'★'.repeat(n)+'</span><span style="color:#e3dadd">'+'★'.repeat(5-n)+'</span>'; }

  function render(){
    renderNav();
    document.getElementById('mpTitle').textContent = meta[tab][0];
    document.getElementById('mpSub').textContent = meta[tab][1];
    var c = document.getElementById('mpContent');
    if(tab==='profile') c.innerHTML = viewProfile();
    else if(tab==='listings') c.innerHTML = viewListings();
    else if(tab==='trades'){ c.innerHTML = viewTrades(); bindTrades(); }
    else if(tab==='wishlist') c.innerHTML = viewWishlist();
    else if(tab==='reviews'){ c.innerHTML = viewReviews(); bindReviews(); }
    else if(tab==='settings'){ c.innerHTML = viewSettings(); bindSettings(); }
  }

  function viewProfile(){
    var likedCount = d.items.filter(function(p){return window.tradyLikes[p.id];}).length;
    var stat = [['판매중',myListings.filter(function(p){return p.status==='판매중';}).length,'#1F9D6B'],
      ['거래완료',trades.filter(function(t){return t.status==='거래완료';}).length+myListings.filter(function(p){return p.status==='거래완료';}).length,'#2a2122'],
      ['찜한 상품',likedCount,'#D62F54'],['받은 후기',reviews.length,'#2a2122']];
    return '<div class="prof-card"><div class="pavatar">'+userSvg().replace('width="18" height="18"','width="40" height="40"')+'</div>'+
      '<div style="flex:1"><div class="pname"><b>'+d.user.name+'</b><span>@'+d.user.nickname+'</span></div>'+
      '<div class="pfollow"><span><b style="color:#2a2122">128</b> 팔로워</span><span><b style="color:#2a2122">64</b> 팔로잉</span></div>'+
      '<div class="pbar-wrap"><div class="pbar-top"><span style="color:#8a8082">평점</span><span class="v"><span style="color:#F0A500">★</span>4.3 <span style="color:#b0a6a8;font-weight:600">/ 5</span></span></div><div class="pbar"><i></i></div></div></div></div>'+
      '<div class="stats">'+stat.map(function(s){return '<div class="stat"><div class="l">'+s[0]+'</div><div class="v" style="color:'+s[2]+'">'+s[1]+'</div></div>';}).join('')+'</div>';
  }
  function viewListings(){
    return '<div class="mp-grid3">'+myListings.map(function(p){
      return '<div class="li-card" onclick="location.href=\'item-detail.html?id='+p.id+'\'">'+
        '<div class="li-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span><span class="status-badge '+statusColor[p.status]+'" style="position:absolute;top:10px;left:10px">'+p.status+'</span>'+
        '<button class="del" onclick="mpDelete(event,'+p.id+')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D62F54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg></button></div>'+
        '<div class="li-body"><div class="t">'+p.title+'</div><div class="p">'+T.won(p.price)+'</div></div></div>';
    }).join('')+'</div>';
  }
  window.mpDelete = function(e,id){ e.stopPropagation(); if(confirm('이 글을 삭제할까요?')){ myListings=myListings.filter(function(p){return p.id!==id;}); render(); } };

  function viewTrades(){
    var tabs=[['all','전체'],['buy','구매'],['sell','판매']];
    var list = trades.filter(function(t){ return tradeFilter==='all'||t.type===tradeFilter; });
    var sc={'거래완료':'st-done','예약중':'st-reserved','판매중':'st-sold'};
    return '<div class="trade-tabs">'+tabs.map(function(a){return '<button class="chip'+(tradeFilter===a[0]?' on':'')+'" data-tf="'+a[0]+'">'+a[1]+'</button>';}).join('')+'</div>'+
      '<div style="display:flex;flex-direction:column;gap:12px">'+list.map(function(t){
        var typeC = t.type==='buy'?'#2F7DD6':'#8E2042', typeBg=t.type==='buy'?'#E7F0FB':'#FBE8ED';
        return '<div class="trade-row" onclick="location.href=\'item-detail.html?id=1\'"><div class="timg '+t.th+'">'+t.icon+'</div>'+
          '<div style="min-width:0"><div style="display:flex;align-items:center;gap:8px"><span class="ttype" style="color:'+typeC+';background:'+typeBg+'">'+(t.type==='buy'?'구매':'판매')+'</span><span class="ttitle">'+t.title+'</span></div>'+
          '<div class="tmeta">'+(t.type==='buy'?'판매자':'구매자')+' '+t.counter+' · '+t.date+'</div></div>'+
          '<div class="tprice"><div class="pr">'+T.won(t.price)+'</div><span class="status-badge '+(sc[t.status]||'st-sold')+'" style="font-size:11px">'+t.status+'</span></div></div>';
      }).join('')+'</div>';
  }
  function bindTrades(){ document.querySelectorAll('[data-tf]').forEach(function(b){ b.onclick=function(){ tradeFilter=b.getAttribute('data-tf'); render(); }; }); }

  function viewWishlist(){
    var liked = d.items.filter(function(p){return window.tradyLikes[p.id];});
    if(liked.length===0) return '<div class="empty"><div class="ico">🤍</div><div class="t">아직 찜한 상품이 없어요</div><div class="s">마음에 드는 상품에 ♥를 눌러보세요</div><a class="btn btn-primary" href="item-list.html" style="margin-top:18px;padding:11px 22px">상품 둘러보기</a></div>';
    return '<div class="mp-grid3">'+liked.map(function(p){
      return '<div class="li-card" onclick="location.href=\'item-detail.html?id='+p.id+'\'"><div class="li-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span></div><div class="li-body"><div class="t">'+p.title+'</div><div class="p">'+T.won(p.price)+'</div></div></div>';
    }).join('')+'</div>';
  }

  function viewReviews(){
    return '<div style="display:flex;flex-direction:column;gap:14px">'+
      '<div class="rev-form"><div style="font-size:15px;font-weight:800;margin-bottom:14px">거래 후기 작성</div>'+
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><span style="font-size:13.5px;color:#8a8082">별점</span><div class="rev-stars" id="revStars"></div><span style="font-size:14px;font-weight:800;color:#D62F54;margin-left:4px" id="revScoreLabel">'+reviewScore+'.0</span></div>'+
        '<textarea class="input" id="revText" rows="3" placeholder="거래 경험을 남겨주세요 (시간 약속, 상품 상태, 친절도 등)"></textarea>'+
        '<div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn btn-primary" id="revSubmit" style="padding:11px 26px;font-size:14px">후기 등록</button></div></div>'+
      reviews.map(function(r){
        return '<div class="rev"><div class="top"><div class="avatar" style="width:42px;height:42px">'+userSvg()+'</div><div style="flex:1"><div class="nm">'+r.name+'</div><div class="stars">'+stars(r.rating)+'</div></div><span class="date">'+r.date+'</span></div><div class="txt">'+r.text+'</div></div>';
      }).join('')+'</div>';
  }
  function bindReviews(){
    function renderStars(){ document.getElementById('revStars').innerHTML=[1,2,3,4,5].map(function(n){return '<button data-s="'+n+'" style="color:'+(n<=reviewScore?'#F0A500':'#d8cdd0')+'">'+(n<=reviewScore?'★':'☆')+'</button>';}).join(''); document.getElementById('revScoreLabel').textContent=reviewScore+'.0'; document.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){reviewScore=+b.getAttribute('data-s');renderStars();};}); }
    renderStars();
    document.getElementById('revSubmit').onclick=function(){ var t=document.getElementById('revText').value.trim(); if(!t) return; reviews.unshift({name:d.user.name,rating:reviewScore,date:'2026.06.30',text:t}); reviewScore=5; render(); };
  }

  function viewSettings(){
    function tg(on){ return 'background:'+(on?'#D62F54':'#ddd2d6')+'"><i style="left:'+(on?'25px':'3px'); }
    return '<div class="flex-col">'+
      '<div class="set-box"><h3>기본 정보</h3>'+
        '<div class="set-field"><div class="l">이름 <span style="color:#c3b4b8">(변경 불가)</span></div><div class="set-readonly">'+d.user.name+'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c3b4b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:auto"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div></div>'+
        '<div class="set-field"><div class="l">닉네임</div><input class="input" id="setNick" value="'+d.user.name+'"></div>'+
        '<div class="set-field"><div class="l">이메일</div><input class="input" value="'+d.user.email+'"></div>'+
        '<div class="set-field" style="margin-bottom:0"><div class="l">전화번호</div><input class="input" value="010-1234-5678"></div></div>'+
      '<div class="set-box"><h3>비밀번호 변경</h3><div class="set-field"><div class="l">새 비밀번호</div><input class="input" type="password" placeholder="새 비밀번호 입력"></div><div class="set-field" style="margin-bottom:0"><div class="l">새 비밀번호 확인</div><input class="input" type="password" placeholder="새 비밀번호 다시 입력"></div></div>'+
      '<div class="set-box"><h3>집 주소</h3><div class="set-field"><div class="l">기본 주소</div><input class="input" value="서울특별시 강남구 테헤란로 123"></div><div class="set-field" style="margin-bottom:0"><div class="l">상세 주소</div><input class="input" value="101동 1004호"></div></div>'+
      '<div class="set-box"><h3>알림 설정</h3>'+
        toggleRow('chat','채팅 알림','새로운 채팅 메시지 알림')+toggleRow('deal','거래 알림','관심 상품 가격 변동 및 거래 알림')+toggleRow('marketing','마케팅 수신','이벤트·혜택 소식 받기')+'</div>'+
      '<button class="btn btn-primary" id="setSave" style="align-self:flex-end;padding:14px 34px">변경사항 저장</button></div>';
  }
  function toggleRow(key,label,desc){
    var on=notif[key];
    return '<div class="toggle-row"><div><div class="tl">'+label+'</div><div class="td">'+desc+'</div></div><button class="tg" data-tg="'+key+'" style="background:'+(on?'#D62F54':'#ddd2d6')+'"><i style="left:'+(on?'25px':'3px')+'"></i></button></div>';
  }
  function bindSettings(){
    document.querySelectorAll('[data-tg]').forEach(function(b){ b.onclick=function(){ var k=b.getAttribute('data-tg'); notif[k]=!notif[k]; render(); }; });
    document.getElementById('setSave').onclick=function(){
      var nick=document.getElementById('setNick').value.trim();
      if(nick){ document.getElementById('sideName').textContent=nick; }
      alert('저장되었습니다. (데모)');
    };
  }

  render();
})();
