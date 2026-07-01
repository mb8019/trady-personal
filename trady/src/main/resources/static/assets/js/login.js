
document.addEventListener('DOMContentLoaded', function(){
  const form = document.querySelector('#loginForm');
  if(!form) return;
  form.addEventListener('submit', function(e){
    const userId = document.querySelector('#userId');
    const password = document.querySelector('#password');
    if(!userId.value.trim()){ alert('아이디를 입력하세요.'); userId.focus(); e.preventDefault(); return; }
    if(!password.value.trim()){ alert('비밀번호를 입력하세요.'); password.focus(); e.preventDefault(); }
  });
}); 
