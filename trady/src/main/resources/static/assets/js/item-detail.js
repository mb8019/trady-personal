/* ===== 상품 상세(item-detail) 스크립트 =====
   GET /api/items/{id} 로 DB 조회 (서버가 조회수 +1). 내 상품이면 수정/삭제. */
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY, login = window.TRADY_LOGIN || {};
  var id = T.param('id');
  var box = document.getElementById('detail');
  var CAT_ICON = {
    '전자제품':['th-elec','📱'], '의류':['th-fashion','👕'], '가구/인테리어':['th-furniture','🛋️'],
    '스포츠/레저':['th-sports','⚽'], '도서':['th-hobby','📚'], '자동차':['th-car','🚗']
  };
  var STATUS = {1:['판매중','#1F9D6B'],2:['예약중','#E8722B'],3:['거래완료','#9a9092']};

  if(!id){ notFound(); return; }

  function esc(s){ return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function nl2br(s){ return esc(s).replace(/\n/g,'<br>'); }
  function majorOf(sub){ var C=d.categories||{}; for(var m in C){ if((C[m]||[]).indexOf(sub)>=0) return m; } return null; }
  function iconFor(c){ var mj=majorOf(c)||c; return CAT_ICON[mj]||['th-elec','📦']; }
  function fmtTime(ts){ if(!ts) return '방금'; var dt=new Date(ts); if(isNaN(dt)) return ts;
    var diff=(Date.now()-dt.getTime())/1000;
    if(diff<60) return '방금'; if(diff<3600) return Math.floor(diff/60)+'분 전'; if(diff<86400) return Math.floor(diff/3600)+'시간 전';
    return (dt.getMonth()+1)+'월 '+dt.getDate()+'일'; }
  function notFound(){ box.innerHTML = '<div class="empty" style="margin:40px auto;grid-column:1/-1"><div class="ico">📦</div><div class="t">상품을 찾을 수 없어요</div><div class="s">삭제되었거나 존재하지 않는 상품입니다</div></div>'; }

  // AI 추천: 구매자에게는 판매자 신뢰도 + 평균가 비교, 판매자 본인에게는 평균가 비교 + 가격 조언
  function loadAi(itemNum){
    fetch('/api/items/'+itemNum+'/ai')
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(a){
        var el = document.getElementById('dAi');
        if(el && a && a.found && a.lines && a.lines.length) el.innerHTML = tradyAiCard(a.lines, a.mine ? '내 상품 가격 분석' : '판매자 · 가격 분석');
      })
      .catch(function(){});   // 추천은 부가 정보라 실패해도 화면은 그대로
  }

  function render(v){
    var ic = iconFor(v.cateName);
    var mine = login.userNum != null && v.sellerNum != null && String(login.userNum)===String(v.sellerNum);
    var st = STATUS[v.status] || STATUS[1];
    var liked = !!window.tradyLikes[v.itemNum]; // 서버 값 없으면 false로 시작(첫 클릭 시 서버가 상태 확정)
    var img = v.thumbnail
      ? '<div class="detail-img" style="background:url('+esc(v.thumbnail).replace(/"/g,'&quot;')+') center/cover no-repeat"><span class="label">'+esc(v.cateName||'')+'</span></div>'
      : '<div class="detail-img '+ic[0]+'"><span class="emoji">'+ic[1]+'</span><span class="label">'+esc(v.cateName||'')+'</span></div>';

    var actions = mine
      ? (v.status === 3
          ? '<div class="d-done-banner"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>판매가 완료된 거래예요</div>'
          : '<div class="d-actions"><a class="btn btn-ghost" href="/item-update.html?id='+v.itemNum+'" style="flex:1;height:52px;display:flex;align-items:center;justify-content:center;text-decoration:none">수정하기</a>'+
            '<button class="btn btn-danger-ghost" id="dDelete" style="flex:1;height:52px">삭제하기</button></div>'+
            '<button class="btn btn-ghost" id="dComplete" style="width:100%;height:48px;margin-top:10px">✓ 판매완료 처리</button>')
      : (v.status === 3
          ? '<div class="d-done-banner"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>판매가 완료된 거래예요</div>'
          : '<div class="d-actions"><button class="d-like'+(liked?' on':'')+'" id="dLike">♥</button>'+
            '<button class="d-chat" id="dChat">채팅하기</button></div>');

    var reportOrOwner = mine ? '' :
      '<div style="margin-top:18px;text-align:right"><button class="report-btn" id="dReport">🚨 이 판매글 신고</button></div>';

    box.innerHTML = img +
      '<div>'+
        '<div style="display:flex;align-items:center;gap:9px"><div class="d-cat">'+esc((majorOf(v.cateName)? majorOf(v.cateName)+' › ':'')+(v.cateName||'중고거래'))+'</div>'+
          '<span style="font-size:12px;font-weight:700;padding:3px 11px;border-radius:999px;color:#fff;background:'+st[1]+'">'+st[0]+'</span></div>'+
        '<h1 class="d-title">'+esc(v.title)+'</h1>'+
        '<div class="d-meta">'+esc(v.region||'지역 미정')+' · '+fmtTime(v.createdAt)+' · 조회 '+(v.viewCount||0).toLocaleString()+'</div>'+
        '<div class="d-price">'+T.won(v.price||0)+'</div>'+
        '<div class="d-divider"></div>'+
        '<a class="d-seller" href="/seller.html?name='+encodeURIComponent(v.sellerName||'')+'">'+
          '<div class="avatar" style="width:48px;height:48px;overflow:hidden">'+
            (v.sellerPhoto ? '<img src="'+(String(v.sellerPhoto).indexOf('data:')===0?v.sellerPhoto:'/assets/upload/'+v.sellerPhoto)+'" style="width:100%;height:100%;object-fit:cover" alt="">' : userSvg())+
          '</div>'+
          '<div style="flex:1"><div class="nm">'+esc(v.sellerName||'판매자')+'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c3b4b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></div><div class="rg">'+esc(v.region||'')+'</div></div>'+
        '</a>'+
        '<div id="dAi"></div>'+   // AI 추천 (판매자 신뢰도 · 평균가 대비 가격) — 아래 loadAi()가 채움
        actions +
        '<div class="d-desc-h">상품 설명</div><p class="d-desc">'+nl2br(v.content)+'</p>'+
        reportOrOwner +
      '</div>';

    loadAi(v.itemNum);

    if(mine){
      var delBtn = document.getElementById('dDelete');
      if(delBtn) delBtn.onclick = function(){
        if(!confirm("'"+v.title+"' 상품을 삭제할까요?")) return;
        fetch('/api/items/'+v.itemNum, { method:'DELETE' })
          .then(function(r){ if(!r.ok) throw 0; return r.text(); })
          .then(function(){ tradyToast('삭제되었습니다.'); setTimeout(function(){ location.href='/mypage.html?tab=listings'; },600); })
          .catch(function(){ tradyToast('삭제 실패'); });
      };
      var completeBtn = document.getElementById('dComplete');
      if(completeBtn) completeBtn.onclick = function(){
        if(!confirm('판매완료 처리하시겠습니까?')) return;
        completeBtn.disabled = true;
        fetch('/api/items/'+v.itemNum+'/complete-sale', { method:'POST' })
          .then(function(r){ return r.json().catch(function(){ return {ok:false}; }); })
          .then(function(res){
            if(res && res.ok){
              tradyToast('판매완료 처리되었습니다.');
              fetch('/api/items/'+v.itemNum).then(function(r){return r.json();}).then(render);
            } else {
              completeBtn.disabled = false;
              tradyToast((res&&res.msg)||'처리에 실패했습니다.');
            }
          })
          .catch(function(){ completeBtn.disabled=false; tradyToast('처리 중 오류가 발생했습니다.'); });
      };
    } else {
      var likeBtn = document.getElementById('dLike');
      if(likeBtn) likeBtn.onclick = function(){
        var btn=this;
        fetch('/api/items/'+v.itemNum+'/wish', { method:'POST' })
          .then(function(r){ return r.json(); })
          .then(function(liked){ window.tradyLikes[v.itemNum]=liked; btn.classList.toggle('on', !!liked); })
          .catch(function(){ tradyToast('찜 처리 중 오류가 발생했습니다.'); });
      };
      document.getElementById('dReport').onclick = function(){ tradyReport('ITEMS', v.itemNum, v.title); };
      var chatBtn = document.getElementById('dChat');
      if(chatBtn) chatBtn.onclick = function(){
        if(login.userNum == null){ alert('로그인 후 이용 가능합니다.'); location.href='/member/login'; return; }
        var btn=this; btn.disabled=true;
        // 이 상품(판매자)과의 채팅방을 찾거나 새로 생성 → 실제 채팅방으로 이동 (더미 응답 없음, 실제 상대 유저와 대화)
        fetch('/api/chat/rooms', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ itemNum:v.itemNum, sellerNum:v.sellerNum })
        }).then(function(r){ return r.json().catch(function(){ return {ok:false}; }); })
          .then(function(res){
            if(res && res.ok && res.roomNum){ location.href='/chat.html?room='+res.roomNum; }
            else { btn.disabled=false; tradyToast((res&&res.msg)||'채팅방을 열 수 없습니다.'); }
          })
          .catch(function(){ btn.disabled=false; tradyToast('채팅방을 여는 중 오류가 발생했습니다.'); });
      };
    }
  }

  fetch('/api/items/'+id)
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(v){ if(!v || !v.itemNum){ notFound(); return; } render(v); })
    .catch(function(){ notFound(); });
})();
