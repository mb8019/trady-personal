/* ===== 상품 등록/수정 폼(item-form) 스크립트 =====
   item-write.html, item-update.html 공용.
   ?id= 가 있으면 수정 모드(데이터 미리채움 + 상태 선택 + 삭제 버튼).
*/
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  var editId = T.param('id');
  var editing = editId != null;
  var item = editing ? d.items.filter(function(x){return x.id===Number(editId);})[0] : null;

  var form = { category: item? item.cat : '', images: [], status: item? '판매중':'판매중' };

  // 카테고리 칩
  function renderCats(){
    document.getElementById('fCats').innerHTML = Object.keys(d.categories).map(function(c){
      return '<button type="button" class="chip'+(form.category===c?' on':'')+'" data-cat="'+c+'">'+c+'</button>';
    }).join('');
    document.querySelectorAll('#fCats .chip').forEach(function(b){
      b.onclick = function(){ form.category=b.getAttribute('data-cat'); renderCats(); };
    });
  }
  renderCats();

  // 이미지 업로드
  var imgInput = document.getElementById('imgInput');
  imgInput.addEventListener('change', function(e){
    var file = e.target.files[0]; if(!file) return;
    var reader = new FileReader();
    reader.onload = function(ev){ form.images.push(ev.target.result); renderImages(); };
    reader.readAsDataURL(file); e.target.value='';
  });
  function renderImages(){
    var row = document.getElementById('imgRow');
    // 첫 요소(라벨) 유지, 나머지 재생성
    row.querySelectorAll('.img-thumb').forEach(function(n){n.remove();});
    form.images.forEach(function(src,i){
      var div = document.createElement('div');
      div.className='img-thumb'; div.style.backgroundImage='url('+src+')';
      div.innerHTML = '<button type="button" class="x">×</button>'+(i===0?'<span class="rep">대표</span>':'');
      div.querySelector('.x').onclick=function(){ form.images.splice(i,1); renderImages(); };
      row.appendChild(div);
    });
    document.getElementById('imgCount').textContent = form.images.length+'/5';
  }

  // 미리채움(수정 모드)
  if(editing && item){
    document.querySelector('.form-title').textContent = '상품 수정';
    document.title = 'Trady — 상품 수정';
    document.getElementById('fTitle').value = item.title;
    document.getElementById('fPrice').value = item.price;
    document.getElementById('fRegion').value = item.loc;
    if(item.img){ form.images=[item.img]; renderImages(); }
    // 거래 상태 선택 추가
    var statusWrap = document.createElement('div');
    statusWrap.innerHTML = '<div class="field-label">거래 상태</div><div class="status-chips" id="fStatus"></div>';
    document.querySelector('.form-fields').insertBefore(statusWrap, document.querySelector('.form-fields').children[3]);
    renderStatus();
    // 버튼 영역: 삭제 + 수정완료
    var submit = document.querySelector('button[type=submit]');
    submit.textContent = '수정 완료';
    var foot = document.createElement('div'); foot.className='form-foot';
    submit.parentNode.insertBefore(foot, submit);
    var del = document.createElement('button'); del.type='button'; del.className='btn btn-danger-ghost'; del.style.padding='14px 24px'; del.textContent='삭제하기';
    del.onclick = function(){ if(confirm("'"+item.title+"' 글을 삭제할까요?")){ alert('삭제되었습니다. (데모)'); location.href='mypage.html?tab=listings'; } };
    submit.style.alignSelf='auto';
    foot.appendChild(del); foot.appendChild(submit);
  }
  function renderStatus(){
    var el = document.getElementById('fStatus'); if(!el) return;
    var cols = { '판매중':'#1F9D6B','예약중':'#E8722B','거래완료':'#9a9092' };
    el.innerHTML = ['판매중','예약중','거래완료'].map(function(s){
      var on = form.status===s;
      return '<button type="button" class="chip'+(on?' on':'')+'" data-st="'+s+'" style="'+(on?'background:'+cols[s]+';border-color:'+cols[s]:'')+'">'+s+'</button>';
    }).join('');
    el.querySelectorAll('[data-st]').forEach(function(b){ b.onclick=function(){ form.status=b.getAttribute('data-st'); renderStatus(); }; });
  }

  // 제출
  document.getElementById('itemForm').addEventListener('submit', function(e){
    e.preventDefault();
    var title=document.getElementById('fTitle').value.trim();
    var price=document.getElementById('fPrice').value.replace(/[^0-9]/g,'');
    var miss=[];
    if(!title) miss.push('제목'); if(!form.category) miss.push('카테고리'); if(!price) miss.push('가격');
    var err=document.getElementById('formErr');
    if(miss.length){ err.innerHTML='<div class="form-err">'+miss.join(', ')+' 항목을 입력해 주세요</div>'; return; }
    err.innerHTML='';
    alert((editing?'수정':'등록')+'되었습니다. (데모 — 실제로는 서버에 저장)');
    location.href = editing ? 'mypage.html?tab=listings' : 'item-list.html?cat='+encodeURIComponent(form.category);
  });
})();
