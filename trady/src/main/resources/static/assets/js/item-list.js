/* ===== 중고거래 목록(item-list) 스크립트 ===== */
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  var statusColor = { '판매중':'#1F9D6B','예약중':'#E8722B','거래완료':'#9a9092' };

  // URL 파라미터로 초기 필터
  var state = {
    cat: T.param('cat') || '전체',
    sub: T.param('sub') || '',
    q: T.param('q') || '',
    region: T.param('region') || '',
    priceMin: '', priceMax: '',
    sort: T.param('sort') === 'best' ? 'views' : 'recent',
    priceAsc: true
  };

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
    var nav = document.getElementById('catNav');
    nav.innerHTML = html;
    nav.querySelectorAll('[data-cat]').forEach(function(b){
      b.onclick = function(){ state.cat=b.getAttribute('data-cat'); state.sub=b.getAttribute('data-sub')||''; render(); };
    });
  }

  function renderPriceNav(){
    var nav = document.getElementById('priceNav');
    nav.innerHTML = d.priceRanges.map(function(r,i){
      var on = (Number(state.priceMin)||0)===r.lo && (state.priceMax===''? r.hi===Infinity : Number(state.priceMax)===r.hi);
      return '<button class="price-item'+(on?' on':'')+'" data-i="'+i+'">'+r.name+'</button>';
    }).join('');
    nav.querySelectorAll('[data-i]').forEach(function(b){
      b.onclick = function(){ var r=d.priceRanges[+b.getAttribute('data-i')]; state.priceMin=r.lo?String(r.lo):''; state.priceMax=r.hi===Infinity?'':String(r.hi); document.getElementById('priceMin').value=state.priceMin; document.getElementById('priceMax').value=state.priceMax; render(); };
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
      b.onclick = function(){ var k=b.getAttribute('data-sort'); if(k==='price'){ state.priceAsc = state.sort==='price'? !state.priceAsc : true; } state.sort=k; render(); };
    });
  }

  function filtered(){
    var lo = Number(state.priceMin)||0, hi = state.priceMax===''?Infinity:Number(state.priceMax);
    var q = state.q.trim().toLowerCase();
    var arr = d.items.filter(function(p){
      if(state.cat!=='전체' && p.cat!==state.cat) return false;
      if(state.sub && p.sub!==state.sub) return false;
      if(state.region && p.loc.indexOf(state.region)!==0) return false;
      if(p.price<lo || p.price>hi) return false;
      if(q && p.title.toLowerCase().indexOf(q)<0) return false;
      return true;
    });
    if(state.sort==='price') arr.sort(function(a,b){return state.priceAsc?a.price-b.price:b.price-a.price;});
    else if(state.sort==='views') arr.sort(function(a,b){return b.likes-a.likes;});
    return arr;
  }

  function render(){
    renderCatNav(); renderPriceNav(); renderSort();
    var items = filtered();
    document.getElementById('listTitle').textContent = state.sub ? (state.cat+' › '+state.sub) : (state.q ? '"'+state.q+'" 검색결과' : state.cat);
    document.getElementById('listRegion').textContent = state.region || d.user.region;
    document.getElementById('listCount').textContent = items.length;
    var grid = document.getElementById('itemGrid');
    var empty = document.getElementById('emptyState');
    if(items.length===0){
      grid.innerHTML='';
      empty.innerHTML = '<div class="empty"><div class="ico">📍</div><div class="t">조건에 맞는 상품이 없어요</div><div class="s">다른 카테고리나 가격대를 선택해 보세요</div></div>';
    } else {
      empty.innerHTML='';
      grid.innerHTML = items.map(function(p){ return tradyItemCard(p, { liked: !!window.tradyLikes[p.id] }); }).join('');
    }
  }

  // 가격 직접 입력
  document.getElementById('priceMin').addEventListener('input', function(e){ state.priceMin=e.target.value.replace(/[^0-9]/g,''); });
  document.getElementById('priceMax').addEventListener('input', function(e){ state.priceMax=e.target.value.replace(/[^0-9]/g,''); });
  document.getElementById('priceApply').onclick = render;

  // 검색창 초기값
  var sf = document.querySelector('#searchForm input'); if(sf && state.q) sf.value = state.q;

  render();
})();
