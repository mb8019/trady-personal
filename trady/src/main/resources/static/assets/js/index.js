/* ===== 메인(index) 페이지 스크립트 ===== */
tradyInitHeader('home');

(function(){
  var d = window.TRADY_DATA;

  // 카테고리 타일
  var catIcons = { '전자기기':'🔌','의류·패션':'👕','가구·인테리어':'🪑','스포츠·레저':'⚽','도서·취미':'📚','자동차':'🚗' };
  document.getElementById('catTiles').innerHTML = Object.keys(d.categories).map(function(c){
    return '<a class="cat-tile" href="item-list.html?cat='+encodeURIComponent(c)+'"><div class="ico">'+(catIcons[c]||'📦')+'</div><div class="nm">'+c+'</div></a>';
  }).join('');

  // 실시간 인기 상품 (찜 많은 순 상위 5)
  var hot = d.items.slice().sort(function(a,b){return b.likes-a.likes;}).slice(0,5);
  document.getElementById('hotItems').innerHTML = hot.map(function(p){
    return tradyItemCard(p, { liked: !!window.tradyLikes[p.id] });
  }).join('');

  // 커뮤니티 인기글
  var posts = [
    { board:'나눔', title:'이사 정리하며 소소한 물건 나눔합니다', likes:203, comments:88 },
    { board:'정보공유', title:'중고거래 사기 유형과 예방법 총정리', likes:142, comments:38 },
    { board:'거래후기', title:'정말 좋은 판매자님과 거래했어요!', likes:98, comments:21 },
    { board:'정보공유', title:'아이폰 배터리 성능 체크하는 법', likes:76, comments:14 }
  ];
  document.getElementById('hotPosts').innerHTML = posts.map(function(p){
    return '<a class="post-row" href="board-detail.html"><span class="pboard">'+p.board+'</span><span class="ptitle">'+p.title+'</span><span class="pmeta">♥ '+p.likes+' · 💬 '+p.comments+'</span></a>';
  }).join('');
})();
