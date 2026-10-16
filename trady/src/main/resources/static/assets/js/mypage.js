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

  var myListings = [];
  var trades = [];
  var reviews = [];
  var notif = { chat:true, deal:true, marketing:false };
  var tradeFilter='all', reviewScore=5;
  var wishItems = [];

  // ItemVO → 카드용 정규화
  var CAT_ICON = {'전자제품':['th-elec','📱'],'의류':['th-fashion','👕'],'가구/인테리어':['th-furniture','🛋️'],'스포츠/레저':['th-sports','⚽'],'도서':['th-hobby','📚'],'자동차':['th-car','🚗']};
  var STATUS_LABEL = {1:'판매중',2:'예약중',3:'거래완료'};
  function mMajorOf(sub){ var C=d.categories||{}; for(var m in C){ if((C[m]||[]).indexOf(sub)>=0) return m; } return null; }
  function mIcon(c){ var mj=mMajorOf(c)||c; return CAT_ICON[mj]||['th-elec','📦']; }
  function normItem(v){ var ic=mIcon(v.cateName); return { id:v.itemNum, title:v.title||'', price:v.price||0, th:ic[0], icon:(v.thumbnail?'':ic[1]), thumbnail:v.thumbnail||'', status:STATUS_LABEL[v.status]||'판매중' }; }
  function loadMine(){ fetch('/api/items/mine').then(function(r){return r.ok?r.json():[];}).then(function(l){ myListings=(l||[]).map(normItem); if(tab==='listings'||tab==='profile') render(); }).catch(function(){ myListings=[]; }); }
  function loadWish(){ fetch('/api/items/wish').then(function(r){return r.ok?r.json():[];}).then(function(l){ wishItems=(l||[]).map(normItem); if(tab==='wishlist'||tab==='profile') render(); }).catch(function(){ wishItems=[]; }); }
  function fmtD(ts){ if(!ts) return ''; var x=new Date(ts); if(isNaN(x)) return ''; return x.getFullYear()+'.'+String(x.getMonth()+1).padStart(2,'0')+'.'+String(x.getDate()).padStart(2,'0'); }
  // 거래후기: 내가 받은 후기 (targetNum = 로그인 userNum)
  function loadReviews(){
    var uid = d.user && d.user.userNum; if(uid==null) return;
    fetch('/api/reviews/received?targetNum='+uid).then(function(r){return r.ok?r.json():[];})
      .then(function(l){ reviews=(l||[]).map(function(v){ return { name:v.writerName||'익명', rating:v.score||0, date:fmtD(v.createdAt), text:v.content||'' }; }); render(); })
      .catch(function(){ reviews=[]; });
  }
  // 거래내역: 완료된 거래(TRADE)
  function loadTrades(){
    var uid = d.user && d.user.userNum;
    fetch('/api/trades/mine').then(function(r){return r.ok?r.json():[];})
      .then(function(l){ trades=(l||[]).map(function(v){ var sell=(uid!=null&&String(v.sellerNum)===String(uid)); return { type:sell?'sell':'buy', title:v.itemTitle||'', price:v.itemPrice||0, counter:v.opponentName||'상대', date:v.tradeDate||'', id:v.itemNum, status:'거래완료', th:'th-elec', icon:'📦' }; }); render(); })
      .catch(function(){ trades=[]; });
  }

  function renderNav(){
    document.getElementById('mpNav').innerHTML = navDefs.map(function(a){
      return '<button class="side-item'+(tab===a[0]?' on':'')+'" data-t="'+a[0]+'">'+a[1]+'</button>';
    }).join('');
    document.querySelectorAll('[data-t]').forEach(function(el){ el.onclick=function(){ tab=el.getAttribute('data-t'); render(); }; });
  }
  function stars(n){ return '<span style="color:#F0A500">'+'★'.repeat(n)+'</span><span style="color:#e3dadd">'+'★'.repeat(5-n)+'</span>'; }

  function render(){
    renderNav();
    var sn=document.getElementById('sideName'); if(sn) sn.textContent = d.user.name;
    syncAvatars();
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
    var likedCount = wishItems.length;
    var avg = reviews.length ? (reviews.reduce(function(s,r){return s+(r.rating||0);},0)/reviews.length) : 0;
    var pct = avg>0 ? Math.round(avg/5*100) : 0;
    var rateHtml = avg>0
      ? '<span class="v"><span style="color:#F0A500">★</span> <span style="color:#2a2122;font-weight:700">'+avg.toFixed(1)+'</span></span>'
      : '<span class="v"><span style="color:#e3dadd">★</span> <span style="color:#b0a6a8;font-weight:600">평가 없음</span></span>';
    var stat = [['판매중',myListings.filter(function(p){return p.status==='판매중';}).length,'#1F9D6B'],
      ['거래완료',trades.length+myListings.filter(function(p){return p.status==='거래완료' && !trades.some(function(t){return String(t.id)===String(p.id);});}).length,'#2a2122'],
      ['찜한 상품',likedCount,'#D62F54'],['받은 후기',reviews.length,'#2a2122']];
    return '<div class="prof-card"><div class="pavatar" style="overflow:hidden">'+avatarBig()+'</div>'+
      '<div style="flex:1"><div class="pname"><b>'+esc(d.user.name)+'</b><span>@'+esc(d.user.nickname)+'</span></div>'+
      '<div class="pfollow"><span><b style="color:#2a2122">0</b> 팔로워</span><span><b style="color:#2a2122">0</b> 팔로잉</span></div>'+
      '<div class="pbar-wrap"><div class="pbar-top"><span style="color:#8a8082">평점</span>'+rateHtml+'</div><div class="pbar"><i style="width:'+pct+'%"></i></div></div></div></div>'+
      '<div class="stats">'+stat.map(function(s){return '<div class="stat"><div class="l">'+s[0]+'</div><div class="v" style="color:'+s[2]+'">'+s[1]+'</div></div>';}).join('')+'</div>'+
      (aiInfo && aiInfo.lines ? tradyAiCard(aiInfo.lines, '내 거래 분석') : '');
  }
  function viewListings(){
    return '<div class="mp-grid3">'+myListings.map(function(p){
      var thumb = p.thumbnail
        ? '<div class="li-thumb" style="background:url('+esc(p.thumbnail)+') center/cover no-repeat">'
        : '<div class="li-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span>';
      return '<div class="li-card" onclick="location.href=\'item-detail.html?id='+p.id+'\'">'+
        thumb+'<span class="status-badge '+statusColor[p.status]+'" style="position:absolute;top:10px;left:10px">'+p.status+'</span>'+
        '<button class="del" onclick="mpDelete(event,'+p.id+')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D62F54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg></button></div>'+
        '<div class="li-body"><div class="t">'+esc(p.title)+'</div><div class="p">'+T.won(p.price)+'</div></div></div>';
    }).join('')+'</div>';
  }
  window.mpDelete = function(e,id){ e.stopPropagation(); if(confirm('이 상품을 삭제할까요?')){ fetch('/api/items/'+id,{method:'DELETE'}).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(){ myListings=myListings.filter(function(p){return p.id!==id;}); render(); }).catch(function(){ alert('삭제 실패'); }); } };

  function viewTrades(){
    var tabs=[['all','전체'],['buy','구매'],['sell','판매']];
    var list = trades.filter(function(t){ return tradeFilter==='all'||t.type===tradeFilter; });
    var sc={'거래완료':'st-done','예약중':'st-reserved','판매중':'st-sold'};
    return '<div class="trade-tabs">'+tabs.map(function(a){return '<button class="chip'+(tradeFilter===a[0]?' on':'')+'" data-tf="'+a[0]+'">'+a[1]+'</button>';}).join('')+'</div>'+
      '<div style="display:flex;flex-direction:column;gap:12px">'+list.map(function(t){
        var typeC = t.type==='buy'?'#2F7DD6':'#8E2042', typeBg=t.type==='buy'?'#E7F0FB':'#FBE8ED';
        return '<div class="trade-row" onclick="location.href=\'item-detail.html?id='+t.id+'\'"><div class="timg '+t.th+'">'+t.icon+'</div>'+
          '<div style="min-width:0"><div style="display:flex;align-items:center;gap:8px"><span class="ttype" style="color:'+typeC+';background:'+typeBg+'">'+(t.type==='buy'?'구매':'판매')+'</span><span class="ttitle">'+esc(t.title)+'</span></div>'+
          '<div class="tmeta">'+(t.type==='buy'?'판매자':'구매자')+' '+esc(t.counter)+(t.date?' · '+t.date:'')+'</div></div>'+
          '<div class="tprice"><div class="pr">'+T.won(t.price)+'</div><span class="status-badge '+(sc[t.status]||'st-sold')+'" style="font-size:11px">'+t.status+'</span></div></div>';
      }).join('')+'</div>';
  }
  function bindTrades(){ document.querySelectorAll('[data-tf]').forEach(function(b){ b.onclick=function(){ tradeFilter=b.getAttribute('data-tf'); render(); }; }); }

  function viewWishlist(){
    var liked = wishItems;
    if(liked.length===0) return '<div class="empty"><div class="ico">🤍</div><div class="t">아직 찜한 상품이 없어요</div><div class="s">마음에 드는 상품에 ♥를 눌러보세요</div><a class="btn btn-primary" href="/item-list.html" style="margin-top:18px;padding:11px 22px">상품 둘러보기</a></div>';
    return '<div class="mp-grid3">'+liked.map(function(p){
      var thumb = p.thumbnail ? '<div class="li-thumb" style="background:url('+esc(p.thumbnail)+') center/cover no-repeat"></div>' : '<div class="li-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span></div>';
      return '<div class="li-card" onclick="location.href=\'/item-detail.html?id='+p.id+'\'">'+thumb+'<div class="li-body"><div class="t">'+esc(p.title)+'</div><div class="p">'+T.won(p.price)+'</div></div></div>';
    }).join('')+'</div>';
  }

  function viewReviews(){
    return '<div style="display:flex;flex-direction:column;gap:14px">'+
      (reviews.length ? '' : '<div class="empty" style="padding:40px 0;text-align:center;color:#a3939a">아직 받은 거래 후기가 없어요</div>')+
      reviews.map(function(r){
        return '<div class="rev"><div class="top"><div class="avatar" style="width:42px;height:42px">'+userSvg()+'</div><div style="flex:1"><div class="nm">'+esc(r.name)+'</div><div class="stars">'+stars(r.rating)+'</div></div><span class="date">'+r.date+'</span><button class="report-btn" data-rev-report="'+encodeURIComponent(r.name)+'" style="margin-left:8px">🚨 신고</button></div><div class="txt">'+esc(r.text)+'</div></div>';
      }).join('')+'</div>';
  }
  function bindReviews(){
    document.querySelectorAll('[data-rev-report]').forEach(function(b){
      b.onclick=function(){ tradyReport('USERS', null, decodeURIComponent(b.getAttribute('data-rev-report'))); };
    });
  }

  function esc(s){ return (s==null?'':String(s)).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m];}); }
  function photoSrc(ph){ return ph ? (ph.indexOf('data:')===0 ? ph : '/assets/upload/'+ph) : null; }
  function avatarBig(){
    var ph=photoSrc(d.user.photo);
    return ph ? '<img src="'+ph+'" style="width:100%;height:100%;object-fit:cover">' : userSvg().replace('width="18" height="18"','width="40" height="40"');
  }
  function syncAvatars(){
    var ph=photoSrc(d.user.photo);
    var sa=document.getElementById('sideAvatar');
    if(sa) sa.innerHTML = ph ? '<img src="'+ph+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%">' : '';
  }

  function viewSettings(){
    function tg(on){ return 'background:'+(on?'#D62F54':'#ddd2d6')+'"><i style="left:'+(on?'25px':'3px'); }
    var ph=photoSrc(d.user.photo);
    var preview = ph ? '<img id="setPhotoImg" src="'+ph+'" style="width:100%;height:100%;object-fit:cover">' : '<span id="setPhotoImg" style="font-size:34px">😊</span>';
    return '<div class="flex-col">'+
      '<div class="set-box"><h3>프로필 사진</h3>'+
        '<div style="display:flex;align-items:center;gap:20px">'+
          '<div style="width:88px;height:88px;border-radius:50%;overflow:hidden;background:#f3e9ec;display:flex;align-items:center;justify-content:center;flex-shrink:0">'+preview+'</div>'+
          '<div><input type="file" id="setPhotoInput" accept="image/*" style="display:none">'+
            '<button type="button" class="btn" id="setPhotoBtn" style="border:1px solid #e3d5da;background:#fff;padding:9px 18px">사진 변경</button>'+
            '<button type="button" class="btn" id="setPhotoDel" style="border:1px solid #e3d5da;background:#fff;padding:9px 14px;margin-left:8px;color:#D62F54">삭제</button>'+
            '<div style="font-size:12px;color:#a3939a;margin-top:8px">JPG·PNG, 정사각형 권장</div></div>'+
        '</div></div>'+
      '<div class="set-box"><h3>기본 정보</h3>'+
        '<div class="set-field"><div class="l">이름 <span style="color:#c3b4b8">(변경 불가)</span></div><div class="set-readonly">'+esc(d.user.name)+'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c3b4b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:auto"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div></div>'+
        '<div class="set-field"><div class="l">닉네임</div><input class="input" id="setNick" value="'+esc(d.user.nickname||d.user.name)+'"></div>'+
        '<div class="set-field"><div class="l">이메일</div><input class="input" id="setEmail" value="'+esc(d.user.email||'')+'"></div>'+
        '<div class="set-field" style="margin-bottom:0"><div class="l">전화번호</div><input class="input" id="setPhone" value="'+esc(d.user.phone||'')+'" placeholder="010-0000-0000"></div></div>'+
      '<div class="set-box"><h3>비밀번호 변경</h3><div class="set-field"><div class="l">현재 비밀번호</div><input class="input" id="setPw0" type="password" autocomplete="current-password" placeholder="지금 쓰는 비밀번호 입력"></div><div class="set-field"><div class="l">새 비밀번호</div><input class="input" id="setPw1" type="password" placeholder="새 비밀번호 입력"></div><div class="set-field" style="margin-bottom:0"><div class="l">새 비밀번호 확인</div><input class="input" id="setPw2" type="password" placeholder="새 비밀번호 다시 입력"></div></div>'+
      '<div class="set-box"><h3>집 주소</h3>'+
        '<div class="set-field"><div class="l">우편번호</div><div style="display:flex;gap:8px"><input class="input" id="setZip" value="'+(d.user.zonecode||'')+'" placeholder="우편번호" readonly style="max-width:140px;background:#f7f2f4"><button type="button" class="btn" id="setAddrSearch" style="border:1px solid #e3d5da;background:#fff;padding:0 18px;white-space:nowrap">주소 찾기</button></div></div>'+
        '<div class="set-field"><div class="l">기본 주소</div><input class="input" id="setAddr1" value="'+esc(d.user.address1||'')+'" placeholder="주소 찾기로 입력" readonly style="background:#f7f2f4"></div>'+
        '<div class="set-field" style="margin-bottom:0"><div class="l">상세 주소</div><input class="input" id="setAddr2" value="'+esc(d.user.address2||'')+'" placeholder="상세 주소 입력 (동/호수 등)"></div></div>'+
      '<div class="set-box"><h3>알림 설정</h3>'+
        toggleRow('chat','채팅 알림','새로운 채팅 메시지 알림')+toggleRow('deal','거래 알림','관심 상품 가격 변동 및 거래 알림')+toggleRow('marketing','마케팅 수신','이벤트·혜택 소식 받기')+'</div>'+
      '<button class="btn btn-primary" id="setSave" style="align-self:flex-end;padding:14px 34px">변경사항 저장</button></div>';
  }
  function toggleRow(key,label,desc){
    var on=notif[key];
    return '<div class="toggle-row"><div><div class="tl">'+label+'</div><div class="td">'+desc+'</div></div><button class="tg" data-tg="'+key+'" style="background:'+(on?'#D62F54':'#ddd2d6')+'"><i style="left:'+(on?'25px':'3px')+'"></i></button></div>';
  }
  function bindSettings(){
    document.querySelectorAll('[data-tg]').forEach(function(b){ b.onclick=function(){
      var k=b.getAttribute('data-tg'); notif[k]=!notif[k];
      b.style.background = notif[k] ? '#D62F54' : '#ddd2d6';
      var knob=b.querySelector('i'); if(knob) knob.style.left = notif[k] ? '25px' : '3px';
    }; });
    // 주소 찾기 (Daum 우편번호 서비스) — 검색 결과를 우편번호/기본주소에 채우고 상세주소로 포커스
    var addrBtn=document.getElementById('setAddrSearch');
    if(addrBtn) addrBtn.onclick=function(){
      if(typeof daum==='undefined' || !daum.Postcode){ alert('주소 검색 서비스를 불러오지 못했습니다. 새로고침 후 다시 시도해주세요.'); return; }
      new daum.Postcode({ oncomplete:function(data){
        var addr = data.roadAddress || data.jibunAddress || data.address || '';
        d.user.zonecode = data.zonecode || '';
        d.user.address1 = addr;
        var z=document.getElementById('setZip'); if(z) z.value=d.user.zonecode;
        var a1=document.getElementById('setAddr1'); if(a1) a1.value=addr;
        var a2=document.getElementById('setAddr2'); if(a2) a2.focus();
      }}).open();
    };
    var photoInput=document.getElementById('setPhotoInput');
    if(photoInput){
      document.getElementById('setPhotoBtn').onclick=function(){ photoInput.click(); };
      photoInput.onchange=function(e){
        var f=e.target.files[0]; if(!f) return;
        var rd=new FileReader();
        rd.onload=function(ev){ d.user.photo=ev.target.result;
          var box=document.getElementById('setPhotoImg');
          if(box){ var ni=document.createElement('img'); ni.id='setPhotoImg'; ni.src=ev.target.result; ni.style.cssText='width:100%;height:100%;object-fit:cover'; box.parentNode.replaceChild(ni,box); }
          syncAvatars(); };
        rd.readAsDataURL(f); e.target.value='';
      };
      document.getElementById('setPhotoDel').onclick=function(){ d.user.photo=null;
        var box=document.getElementById('setPhotoImg');
        if(box){ var sp=document.createElement('span'); sp.id='setPhotoImg'; sp.style.fontSize='34px'; sp.textContent='😊'; box.parentNode.replaceChild(sp,box); }
        syncAvatars(); };
    }
    document.getElementById('setSave').onclick=function(){
      var nick=document.getElementById('setNick').value.trim();
      var email=document.getElementById('setEmail').value.trim();
      var phone=document.getElementById('setPhone').value.trim();
      var addr1=(document.getElementById('setAddr1')||{}).value||'';
      var addr2=(document.getElementById('setAddr2')||{}).value||'';
      var pw0=document.getElementById('setPw0').value;
      var pw1=document.getElementById('setPw1').value;
      var pw2=document.getElementById('setPw2').value;
      // 비밀번호 변경 검증 (입력했을 때만)
      if(pw1||pw2){
        if(pw1.length<8){ alert('비밀번호는 8자 이상이어야 합니다.'); return; }
        if(pw1!==pw2){ alert('새 비밀번호가 일치하지 않습니다.'); return; }
        if(!pw0){ alert('현재 비밀번호를 입력해 주세요.'); document.getElementById('setPw0').focus(); return; }
      }
      if(!nick || !email || !phone){ alert('닉네임 · 이메일 · 휴대폰 번호를 모두 입력해 주세요.'); return; }
      // 백엔드 연동: 본인 정보 수정 (닉네임/이메일/전화번호/주소 + 선택 비밀번호 + 선택 프로필 사진)
      fetch('/api/member/update', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ nickname:nick, email:email, phone:phone, address1:addr1, address2:addr2, newPassword: (pw1||null), currentPassword: (pw0||null), photo: (d.user.photo||''), notiChat:(notif.chat?'Y':'N'), notiDeal:(notif.deal?'Y':'N'), notiMkt:(notif.marketing?'Y':'N') })
      }).then(function(r){ return r.json().catch(function(){ return {ok:r.ok}; }); })
        .then(function(res){
          if(!(res && res.ok)){ alert((res&&res.msg)||'저장에 실패했습니다.'); return; }   // 실패하면 입력한 내용 그대로 두고 다시 고칠 수 있게
          // 저장에 성공했을 때만 화면의 내 정보 갱신
          d.user.nickname=nick; d.user.email=email; d.user.phone=phone; d.user.address1=addr1; d.user.address2=addr2;
          var side=document.getElementById('sideName'); if(side) side.textContent=nick;
          alert(pw1?'변경사항과 비밀번호가 저장되었습니다.':'변경사항이 저장되었습니다.'); render();
        })
        .catch(function(){ alert('저장 중 오류가 발생했습니다.'); });
    };
  }

  function loadAccount(){
    fetch('/api/member/account').then(function(r){return r.ok?r.json():null;}).then(function(a){
      if(!a) return;
      if(a.address1!=null) d.user.address1=a.address1;
      if(a.address2!=null) d.user.address2=a.address2;
      if(a.notiChat!=null) notif.chat = (a.notiChat==='Y');
      if(a.notiDeal!=null) notif.deal = (a.notiDeal==='Y');
      if(a.notiMkt!=null)  notif.marketing = (a.notiMkt==='Y');
      if(a.nickname!=null) d.user.nickname=a.nickname;
      if(a.email!=null) d.user.email=a.email;
      if(a.phone!=null) d.user.phone=a.phone;
      if(tab==='settings') render();
    }).catch(function(){});
  }

  // AI 추천: 판매 · 구매 수와 판매 중인 물건의 평균 대비 가격 (프로필 탭 통계 아래)
  var aiInfo = null;
  function loadAi(){ fetch('/api/mypage/ai').then(function(r){return r.ok?r.json():null;}).then(function(a){ aiInfo=a; if(tab==='profile') render(); }).catch(function(){}); }

  loadMine(); loadWish(); loadReviews(); loadTrades(); loadAccount(); loadAi();
  render();
})();
