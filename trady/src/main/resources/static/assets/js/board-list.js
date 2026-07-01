/* ===== 커뮤니티 목록(board-list) 스크립트 ===== */
tradyInitHeader('community');

(function(){
  var boards = window.TRADY_BOARDS, subs = window.TRADY_BOARD_SUB, posts = window.TRADY_POSTS;
  var cur = window.TRADY.param('board') || '인기글';

  function renderNav(){
    document.getElementById('boardNav').innerHTML = boards.map(function(b){
      return '<button class="side-item'+(cur===b?' on':'')+'" data-b="'+b+'">'+b+'</button>';
    }).join('');
    document.querySelectorAll('[data-b]').forEach(function(el){ el.onclick=function(){ cur=el.getAttribute('data-b'); render(); }; });
  }
  function render(){
    renderNav();
    document.getElementById('boardTitle').textContent = cur;
    document.getElementById('boardSub').textContent = subs[cur]||'';
    var list = cur==='인기글' ? posts.slice().sort(function(a,b){return b.likes-a.likes;}) : posts.filter(function(p){return p.board===cur;});
    document.getElementById('postList').innerHTML = list.map(function(p){
      return '<a class="pcard" href="board-detail.html?id='+p.id+'">'+
        '<div class="ptag"><span class="pboard">'+p.board+'</span><span class="pauthor">'+p.author+' · '+p.time+'</span></div>'+
        '<div class="ptitle">'+p.title+'</div><div class="pexcerpt">'+p.excerpt+'</div>'+
        '<div class="pstats"><span>♥ '+p.likes+'</span><span>💬 '+p.comments+'</span><span>조회 '+p.views+'</span></div></a>';
    }).join('');
  }
  render();
})();
