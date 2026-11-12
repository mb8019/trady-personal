/* ===== 중고거래 목록(item-list) 스크립트 =====
   GET /api/items 로 DB 조회 → 카테고리·지역·가격·검색 필터(서버) + 정렬(클라이언트) */
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  var CAT_ICON = {
    '전자제품':['th-elec','📱'], '의류':['th-fashion','👕'], '가구/인테리어':['th-furniture','🛋️'],
    '스포츠/레저':['th-sports','⚽'], '도서':['th-hobby','📚'], '자동차':['th-car','🚗']
  };
  var items = [];   // 서버에서 받아 정규화한 목록

  var state = {
    cat: T.param('cat') || '전체',
    sub: T.param('sub') || '',
    q: T.param('q') || '',
    region: T.param('region') || '',
    priceMin: '', priceMax: '',
    sort: T.param('sort') === 'best' ? 'views' : 'recent',
    priceAsc: true
  };

  function majorOf(sub){ var C=d.categories||{}; for(var m in C){ if((C[m]||[]).indexOf(sub)>=0) return m; } return null; }
  function iconFor(cateName){ var mj=majorOf(cateName)||cateName; return CAT_ICON[mj]||['th-elec','📦']; }
  function fmtTime(ts){
    if(!ts) return '방금'; var dt=new Date(ts); if(isNaN(dt)) return ts;
    var diff=(Date.now()-dt.getTime())/1000;
    if(diff<60) return '방금'; if(diff<3600) return Math.floor(diff/60)+'분 전';
    if(diff<86400) return Math.floor(diff/3600)+'시간 전';
    if(diff<604800) return Math.floor(diff/86400)+'일 전';
    return (dt.getMonth()+1)+'월 '+dt.getDate()+'일';
  }
  function normalize(v){
    var ic = iconFor(v.cateName);
    return {
      id: v.itemNum, title: v.title||'', price: v.price||0,
      sub: v.cateName || '중고거래', loc: v.region || '지역 미정',
      time: fmtTime(v.createdAt), views: v.viewCount||0, likes: v.wishCount||0,
      th: ic[0], icon: (v.thumbnail? '' : ic[1]), thumbnail: v.thumbnail||'',
      badge: v.status===2 ? '예약중' : (v.status===3 ? '' : ''), sellerNum: v.sellerNum
    };
  }
  // 사용자가 입력한 글자(제목·지역 등)를 HTML로 해석하지 않고 글자 그대로 보이게 함
  function esc(s){ return (s==null?'':String(s)).replace(/[&<>"']/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];}); }

  function cardHTML(p){
    var liked = window.tradyLikes[p.id] ? ' on' : '';
    var login = window.TRADY_LOGIN || {};
    var isMine = p.sellerNum != null && login.userNum != null && String(login.userNum)===String(p.sellerNum);
    var thumb = p.thumbnail
      ? '<div class="card-thumb" style="background:url('+esc(p.thumbnail)+') center/cover no-repeat">'
      : '<div class="card-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span>';
    return '<a class="card" href="/item-detail.html?id='+p.id+'">'+ thumb +
        (p.badge?'<span class="badge" style="background:#E8722B">'+p.badge+'</span>':'')+
        (isMine?'':'<button class="like-btn'+liked+'" data-like="'+p.id+'" onclick="return tradyToggleLike(event,'+p.id+','+p.sellerNum+')">♥</button>')+'</div>'+
      '<div class="card-body"><div class="card-sub" style="display:inline-block;font-size:11px;font-weight:700;color:#8E2042;background:#FBE8ED;padding:2px 8px;border-radius:6px;margin-bottom:7px">'+esc(p.sub)+'</div>'+
        '<div class="card-title">'+esc(p.title)+'</div><div class="card-price">'+T.won(p.price)+'</div>'+
        '<div class="card-meta"><span>'+esc(p.loc)+' · '+p.time+'</span><span class="cm-stat">조회 '+p.views+'</span><span class="cm-stat">♥ '+p.likes+'</span></div></div></a>';
  }

  function renderCatNav(){
    var C = d.categories, html = '';
    html += '<button class="cat-acc'+(state.cat==='전체'?' on':'')+'" data-cat="전체">전체</button>';
    Object.keys(C).forEach(function(m){
      var on = state.cat===m;
      html += '<button class="cat-acc'+(on&&!state.sub?' on':'')+'" data-cat="'+m+'">'+m+'</button>';
      if(on){
        html += '<button class="sub-acc'+(!state.sub?' on':'')+'" data-cat="'+m+'" data-sub="">· 전체</button>';
        C[m].forEach(function(sub){
          html += '<button class="sub-acc'+(state.sub===sub?' on':'')+'" data-cat="'+m+'" data-sub="'+sub+'">'+sub+'</button>';
        });
      }
    });
    var nav = document.getElementById('catNav'); nav.innerHTML = html;
    nav.querySelectorAll('[data-cat]').forEach(function(b){
      b.onclick = function(){ state.cat=b.getAttribute('data-cat'); state.sub=b.getAttribute('data-sub')||''; load(); };
    });
    // 휴대폰에서는 카테고리가 옆으로 넘기는 한 줄이므로, 고른 카테고리가 보이도록 스크롤
    var picked = nav.querySelector('.sub-acc.on') || nav.querySelector('.cat-acc.on');
    if(picked && nav.scrollWidth > nav.clientWidth + 1) nav.scrollLeft = Math.max(0, picked.offsetLeft - 16);
  }
  function renderPriceNav(){
    var nav = document.getElementById('priceNav');
    nav.innerHTML = d.priceRanges.map(function(r,i){
      var on = (Number(state.priceMin)||0)===r.lo && (state.priceMax===''? r.hi===Infinity : Number(state.priceMax)===r.hi);
      return '<button class="price-item'+(on?' on':'')+'" data-i="'+i+'">'+r.name+'</button>';
    }).join('');
    nav.querySelectorAll('[data-i]').forEach(function(b){
      b.onclick = function(){ var r=d.priceRanges[+b.getAttribute('data-i')]; state.priceMin=r.lo?String(r.lo):''; state.priceMax=r.hi===Infinity?'':String(r.hi); document.getElementById('priceMin').value=state.priceMin; document.getElementById('priceMax').value=state.priceMax; load(); };
    });
  }
  function renderSort(){
    var defs = [['recent','최신순'],['views','조회순'],['price','가격순']];
    document.getElementById('sortTabs').innerHTML = defs.map(function(a){
      var on = state.sort===a[0];
      var arrow = a[0]==='price' ? (on ? (state.priceAsc?' ▲':' ▼') : ' ⇅') : '';
      return '<button class="sort-tab'+(on?' on':'')+'" data-sort="'+a[0]+'">'+a[1]+arrow+'</button>';
    }).join('');
    document.querySelectorAll('[data-sort]').forEach(function(b){
      b.onclick = function(){ var k=b.getAttribute('data-sort'); if(k==='price'){ state.priceAsc = state.sort==='price'? !state.priceAsc : true; } state.sort=k; renderGrid(); };
    });
  }
  function sortItems(arr){
    var a = arr.slice();
    if(state.sort==='price') a.sort(function(x,y){ return state.priceAsc? x.price-y.price : y.price-x.price; });
    else if(state.sort==='views') a.sort(function(x,y){ return y.views-x.views; });
    return a;   // recent = 서버 정렬(최신순) 유지
  }
  function renderGrid(){
    renderCatNav(); renderPriceNav(); renderSort();
    var list = sortItems(items);
    document.getElementById('listTitle').textContent = state.sub ? (state.cat+' › '+state.sub) : (state.q ? '"'+state.q+'" 검색결과' : state.cat);
    // 지역을 고르지 않으면 목록도 지역으로 거르지 않으므로 '전체 지역'으로 표시 (내 지역을 보여 주면 걸러진 것처럼 보임)
    document.getElementById('listRegion').textContent = state.region || '전체 지역';
    document.getElementById('listCount').textContent = list.length;
    var grid = document.getElementById('itemGrid'), empty = document.getElementById('emptyState');
    if(!list.length){
      grid.innerHTML='';
      empty.innerHTML = '<div class="empty"><div class="ico">📦</div><div class="t">조건에 맞는 상품이 없어요</div><div class="s">다른 카테고리·가격대를 선택하거나 첫 상품을 등록해 보세요</div>'+
        '<a class="btn btn-primary" href="/item-write.html" style="margin-top:16px;padding:11px 22px">상품 등록</a></div>';
    } else {
      empty.innerHTML='';
      grid.innerHTML = list.map(cardHTML).join('');
    }
  }
  function load(){
    var qs = new URLSearchParams();
    if(state.cat && state.cat!=='전체') qs.set('cat', state.cat);
    if(state.sub) qs.set('sub', state.sub);
    if(state.region) qs.set('region', state.region);
    if(state.priceMin) qs.set('priceMin', state.priceMin);
    if(state.priceMax) qs.set('priceMax', state.priceMax);
    if(state.q) qs.set('q', state.q);
    fetch('/api/items?'+qs.toString())
      .then(function(r){ return r.ok? r.json() : []; })
      .then(function(data){ items = (data||[]).map(normalize); renderGrid(); })
      .catch(function(){ items=[]; renderGrid(); });
  }

  document.getElementById('priceMin').addEventListener('input', function(e){ state.priceMin=e.target.value.replace(/[^0-9]/g,''); });
  document.getElementById('priceMax').addEventListener('input', function(e){ state.priceMax=e.target.value.replace(/[^0-9]/g,''); });
  document.getElementById('priceApply').onclick = load;
  var sf = document.querySelector('#searchForm input'); if(sf && state.q) sf.value = state.q;

  tradyOnCategoriesReady(function(){
    renderCatNav(); renderPriceNav(); renderSort();
    load();
  });
})();
