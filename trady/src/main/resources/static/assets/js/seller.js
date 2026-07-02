/* ===== 판매자 프로필(seller) 스크립트 ===== */
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  var name = T.param('name') || '판매자';
  var avatars = {};
  var ratings = {};
  var reviewPool = {};
  var items = d.items.filter(function(p){return p.seller===name;});
  var reviews = reviewPool[name] || [];
  var region = (items[0]&&items[0].loc) || '지역 미정';
  var av = avatars[name]||['🙂','th-default'];
  var tab='items';

  document.getElementById('sellerHead').innerHTML =
    '<div class="seller-card"><div class="savatar '+av[1]+'">'+av[0]+'</div>'+
    '<div style="flex:1"><div class="sname">'+name+'</div><div class="sregion">'+region+'</div></div>'+
    '<div class="srate"><div class="v"><span style="color:#F0A500">★</span>'+(ratings[name]||'4.2')+'</div><div class="l">평점</div></div>'+
    '<button class="report-btn" id="sReport" style="align-self:flex-start">🚨 신고</button></div>';
  document.getElementById('sReport').onclick = function(){ tradyReport('USERS', null, name); };

  function render(){
    document.getElementById('sellerTabs').innerHTML =
      '<button class="seller-tab'+(tab==='items'?' on':'')+'" data-st="items">판매 물품 ('+items.length+')</button>'+
      '<button class="seller-tab'+(tab==='reviews'?' on':'')+'" data-st="reviews">거래 후기 ('+reviews.length+')</button>';
    document.querySelectorAll('[data-st]').forEach(function(b){ b.onclick=function(){ tab=b.getAttribute('data-st'); render(); }; });
    var body=document.getElementById('sellerBody');
    if(tab==='items'){
      body.innerHTML = items.length ? '<div class="grid grid-4">'+items.map(function(p){return tradyItemCard(p,{liked:!!window.tradyLikes[p.id]});}).join('')+'</div>' : '<div class="empty"><div class="ico">📦</div><div class="t">판매 중인 상품이 없어요</div></div>';
    } else {
      body.innerHTML = '<div style="display:flex;flex-direction:column;gap:14px">'+reviews.map(function(r,ri){
        return '<div style="background:#fff;border:1px solid #f0e8ea;border-radius:16px;padding:20px 24px"><div style="display:flex;align-items:center;gap:12px"><div class="avatar" style="width:42px;height:42px">'+userSvg()+'</div><div style="flex:1"><div style="font-size:15px;font-weight:700">'+r.name+'</div><div style="font-size:14px;color:#F0A500;letter-spacing:1px;margin-top:2px"><span style="color:#F0A500">'+'★'.repeat(r.rating)+'</span><span style="color:#e3dadd">'+'★'.repeat(5-r.rating)+'</span></div></div><span style="font-size:13px;color:#a3939a">2026.06.10</span><button class="report-btn" data-rev="'+ri+'">🚨</button></div><div style="font-size:14.5px;color:#4a4244;line-height:1.6;margin-top:12px">'+r.text+'</div></div>';
      }).join('')+'</div>';
      body.querySelectorAll('[data-rev]').forEach(function(b){
        b.onclick=function(){ var r=reviews[Number(b.getAttribute('data-rev'))]; tradyReport('REVIEW', null, r.name+'님의 후기'); };
      });
    }
  }
  render();
})();
