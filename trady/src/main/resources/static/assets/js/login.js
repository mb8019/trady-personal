// 로그인 화면: 빈 칸이면 입력칸 아래에 안내 문구를 보여 주고 전송하지 않음
document.addEventListener('DOMContentLoaded', function(){
  const form = document.querySelector('#loginForm');
  if(!form) return;
  const fields = [
    { input: document.querySelector('#userId'), msg: '아이디를 입력하세요.' },
    { input: document.querySelector('#password'), msg: '비밀번호를 입력하세요.' }
  ];
  const errorOf = (input) => form.querySelector('[data-error-for="' + input.id + '"]');

  form.addEventListener('submit', function(e){
    let first = null;
    fields.forEach(function(f){
      const empty = !f.input.value.trim();
      f.input.classList.toggle('is-error', empty);
      errorOf(f.input).textContent = empty ? f.msg : '';
      if(empty && !first) first = f.input;
    });
    if(first){ e.preventDefault(); first.focus(); }
  });

  // 다시 입력하면 해당 칸의 안내 문구를 지움
  fields.forEach(function(f){
    f.input.addEventListener('input', function(){
      f.input.classList.remove('is-error');
      errorOf(f.input).textContent = '';
    });
  });
});
