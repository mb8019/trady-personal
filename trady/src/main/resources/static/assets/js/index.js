/* ===== 메인(index) 페이지 스크립트 ===== */
tradyInitHeader('home');

(function(){
  var d = window.TRADY_DATA;

  // 카테고리 타일
  var catIcons = { '전자제품':'🔌','의류':'👕','가구/인테리어':'🪑','스포츠/레저':'⚽','도서':'📚','자동차':'🚗' };
  document.getElementById('catTiles').innerHTML = Object.keys(d.categories).map(function(c){
    return '<a class="cat-tile" href="item-list.html?cat='+encodeURIComponent(c)+'"><div class="ico">'+(catIcons[c]||'📦')+'</div><div class="nm">'+c+'</div></a>';
  }).join('');

  // 실시간 인기 상품 — GET /api/items (찜 많은 순 상위 5)
  var CAT_ICON = { '전자제품':['th-elec','📱'],'의류':['th-fashion','👕'],'가구/인테리어':['th-furniture','🛋️'],'스포츠/레저':['th-sports','⚽'],'도서':['th-hobby','📚'],'자동차':['th-car','🚗'] };
  function majorOf(sub){ var C=d.categories||{}; for(var m in C){ if((C[m]||[]).indexOf(sub)>=0) return m; } return null; }
  function iconFor(c){ var mj=majorOf(c)||c; return CAT_ICON[mj]||['th-elec','📦']; }
  function fmtTime(ts){ if(!ts) return '방금'; var t=new Date(ts); if(isNaN(t)) return ts; var df=(Date.now()-t.getTime())/1000; if(df<3600) return Math.floor(df/60)+'분 전'; if(df<86400) return Math.floor(df/3600)+'시간 전'; return (t.getMonth()+1)+'월 '+t.getDate()+'일'; }
  function card(v){
    var ic=iconFor(v.cateName), T=window.TRADY, liked=window.tradyLikes[v.itemNum]?' on':'';
    var thumb = v.thumbnail ? '<div class="card-thumb" style="background:url('+v.thumbnail+') center/cover no-repeat">'
      : '<div class="card-thumb '+ic[0]+'"><span class="emoji">'+ic[1]+'</span>';
    return '<a class="card" href="/item-detail.html?id='+v.itemNum+'">'+thumb+
      '<button class="like-btn'+liked+'" data-like="'+v.itemNum+'" onclick="return tradyToggleLike(event,'+v.itemNum+')">♥</button></div>'+
      '<div class="card-body"><div class="card-sub" style="display:inline-block;font-size:11px;font-weight:700;color:#8E2042;background:#FBE8ED;padding:2px 8px;border-radius:6px;margin-bottom:7px">'+(v.cateName||'중고거래')+'</div>'+
      '<div class="card-title">'+(v.title||'')+'</div><div class="card-price">'+T.won(v.price||0)+'</div>'+
      '<div class="card-meta"><span>'+(v.region||'지역 미정')+' · '+fmtTime(v.createdAt)+'</span><span class="cm-stat">조회 '+(v.viewCount||0)+'</span><span class="cm-stat">♥ '+(v.wishCount||0)+'</span></div></div></a>';
  }
  fetch('/api/items')
    .then(function(r){ return r.ok?r.json():[]; })
    .then(function(list){
      // 인기 상품 = 조회수 + 찜수 합산이 가장 높은 5개
      list = (list||[]).slice().sort(function(a,b){
        var sa = (a.viewCount||0) + (a.wishCount||0);
        var sb = (b.viewCount||0) + (b.wishCount||0);
        return sb - sa;
      }).slice(0,5);
      var box = document.getElementById('hotItems');
      box.innerHTML = list.length ? list.map(card).join('')
        : '<div class="empty" style="grid-column:1/-1"><div class="ico">📦</div><div class="t">아직 등록된 상품이 없어요</div><a class="btn btn-primary" href="/item-write.html" style="margin-top:14px;padding:11px 22px">상품 등록</a></div>';
    })
    .catch(function(){ document.getElementById('hotItems').innerHTML=''; });

  // 커뮤니티 인기글 — GET /api/boards (조회 많은 순 상위 4)
  fetch('/api/boards?type=FREE')
    .then(function(r){ return r.ok?r.json():[]; })
    .then(function(list){
      list = (list||[]).slice().sort(function(a,b){ return (b.viewCount||0)-(a.viewCount||0); }).slice(0,4);
      var box = document.getElementById('hotPosts');
      box.innerHTML = list.length ? list.map(function(p){
        return '<a class="post-row" href="/board-detail.html?id='+p.boardNum+'"><span class="pboard">'+(p.category||'자유게시판')+'</span><span class="ptitle">'+(p.title||'')+'</span><span class="pmeta">💬 '+(p.replyCount||0)+' · 조회 '+(p.viewCount||0)+'</span></a>';
      }).join('') : '<div style="padding:20px;color:#a3939a;font-size:14px">아직 게시글이 없어요</div>';
    })
    .catch(function(){ document.getElementById('hotPosts').innerHTML=''; });
})();
