/* ===== 마이페이지(mypage) 스크립트 ===== */
tradyInitHeader('mypage');

(function(){
  var T = window.TRADY, d = window.TRADY_DATA;
  var tab = T.param('tab') || 'profile';

  var navDefs = [['profile','프로필'],['listings','판매 상품'],['trades','거래 내역'],['wishlist','찜한 상품'],['reviews','거래 후기'],['settings','계정 설정']];
  var meta = {
    profile:['마이페이지','내 활동과 거래 현황을 한눈에'],
    listings:['판매 상품','내가 등록한 상품'],
    trades:['거래 내역','구매·판매 내역을 확인하세요'],
    wishlist:['찜한 상품','관심 있게 본 상품'],
    reviews:['거래 후기','거래 상대에게 받은 후기'],
    settings:['계정 설정','프로필과 알림 설정']
  };
  var statusColor = {'판매중':'st-sold','예약중':'st-reserved','거래완료':'st-done'};

  var myListings = [];
  var trades = [];
  var reviews = [];
  var notif = { chat:true, deal:true, marketing:false };
  var tradeFilter='all', reviewScore=5;

  function renderNav(){
    document.getElementById('mpNav').innerHTML = navDefs.map(function(a){
      return '<button class="side-item'+(tab===a[0]?' on':'')+'" data-t="'+a[0]+'">'+a[1]+'</button>';
    }).join('');
    document.querySelectorAll('[data-t]').forEach(function(el){ el.onclick=function(){ tab=el.getAttribute('data-t'); render(); }; });
  }
  function stars(n){ return '<span style="color:#F0A500">'+'★'.repeat(n)+'</span><span style="color:#e3dadd">'+'★'.repeat(5-n)+'</span>'; }

  function render(){
    renderNav();
    var sn=document.getElementById('sideName'); if(sn) sn.textContent = d.user.name;
    document.getElementById('mpTitle').textContent = meta[tab][0];
    document.getElementById('mpSub').textContent = meta[tab][1];
    var c = document.getElementById('mpContent');
    if(tab==='profile')	 {
	    c.innerHTML = viewProfile();
	    bindProfile();
	}
    else if(tab==='listings') c.innerHTML = viewListings();
    else if(tab==='trades'){ c.innerHTML = viewTrades(); bindTrades(); }
    else if(tab==='wishlist') c.innerHTML = viewWishlist();
    else if(tab==='reviews'){ c.innerHTML = viewReviews(); bindReviews(); }
    else if(tab==='settings'){ c.innerHTML = viewSettings(); bindSettings(); }
  }

  
	  
  function viewProfile(){
      
	var profileImage = d.user.photo
	        ? '<img src="/assets/upload/' + d.user.photo + '" class="profile-img-preview">'
	        : userSvg().replace('width="18" height="18"', 'width="40" height="40"');
	var likedCount = d.items.filter(function(p){return window.tradyLikes[p.id];}).length;
      var stat = [
          ['판매중', myListings.filter(function(p){return p.status==='판매중';}).length, '#1F9D6B'],
          ['거래완료', trades.filter(function(t){return t.status==='거래완료';}).length + myListings.filter(function(p){return p.status==='거래완료';}).length, '#2a2122'],
          ['찜한 상품', likedCount, '#D62F54'],
          ['받은 후기', reviews.length, '#2a2122']
      ];

      return '<div class="prof-card">' +
          '<div class="pavatar-wrap">' +
		  '<div class="pavatar" id="profileImageBox">' +
		      profileImage +
		  '</div>' +
              '<button type="button" class="profile-edit-btn" id="profileEditBtn">✎</button>' +
          '</div>' +

          '<div style="flex:1">' +
              '<div class="pname"><b>' + d.user.name + '</b><span>@' + d.user.nickname + '</span></div>' +
              '<div class="pfollow"><span><b style="color:#2a2122">0</b> 팔로워</span><span><b style="color:#2a2122">0</b> 팔로잉</span></div>' +
              '<div class="pbar-wrap"><div class="pbar-top"><span style="color:#8a8082">평점</span><span class="v"><span style="color:#e3dadd">★</span> <span style="color:#b0a6a8;font-weight:600">평가 없음</span></span></div><div class="pbar"><i style="width:0"></i></div></div>' +
          '</div>' +

		  '<div class="photo-modal hidden" id="photoModal">' +
		      '<div class="photo-modal-box modern">' +
		          '<button type="button" class="modal-close" id="closePhotoBtn">×</button>' +

		          
		          '<h3>프로필 사진 변경</h3>' +
		          '<p class="modal-desc">현재 사진을 확인하고 새 이미지를 선택해 주세요.</p>' +

		          '<div class="photo-preview" id="photoPreview">사진 미리보기</div>' +

		          '<input type="file" id="profileUpload" accept="image/*" style="display:none">' +

		          '<div class="photo-actions">' +
		              '<button type="button" id="choosePhotoBtn" class="btn-light">사진 선택</button>' +
		              '<button type="button" id="savePhotoBtn" class="btn-primary">변경 확정</button>' +
		          '</div>' +
		      '</div>' +
		  '</div>' +
      '</div>' +

      '<div class="stats">' +
          stat.map(function(s){
              return '<div class="stat"><div class="l">' + s[0] + '</div><div class="v" style="color:' + s[2] + '">' + s[1] + '</div></div>';
          }).join('') +
      '</div>';
  }
  function viewListings(){
    return '<div class="mp-grid3">'+myListings.map(function(p){
      return '<div class="li-card" onclick="location.href=\'item-detail.html?id='+p.id+'\'">'+
        '<div class="li-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span><span class="status-badge '+statusColor[p.status]+'" style="position:absolute;top:10px;left:10px">'+p.status+'</span>'+
        '<button class="del" onclick="mpDelete(event,'+p.id+')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D62F54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg></button></div>'+
        '<div class="li-body"><div class="t">'+p.title+'</div><div class="p">'+T.won(p.price)+'</div></div></div>';
    }).join('')+'</div>';
  }
  window.mpDelete = function(e,id){ e.stopPropagation(); if(confirm('이 글을 삭제할까요?')){ myListings=myListings.filter(function(p){return p.id!==id;}); render(); } };

  function viewTrades(){
    var tabs=[['all','전체'],['buy','구매'],['sell','판매']];
    var list = trades.filter(function(t){ return tradeFilter==='all'||t.type===tradeFilter; });
    var sc={'거래완료':'st-done','예약중':'st-reserved','판매중':'st-sold'};
    return '<div class="trade-tabs">'+tabs.map(function(a){return '<button class="chip'+(tradeFilter===a[0]?' on':'')+'" data-tf="'+a[0]+'">'+a[1]+'</button>';}).join('')+'</div>'+
      '<div style="display:flex;flex-direction:column;gap:12px">'+list.map(function(t){
        var typeC = t.type==='buy'?'#2F7DD6':'#8E2042', typeBg=t.type==='buy'?'#E7F0FB':'#FBE8ED';
        return '<div class="trade-row" onclick="location.href=\'item-detail.html?id=1\'"><div class="timg '+t.th+'">'+t.icon+'</div>'+
          '<div style="min-width:0"><div style="display:flex;align-items:center;gap:8px"><span class="ttype" style="color:'+typeC+';background:'+typeBg+'">'+(t.type==='buy'?'구매':'판매')+'</span><span class="ttitle">'+t.title+'</span></div>'+
          '<div class="tmeta">'+(t.type==='buy'?'판매자':'구매자')+' '+t.counter+' · '+t.date+'</div></div>'+
          '<div class="tprice"><div class="pr">'+T.won(t.price)+'</div><span class="status-badge '+(sc[t.status]||'st-sold')+'" style="font-size:11px">'+t.status+'</span></div></div>';
      }).join('')+'</div>';
  }
  function bindTrades(){ document.querySelectorAll('[data-tf]').forEach(function(b){ b.onclick=function(){ tradeFilter=b.getAttribute('data-tf'); render(); }; }); }

  function viewWishlist(){
    var liked = d.items.filter(function(p){return window.tradyLikes[p.id];});
    if(liked.length===0) return '<div class="empty"><div class="ico">🤍</div><div class="t">아직 찜한 상품이 없어요</div><div class="s">마음에 드는 상품에 ♥를 눌러보세요</div><a class="btn btn-primary" href="item-list.html" style="margin-top:18px;padding:11px 22px">상품 둘러보기</a></div>';
    return '<div class="mp-grid3">'+liked.map(function(p){
      return '<div class="li-card" onclick="location.href=\'item-detail.html?id='+p.id+'\'"><div class="li-thumb '+p.th+'"><span class="emoji">'+p.icon+'</span></div><div class="li-body"><div class="t">'+p.title+'</div><div class="p">'+T.won(p.price)+'</div></div></div>';
    }).join('')+'</div>';
  }

  function viewReviews(){
    return '<div style="display:flex;flex-direction:column;gap:14px">'+
      '<div class="rev-form"><div style="font-size:15px;font-weight:800;margin-bottom:14px">거래 후기 작성</div>'+
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><span style="font-size:13.5px;color:#8a8082">별점</span><div class="rev-stars" id="revStars"></div><span style="font-size:14px;font-weight:800;color:#D62F54;margin-left:4px" id="revScoreLabel">'+reviewScore+'.0</span></div>'+
        '<textarea class="input" id="revText" rows="3" placeholder="거래 경험을 남겨주세요 (시간 약속, 상품 상태, 친절도 등)"></textarea>'+
        '<div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn btn-primary" id="revSubmit" style="padding:11px 26px;font-size:14px">후기 등록</button></div></div>'+
      reviews.map(function(r){
        return '<div class="rev"><div class="top"><div class="avatar" style="width:42px;height:42px">'+userSvg()+'</div><div style="flex:1"><div class="nm">'+r.name+'</div><div class="stars">'+stars(r.rating)+'</div></div><span class="date">'+r.date+'</span></div><div class="txt">'+r.text+'</div></div>';
      }).join('')+'</div>';
  }
  function bindReviews(){
    function renderStars(){ document.getElementById('revStars').innerHTML=[1,2,3,4,5].map(function(n){return '<button data-s="'+n+'" style="color:'+(n<=reviewScore?'#F0A500':'#d8cdd0')+'">'+(n<=reviewScore?'★':'☆')+'</button>';}).join(''); document.getElementById('revScoreLabel').textContent=reviewScore+'.0'; document.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){reviewScore=+b.getAttribute('data-s');renderStars();};}); }
    renderStars();
    document.getElementById('revSubmit').onclick=function(){ var t=document.getElementById('revText').value.trim(); if(!t) return; reviews.unshift({name:d.user.name,rating:reviewScore,date:'2026.06.30',text:t}); reviewScore=5; render(); };
  }

  function viewSettings(){
    function tg(on){ return 'background:'+(on?'#D62F54':'#ddd2d6')+'"><i style="left:'+(on?'25px':'3px'); }
    return '<div class="flex-col">'+
      '<div class="set-box"><h3>기본 정보</h3>'+
        '<div class="set-field"><div class="l">이름 <span style="color:#c3b4b8">(변경 불가)</span></div><div class="set-readonly">'+d.user.name+'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c3b4b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:auto"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div></div>'+
        '<div class="set-field"><div class="l">닉네임</div><input class="input" id="setNick" value="'+(d.user.nickname||d.user.name)+'"></div>'+
        '<div class="set-field"><div class="l">이메일</div><input class="input" id="setEmail" value="'+(d.user.email||'')+'"></div>'+
        '<div class="set-field" style="margin-bottom:0"><div class="l">전화번호</div><input class="input" id="setPhone" value="'+(d.user.phone||'')+'" placeholder="010-0000-0000"></div></div>'+
      '<div class="set-box"><h3>비밀번호 변경</h3><div class="set-field"><div class="l">새 비밀번호</div><input class="input" id="setPw1" type="password" placeholder="새 비밀번호 입력"></div><div class="set-field" style="margin-bottom:0"><div class="l">새 비밀번호 확인</div><input class="input" id="setPw2" type="password" placeholder="새 비밀번호 다시 입력"></div></div>'+
      '<div class="set-box"><h3>집 주소</h3><div class="set-field"><div class="l">기본 주소</div><input class="input" value="서울특별시 강남구 테헤란로 123"></div><div class="set-field" style="margin-bottom:0"><div class="l">상세 주소</div><input class="input" value="101동 1004호"></div></div>'+
      '<div class="set-box"><h3>알림 설정</h3>'+
        toggleRow('chat','채팅 알림','새로운 채팅 메시지 알림')+toggleRow('deal','거래 알림','관심 상품 가격 변동 및 거래 알림')+toggleRow('marketing','마케팅 수신','이벤트·혜택 소식 받기')+'</div>'+
      '<button class="btn btn-primary" id="setSave" style="align-self:flex-end;padding:14px 34px">변경사항 저장</button></div>';
  }
  function toggleRow(key,label,desc){
    var on=notif[key];
    return '<div class="toggle-row"><div><div class="tl">'+label+'</div><div class="td">'+desc+'</div></div><button class="tg" data-tg="'+key+'" style="background:'+(on?'#D62F54':'#ddd2d6')+'"><i style="left:'+(on?'25px':'3px')+'"></i></button></div>';
  }
  function bindSettings(){
    document.querySelectorAll('[data-tg]').forEach(function(b){ b.onclick=function(){ var k=b.getAttribute('data-tg'); notif[k]=!notif[k]; render(); }; });
    document.getElementById('setSave').onclick=function(){
      var nick=document.getElementById('setNick').value.trim();
      var email=document.getElementById('setEmail').value.trim();
      var phone=document.getElementById('setPhone').value.trim();
      var pw1=document.getElementById('setPw1').value;
      var pw2=document.getElementById('setPw2').value;
      // 비밀번호 변경 검증 (입력했을 때만)
      if(pw1||pw2){
        if(pw1.length<8){ alert('비밀번호는 8자 이상이어야 합니다.'); return; }
        if(pw1!==pw2){ alert('새 비밀번호가 일치하지 않습니다.'); return; }
      }
      if(nick){ d.user.nickname=nick; }
      if(email){ d.user.email=email; }
      d.user.phone=phone;
      var side=document.getElementById('sideName'); if(side&&nick) side.textContent=nick;
      // 백엔드 연동: 본인 정보 수정 (닉네임/이메일/전화번호 + 선택 비밀번호)
      fetch('/api/member/update', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ nickname:nick, email:email, phone:phone, newPassword: (pw1||null) })
      }).then(function(r){ return r.json().catch(function(){ return {ok:r.ok}; }); })
        .then(function(res){ alert(res && res.ok ? (pw1?'변경사항과 비밀번호가 저장되었습니다.':'변경사항이 저장되었습니다.') : ((res&&res.msg)||'저장에 실패했습니다.')); render(); })
        .catch(function(){ alert('저장 중 오류가 발생했습니다.'); });
    };
  }

  function bindProfile(){
      var selectedFile = null;

	  document.getElementById('profileEditBtn').onclick = function(){

	      if(d.user.photo){
	          photoPreview.innerHTML =
	              '<img src="/assets/upload/' + d.user.photo + '" class="preview-img">';
	      }else{
	          photoPreview.innerHTML = '사진 미리보기';
	      }

	      photoModal.classList.remove('hidden');
	  }

      document.getElementById('closePhotoBtn').onclick = function(){
          selectedFile = null;
          document.getElementById('photoModal').classList.add('hidden');
          document.getElementById('photoPreview').innerHTML = '사진 미리보기';
      };

      document.getElementById('choosePhotoBtn').onclick = function(){
          document.getElementById('profileUpload').click();
      };

      document.getElementById('profileUpload').onchange = function(){
          selectedFile = this.files[0];

          if(!selectedFile) return;

          var reader = new FileReader();

          reader.onload = function(e){
              document.getElementById('photoPreview').innerHTML =
                  '<img src="' + e.target.result + '">';
          };

          reader.readAsDataURL(selectedFile);
      };

      document.getElementById('savePhotoBtn').onclick = function(){
          if(!selectedFile){
              alert('변경할 사진을 선택하세요.');
              return;
          }

          var formData = new FormData();
          formData.append('photo', selectedFile);

		  var tokenMeta = document.querySelector('meta[name="csrf-token"]');
		  var headerMeta = document.querySelector('meta[name="csrf-header"]');

		  if (!tokenMeta || !headerMeta) {
		      alert('CSRF 토큰 정보가 없습니다.');
		      return;
		  }

		  var token = tokenMeta.content;
		  var header = headerMeta.content;

          fetch('/member/updatePhoto', {
              method: 'POST',
              headers: {
                  [header]: token
              },
              body: formData
          })
          .then(function(res){
              return res.json();
          })
		  .then(function(param){
		      if(param.result == 'success'){

		          d.user.photo = param.photo;
				
		          alert('프로필 사진이 변경되었습니다.');
				  $('#profileImageBox').html(
				         '<img src="/assets/upload/' + param.photo + '" class="profile-img-preview">'
				     );

				     $('.avatar').first().html(
				         '<img src="/assets/upload/' + param.photo + '" class="header-profile-img">'
				     );

				     $('#photoModal').addClass('hidden');
				  $('#sideAvatar').html(
				      '<img src="/assets/upload/' + param.photo + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">'
				  );
				  
		          document.getElementById('photoModal').classList.add('hidden');

				  $('#headerAvatar').html(
				             '<img src="/assets/upload/' + param.photo + '" class="header-profile-img">'
				         );
				  
		          render();

		      }else{
		          alert('프로필 사진 변경 실패');
		      }
		  });
      };
  }
  
  
  
  
  
  
  
  render();
  
  
  
  
})();
