/* ===== 이벤트(event) 스크립트 ===== */
tradyInitHeader('market');

(function(){
  var events = [
    { tag:'신규 회원', title:'첫 거래 수수료 0원', desc:'가입 후 첫 거래는 수수료 무료', period:'~ 2026.07.31', bg:'linear-gradient(120deg,#FBE8ED,#F7D0DC)', tc:'#C9355A', titleC:'#8E2042', href:'event.html' },
    { tag:'친구 초대', title:'친구 초대하고 3,000P', desc:'초대 코드 공유하면 둘 다 적립', period:'상시 진행', bg:'linear-gradient(120deg,#E7F0FB,#CFE0F5)', tc:'#2F7DD6', titleC:'#1E5BA8', href:'event.html' },
    { tag:'시즌 기획전', title:'여름맞이 캠핑·레저전', desc:'인기 레저용품 모아보기', period:'~ 2026.07.15', bg:'linear-gradient(120deg,#E3F4EC,#C7E9D8)', tc:'#1F9D6B', titleC:'#157A52', href:'item-list.html?cat='+encodeURIComponent('스포츠·레저') },
    { tag:'한정 특가', title:'디지털 위클리 특가', desc:'매주 엄선한 전자기기 딜', period:'매주 월요일 오픈', bg:'linear-gradient(120deg,#FCEEE3,#F8DCC4)', tc:'#E8722B', titleC:'#C25410', href:'item-list.html?cat='+encodeURIComponent('전자기기') }
  ];
  document.getElementById('evList').innerHTML = events.map(function(e){
    return '<a class="ev-card" href="'+e.href+'"><div class="top" style="background:'+e.bg+'"><span class="etag" style="color:'+e.tc+'">'+e.tag+'</span><div class="etitle" style="color:'+e.titleC+'">'+e.title+'</div></div>'+
      '<div class="bottom"><div><div class="edesc">'+e.desc+'</div><div class="eperiod">'+e.period+'</div></div><span class="ejoin">참여하기</span></div></a>';
  }).join('');

  var days = [1,2,3,4,5,6,7].map(function(n){
    var done=n<=3, today=n===3;
    return '<div class="ev-day" style="background:'+(today?'#FBE8ED':(done?'#fdf6f8':'#faf8f9'))+';border:1.5px solid '+(today?'#D62F54':'#f0e8ea')+'">'+
      '<div class="d" style="color:'+(done?'#D62F54':'#a3939a')+'">'+n+'일</div>'+
      '<div class="i">'+(done?'✅':(n===7?'🎁':'⭕'))+'</div>'+
      '<div class="p" style="color:'+(n===7?'#E8722B':(done?'#D62F54':'#b0a6a8'))+'">'+(n===7?'5000P':(done?'+100P':'100P'))+'</div></div>';
  }).join('');
  document.getElementById('evDays').innerHTML = days;
})();
