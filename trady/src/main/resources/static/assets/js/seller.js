/* ===== 판매자 프로필(seller) 스크립트 =====
   GET /api/seller?name={닉네임} 로 실제 조회.
   평점 = 거래후기(REVIEWS) 평균, 프로필 사진(photo) 반영. */
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  var name = T.param('name') || '판매자';
  var CAT_ICON = {
    '전자제품':['th-elec','📱'], '의류':['th-fashion','👕'], '가구/인테리어':['th-furniture','🛋️'],
    '스포츠/레저':['th-sports','⚽'], '도서':['th-hobby','📚'], '자동차':['th-car','🚗'], '애완용품':['th-default','🐶']
  };
  function mMajorOf(sub){ var C=d.categories||{}; for(var m in C){ if((C[m]||[]).indexOf(sub)>=0) return m; } return null; }
  function icon(c){ var mj=mMajorOf(c)||c; return CAT_ICON[mj]||['th-default','📦']; }
  function esc(s){ return (s==null?'':String(s)).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m];}); }

  var items = [], reviews = [], rating = 0, photo = null, region = '지역 미정';
  var tab = 'items';

  function normItem(v){
    var ic = icon(v.cateName);
    return { id:v.itemNum, title:v.title||'', price:v.price||0, loc:v.region||'지역 미정',
      time:'', views:v.viewCount||0, likes:v.wishCount||0, sub:v.cateName||'중고거래',
      th:ic[0], icon:(v.thumbnail?'':ic[1]), thumbnail:v.thumbnail||'', badge:'' };
  }

  fetch('/api/seller?name='+encodeURIComponent(name))
    .then(function(r){ return r.json(); })
    .then(function(res){
      // 없는(탈퇴한) 회원이면 빈 프로필 · 신고 버튼 대신 안내만 보여 줌
      if(!(res && res.found)){ notFound(); return; }
      rating = res.rating || 0;
      photo = res.photo || null;
      region = res.region || '지역 미정';
      items = (res.items||[]).map(normItem);
      reviews = res.reviews || [];
      head(); render();
    })
    .catch(function(){ notFound(); });

  function notFound(){
    document.getElementById('sellerHead').innerHTML = '';
    document.getElementById('sellerTabs').innerHTML = '';
    document.getElementById('sellerBody').innerHTML =
      '<div class="empty"><div class="ico">🙂</div><div class="t">판매자를 찾을 수 없어요</div><div class="s">탈퇴했거나 존재하지 않는 회원입니다</div>'+
      '<a class="btn btn-primary" href="/item-list.html" style="margin-top:16px;padding:11px 22px">상품 둘러보기</a></div>';
  }

  function head(){
    var ratingText = rating > 0 ? rating.toFixed(1) : '-';
    var avatarInner = photo
      ? '<img src="'+(photo.indexOf('data:')===0?photo:'/assets/upload/'+esc(photo))+'" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">'
      : '😊';
    document.getElementById('sellerHead').innerHTML =
      '<div class="seller-card"><div class="savatar th-default" style="overflow:hidden">'+avatarInner+'</div>'+
      '<div style="flex:1;min-width:0"><div class="sname">'+esc(name)+'</div><div class="sregion">'+esc(region)+'</div></div>'+
      '<div class="srate"><div class="v"><span style="color:#F0A500">★</span> '+ratingText+'</div><div class="l">평점</div></div>'+
      '<button class="report-btn" id="sReport" style="align-self:flex-start">🚨 신고</button></div>';
    document.getElementById('sReport').onclick = function(){ tradyReport('USERS', null, name); };
  }

  function render(){
    document.getElementById('sellerTabs').innerHTML =
      '<button class="seller-tab'+(tab==='items'?' on':'')+'" data-st="items">판매 물품 ('+items.length+')</button>'+
      '<button class="seller-tab'+(tab==='reviews'?' on':'')+'" data-st="reviews">거래 후기 ('+reviews.length+')</button>';
    document.querySelectorAll('[data-st]').forEach(function(b){ b.onclick=function(){ tab=b.getAttribute('data-st'); render(); }; });
    var body=document.getElementById('sellerBody');
    if(tab==='items'){
      body.innerHTML = items.length
        ? '<div class="grid grid-4">'+items.map(function(p){
            var thumb = p.thumbnail
              ? '<div class="card-thumb" style="background:url('+esc(p.thumbnail)+') center/cover no-repeat">'
              : '<div class="card-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span>';
            return '<a class="card" href="/item-detail.html?id='+p.id+'">'+thumb+'</div>'+
              '<div class="card-body"><div class="card-sub" style="display:inline-block;font-size:11px;font-weight:700;color:#8E2042;background:#FBE8ED;padding:2px 8px;border-radius:6px;margin-bottom:7px">'+esc(p.sub)+'</div>'+
              '<div class="card-title">'+esc(p.title)+'</div><div class="card-price">'+T.won(p.price)+'</div>'+
              '<div class="card-meta"><span>'+esc(p.loc)+'</span><span class="cm-stat">조회 '+p.views+'</span></div></div></a>';
          }).join('')+'</div>'
        : '<div class="empty"><div class="ico">📦</div><div class="t">판매 중인 상품이 없어요</div></div>';
    } else {
      body.innerHTML = reviews.length
        ? '<div style="display:flex;flex-direction:column;gap:14px">'+reviews.map(function(r,ri){
            var sc = r.score||0;
            return '<div style="background:#fff;border:1px solid #f0e8ea;border-radius:16px;padding:20px 24px"><div style="display:flex;align-items:center;gap:12px"><div class="avatar" style="width:42px;height:42px">'+userSvg()+'</div><div style="flex:1"><div style="font-size:15px;font-weight:700">'+esc(r.writerName||'익명')+'</div><div style="font-size:14px;letter-spacing:1px;margin-top:2px"><span style="color:#F0A500">'+'★'.repeat(sc)+'</span><span style="color:#e3dadd">'+'★'.repeat(5-sc)+'</span></div></div><button class="report-btn" data-rev="'+ri+'">🚨</button></div><div style="font-size:14.5px;color:#4a4244;line-height:1.6;margin-top:12px">'+esc(r.content||'')+'</div></div>';
          }).join('')+'</div>'
        : '<div class="empty"><div class="ico">📝</div><div class="t">아직 받은 거래 후기가 없어요</div></div>';
      body.querySelectorAll('[data-rev]').forEach(function(b){
        b.onclick=function(){ var r=reviews[Number(b.getAttribute('data-rev'))]; tradyReport('REVIEW', null, (r.writerName||'')+'님의 후기'); };
      });
    }
  }
})();
