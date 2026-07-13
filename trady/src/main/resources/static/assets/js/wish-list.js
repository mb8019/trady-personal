/* ===== 찜 목록(wish-list) 스크립트 ===== */
tradyInitHeader('mypage');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  // 상태(데모): 일부 상품에 거래 상태 부여
  var statusMap = { 5:'예약중', 9:'거래완료' };
  var statusCls = { '판매중':'st-sold','예약중':'st-reserved','거래완료':'st-done' };

  function render(){
    var liked = d.items.filter(function(p){ return window.tradyLikes[p.id]; });
    var grid = document.getElementById('wishGrid');
    var empty = document.getElementById('wishEmpty');
    if(liked.length===0){
      grid.innerHTML='';
      empty.innerHTML = '<div class="empty"><div class="ico">🤍</div><div class="t">아직 찜한 상품이 없어요</div><div class="s">마음에 드는 상품에 ♥를 눌러 모아보세요</div><a class="btn btn-primary" href="item-list.html" style="margin-top:18px;padding:11px 22px">상품 둘러보기</a></div>';
      return;
    }
    empty.innerHTML='';
    grid.innerHTML = liked.map(function(p){
      var st = statusMap[p.id] || '판매중';
      var thumbInner = p.thumbnail
        ? '<div class="wish-thumb" style="background:url('+p.thumbnail+') center/cover no-repeat">'
        : '<div class="wish-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span>';
      return '<div class="wish-card" onclick="location.href=\'item-detail.html?id='+p.id+'\'">'+
        thumbInner+
          '<span class="status-badge '+statusCls[st]+'" style="position:absolute;top:8px;left:8px">'+st+'</span>'+
          '<button class="heart" onclick="wishRemove(event,'+p.id+')">♥</button></div>'+
        '<div class="wish-body"><div class="t">'+p.title+'</div><div class="p">'+T.won(p.price)+'</div><div class="l">'+p.loc+'</div>'+
          '<button class="wish-chat" onclick="event.stopPropagation();location.href=\'chat.html\'">채팅하기</button></div></div>';
    }).join('');
  }
  window.wishRemove = function(e, id){ e.preventDefault(); e.stopPropagation(); window.tradyLikes[id]=false; render(); };
  render();
})();
