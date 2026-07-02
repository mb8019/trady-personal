/* ===== 상품 상세(item-detail) 스크립트 ===== */
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  var id = Number(T.param('id')) || 1;
  var p = d.items.filter(function(x){return x.id===id;})[0] || d.items[0];
  if(!p){
    document.getElementById('detail').innerHTML = '<div class="empty" style="margin:40px auto;grid-column:1/-1"><div class="ico">📦</div><div class="t">상품을 찾을 수 없어요</div><div class="s">삭제되었거나 존재하지 않는 상품입니다</div></div>';
    return;
  }

  // 조회수 증가 (세션 메모리)
  window.tradyViews = window.tradyViews || {};
  window.tradyViews[id] = (window.tradyViews[id]||0) + 1;
  var views = p.views + window.tradyViews[id];

  var liked = !!window.tradyLikes[id];
  var desc = '판매자가 작성한 상세 설명이 들어가는 영역입니다.\n실제 거래 시 상품 상태와 구성품을 꼭 확인하세요. 직거래 또는 택배 거래 모두 가능합니다.';

  document.getElementById('detail').innerHTML =
    '<div class="detail-img '+p.th+'"><span class="emoji">'+p.icon+'</span><span class="label">'+p.sub+'</span></div>'+
    '<div>'+
      '<div class="d-cat">'+p.cat+' › '+p.sub+'</div>'+
      '<h1 class="d-title">'+p.title+'</h1>'+
      '<div class="d-meta">'+p.loc+' · '+p.time+' · 조회 '+views.toLocaleString()+'</div>'+
      '<div class="d-price">'+T.won(p.price)+'</div>'+
      '<div class="d-divider"></div>'+
      '<a class="d-seller" href="seller.html?name='+encodeURIComponent(p.seller)+'">'+
        '<div class="avatar" style="width:48px;height:48px">'+userSvg()+'</div>'+
        '<div style="flex:1"><div class="nm">'+p.seller+'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c3b4b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></div><div class="rg">'+p.loc+'</div></div>'+
        '<div class="rate"><div class="lb">평점</div><div class="v"><span style="color:#F0A500">★</span>4.2</div></div>'+
      '</a>'+
      '<div class="d-actions">'+
        '<button class="d-like'+(liked?' on':'')+'" id="dLike">♥</button>'+
        '<a class="d-chat" href="chat.html" style="display:flex;align-items:center;justify-content:center;text-decoration:none">채팅하기</a>'+
      '</div>'+
      '<div class="d-desc-h">상품 설명</div><p class="d-desc">'+desc+'</p>'+
      '<div style="margin-top:18px;text-align:right"><button class="report-btn" id="dReport">🚨 이 판매글 신고</button></div>'+
    '</div>';

  document.getElementById('dLike').onclick = function(){
    window.tradyLikes[id] = !window.tradyLikes[id];
    this.classList.toggle('on', !!window.tradyLikes[id]);
  };
  document.getElementById('dReport').onclick = function(){ tradyReport('ITEMS', id, p.title); };
})();
