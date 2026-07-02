/* ===== 커뮤니티 게시글 상세(board-detail) 스크립트 ===== */
tradyInitHeader('community');

(function(){
  var posts = window.TRADY_POSTS, commentsMap = window.TRADY_COMMENTS;
  var id = window.TRADY.param('id');
  var p = posts.filter(function(x){return x.id===id;})[0] || posts[0];
  if(!p){
    document.getElementById('postDetail').innerHTML = '<div class="empty" style="margin:40px auto"><div class="ico">📝</div><div class="t">게시글을 찾을 수 없어요</div><div class="s">삭제되었거나 존재하지 않는 글입니다</div></div>';
    return;
  }
  var liked = false, likeCount = p.likes;
  var comments = (commentsMap[id]||[]).slice();

  function render(){
    document.getElementById('postDetail').innerHTML =
      '<span class="pd-board">'+p.board+'</span>'+
      '<h1 class="pd-title">'+p.title+'</h1>'+
      '<div class="pd-author"><div class="avatar" style="width:42px;height:42px">'+userSvg()+'</div>'+
        '<div style="flex:1"><div class="nm">'+p.author+'</div><div class="meta">'+p.time+' · 조회 '+p.views+'</div></div></div>'+
      '<div class="pd-body">'+p.body+'</div>'+
      '<div class="pd-actions"><button class="like'+(liked?' on':'')+'" id="pdLike">♥ 공감 '+likeCount+'</button>'+
        '<button onclick="alert(\'공유 (데모)\')">↗ 공유</button></div>'+
      '<div class="pd-comments-h">댓글 '+comments.length+'</div>'+
      '<div class="cmt-input"><div class="box"><input id="cmtInput" placeholder="따뜻한 댓글을 남겨주세요"></div><button id="cmtSend">등록</button></div>'+
      '<div class="cmt-list" id="cmtList">'+comments.map(cmtHTML).join('')+'</div>';
    document.getElementById('pdLike').onclick = function(){ liked=!liked; likeCount=p.likes+(liked?1:0); render(); };
    document.getElementById('cmtSend').onclick = addComment;
    document.getElementById('cmtInput').onkeydown = function(e){ if(e.key==='Enter'){ e.preventDefault(); addComment(); } };
  }
  function cmtHTML(c){
    return '<div class="cmt"><div class="cavatar">'+userSvg()+'</div><div style="flex:1">'+
      '<div style="display:flex;align-items:center;gap:8px"><span class="cname">'+c.author+'</span><span class="ctime">'+c.time+'</span></div>'+
      '<div class="ctext">'+c.text+'</div></div></div>';
  }
  function addComment(){
    var i=document.getElementById('cmtInput'); var t=i.value.trim(); if(!t) return;
    comments.push({author:'홍길동',time:'방금',text:t}); render();
  }
  render();
})();
