/* ===== 상품 등록/수정 폼(item-form) 스크립트 =====
   item-write.html, item-update.html 공용.
   ?id= 가 있으면 수정 모드(데이터 미리채움 + 상태 선택 + 삭제 버튼).
*/
tradyInitHeader('market');

(function(){
  var d = window.TRADY_DATA, T = window.TRADY;
  var editId = T.param('id');
  var editing = editId != null;
  var item = null;   // 수정 모드: 서버(GET /api/items/{id})에서 불러온 상품

  var form = { category: '', images: [], status: '판매중' };

  // 카테고리 대분류 → 소분류 드롭다운 (거래 지역과 동일한 방식) — 관리자 카테고리 관리와 실시간 동기화
  var catMajorSel = document.getElementById('fCatMajor');
  var catSubSel = document.getElementById('fCatSub');
  function majorOfCat(name){ for(var m in d.categories){ if(m===name || (d.categories[m]||[]).indexOf(name)>=0) return m; } return null; }
  function fillCatSub(major, selected){
    catSubSel.innerHTML = '<option value="">소분류 선택</option>';
    (d.categories[major]||[]).forEach(function(sub){
      var o=document.createElement('option'); o.value=sub; o.textContent=sub;
      if(sub===selected) o.selected=true;
      catSubSel.appendChild(o);
    });
  }
  tradyOnCategoriesReady(function(){
    if(catMajorSel && catSubSel){
      Object.keys(d.categories).forEach(function(m){
        var o=document.createElement('option'); o.value=m; o.textContent=m; catMajorSel.appendChild(o);
      });
      var initMajor = form.category ? (majorOfCat(form.category) || form.category) : '';
      if(initMajor){ catMajorSel.value = initMajor; fillCatSub(initMajor, form.category!==initMajor ? form.category : ''); }
      catMajorSel.addEventListener('change', function(){ fillCatSub(catMajorSel.value); form.category = catMajorSel.value; });
      catSubSel.addEventListener('change', function(){ form.category = catSubSel.value || catMajorSel.value; });
    }
  });

  // 거래 지역 드롭다운 (시/도 → 시·군·구), regions.js 사용
  var regionSel = document.getElementById('fRegionSido');
  var guSel = document.getElementById('fRegionGu');
  if(regionSel && guSel && window.TRADY_REGIONS){
    Object.keys(window.TRADY_REGIONS).forEach(function(sido){
      var o=document.createElement('option'); o.value=sido; o.textContent=sido; regionSel.appendChild(o);
    });
    function fillGu(sido, selected){
      guSel.innerHTML='<option value="">시·군·구 선택</option>';
      (window.TRADY_REGIONS[sido]||[]).forEach(function(gu){
        var o=document.createElement('option'); o.value=gu; o.textContent=gu;
        if(gu===selected) o.selected=true;
        guSel.appendChild(o);
      });
    }
    regionSel.addEventListener('change', function(){ fillGu(regionSel.value); });
    window.__fillGu = fillGu;
  }
  function getRegion(){
    if(regionSel && guSel){
      var s=regionSel.value, g=guSel.value;
      return s ? (g ? s+' '+g : s) : '';
    }
    return '';
  }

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

  // 수정 모드: 서버에서 상품을 불러와 폼을 미리 채움
  if(editing){
    fetch('/api/items/'+editId).then(function(r){ return r.ok ? r.json().catch(function(){ return null; }) : null; }).then(function(v){
      if(!v || !v.itemNum){ document.getElementById('formErr').innerHTML='<div class="form-err">상품 정보를 불러오지 못했습니다.</div>'; return; }
      item = { title:v.title, price:v.price, loc:v.region, img:v.thumbnail, cat:v.cateName, content:v.content };
      form.status = { 1:'판매중', 2:'예약중', 3:'거래완료' }[v.status] || '판매중';
      prefill();
    });
  }
  // 카테고리 미리 선택 (카테고리 목록이 아직이면 tradyOnCategoriesReady 쪽에서 form.category로 선택)
  function setCategory(cat){
    form.category = cat || '';
    if(!catMajorSel || !catSubSel || catMajorSel.options.length <= 1 || !form.category) return;
    var major = majorOfCat(form.category) || form.category;
    catMajorSel.value = major; fillCatSub(major, form.category!==major ? form.category : '');
  }
  function prefill(){
    document.querySelector('.form-title').textContent = '상품 수정';
    document.title = 'Trady — 상품 수정';
    document.getElementById('fTitle').value = item.title || '';
    document.getElementById('fPrice').value = item.price != null ? item.price : '';
    var desc = document.getElementById('fDesc'); if(desc) desc.value = item.content || '';
    setCategory(item.cat);
    // 지역 미리채움 (예: "서울 마포구" → 시/도=서울, 구=마포구)
    if(regionSel && item.loc){
      var parts = String(item.loc).split(' ');
      regionSel.value = parts[0] || '';
      if(window.__fillGu) window.__fillGu(parts[0], parts.slice(1).join(' '));
    }
    if(item.img){ form.images=[item.img]; renderImages(); }
    // 거래 상태 선택 추가
    var statusWrap = document.createElement('div');
    statusWrap.innerHTML = '<div class="field-label">거래 상태</div><div class="status-chips" id="fStatus"></div>';
    document.querySelector('.form-fields').insertBefore(statusWrap, document.querySelector('.form-fields').children[3]);
    renderStatus();
    // 버튼 영역: 삭제 + 수정완료
    var submit = document.querySelector('#itemForm button[type=submit]');   // 헤더 검색 버튼이 아니라 폼의 등록 버튼
    submit.textContent = '수정 완료';
    var foot = document.createElement('div'); foot.className='form-foot';
    submit.parentNode.insertBefore(foot, submit);
    var del = document.createElement('button'); del.type='button'; del.className='btn btn-danger-ghost'; del.style.padding='14px 24px'; del.textContent='삭제하기';
    del.onclick = function(){
      if(!confirm("'"+item.title+"' 글을 삭제할까요?")) return;
      fetch('/api/items/'+editId, { method:'DELETE' }).then(function(r){
        if(r.ok){ alert('삭제되었습니다.'); location.href='mypage.html?tab=listings'; }
        else alert(r.status===403 ? '내 상품만 삭제할 수 있습니다.' : r.status===401 ? '로그인이 필요합니다.' : '삭제에 실패했습니다.');
      });
    };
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
    var region=getRegion();
    var content=(document.getElementById('fDesc')||{}).value || '';
    var miss=[];
    if(!title) miss.push('제목'); if(!form.category) miss.push('카테고리'); if(!price) miss.push('가격'); if(!content.trim()) miss.push('상세 설명');
    var err=document.getElementById('formErr');
    if(miss.length){ err.innerHTML='<div class="form-err">'+miss.join(', ')+' 항목을 입력해 주세요</div>'; return; }
    err.innerHTML='';

    var submitBtn = document.querySelector('#itemForm button[type=submit]');
    if(submitBtn) submitBtn.disabled = true;

    var statusCode = { '판매중':1, '예약중':2, '거래완료':3 }[form.status] || 1;

    if(editing){
      // 수정: PUT /api/items/{id}
      fetch('/api/items/'+editId, {
        method:'PUT', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ title:title, content:content, price:Number(price), region:region,
                               cateName:form.category, status:statusCode, thumbnail: form.images[0] || null })
      }).then(function(r){
          if(r.ok){ location.href='mypage.html?tab=listings'; return; }
          if(submitBtn) submitBtn.disabled=false;
          // 금칙어("bannedWord:단어") · 너무 긴 입력({msg}) 은 서버가 알려 준 내용으로 안내
          return r.text().then(function(t){
            var msg = r.status===403 ? '내 상품만 수정할 수 있습니다.' : r.status===401 ? '로그인이 필요합니다.' : '저장에 실패했습니다.';
            if(t.indexOf('bannedWord:')===0) msg = '사용할 수 없는 단어('+t.slice(11)+')가 들어 있어요. 고쳐서 다시 시도해 주세요.';
            else { try { var j = JSON.parse(t); if(j && j.msg) msg = j.msg; } catch(e){} }
            err.innerHTML='<div class="form-err">'+tradyEscape(msg)+'</div>';
          });
        })
        .catch(function(){ if(submitBtn) submitBtn.disabled=false; err.innerHTML='<div class="form-err">저장 중 오류가 발생했습니다.</div>'; });
    } else {
      // 등록: POST /api/items (SELLER_NUM 은 서버가 로그인 사용자로 설정)
      fetch('/api/items', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ title:title, content:content, price:Number(price), region:region,
                               cateName:form.category, thumbnail: form.images[0] || null })
      }).then(function(r){ return r.json().catch(function(){ return {ok:r.ok}; }); })
        .then(function(res){
          if(res && res.ok){
            location.href = res.itemNum ? ('item-detail.html?id='+res.itemNum) : ('item-list.html?cat='+encodeURIComponent(form.category));
          } else {
            if(submitBtn) submitBtn.disabled=false;
            err.innerHTML='<div class="form-err">'+tradyEscape((res&&res.msg)||'등록에 실패했습니다. 로그인 상태를 확인해 주세요.')+'</div>';
          }
        })
        .catch(function(){ if(submitBtn) submitBtn.disabled=false; err.innerHTML='<div class="form-err">등록 중 오류가 발생했습니다.</div>'; });
    }
  });
})();
