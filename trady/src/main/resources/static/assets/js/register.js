$(function () {

    // 아이디 중복 여부
    let checkId = 0;

    // 닉네임 중복 여부
    let checkNickname = 0;
	
	// 이메일 중복 여부
	let checkEmail = 0;
	
    //========================== 
    // 아이디 중복확인
    //==========================
    $('#confirm_id').click(function () {

		const token = $('meta[name="csrf-token"]').attr('content');
		const header = $('meta[name="csrf-header"]').attr('content');
        if ($('#userId').val().trim() == '') {
            $('#message_id')
                .css('color', 'red')
                .text('아이디를 입력하세요.');

            $('#userId').focus();
            return;
        }

		//영문 숫자만 4~16자 제한
		const idPattern = /^[A-Za-z0-9]{4,16}$/;
		if(!idPattern.test($('#userId').val().trim())){
			checkId = 0;
			$('#message_id')
				.css('color','red')
				.text('아이디는 영문, 숫자만 사용해서 4~16자로 입력하세요');
			$('#userId').focus();
			return;
		}
		
		//서버와 통신
        $.ajax({
            url: '/member/confirmId',
            type: 'post',    
            data: {
                userId: $('#userId').val()
            },
			beforeSend: function(xhr) {
			          xhr.setRequestHeader(header, token);
			    },
            dataType: 'json',
            success: function (param) {
			
                if (param.result == 'idNotFound') {

                    checkId = 1;

                    $('#message_id')
                        .css('color', '#2E7D32')
                        .text('사용 가능한 아이디입니다.');

                } else if (param.result == 'idDuplicated') {

                    checkId = 0;

                    $('#message_id')
                        .css('color', 'red')
                        .text('이미 사용중인 아이디입니다.');

                    $('#userId').focus();

                } else {

                    checkId = 0;
                    alert('아이디 중복확인 오류');

                }

            },
            error: function () {

                checkId = 0;
                alert('네트워크 오류');

            }
        });

    });



    //==========================
    // 닉네임 중복확인
    //==========================
    $('#confirm_nickname').click(function () {

		const token = $('meta[name="csrf-token"]').attr('content');
		const header = $('meta[name="csrf-header"]').attr('content');
        if ($('#nickname').val().trim() == '') {

            $('#messageNick')
                .css('color', 'red')
                .text('닉네임을 입력하세요.');

            $('#nickname').focus();
            return;

        }

        $.ajax({

            url: '/member/confirmNickname',
            type: 'post',
            data: {
                nickname: $('#nickname').val()
            },
			beforeSend:function(xhr){

			    xhr.setRequestHeader(header, token);

			},
            dataType: 'json',

            success: function (param) {

                if (param.result == 'nicknameNotFound') {

                    checkNickname = 1;

                    $('#messageNick')
                        .css('color', '#2E7D32')
                        .text('사용 가능한 닉네임입니다.');

                } else if (param.result == 'nicknameDuplicated') {

                    checkNickname = 0;

                    $('#messageNick')
                        .css('color', 'red')
                        .text('이미 사용중인 닉네임입니다.');

                } else {

                    checkNickname = 0;
                    alert('닉네임 확인 오류');

                }

            },
            error: function () {

                checkNickname = 0;
                alert('네트워크 오류');

            }

        });

    });
	
	//지역 select 세팅
	const $sido = $('#sido');
	const $gugun = $('#gugun');
	const $region = $('#region');
	
	TradyRegions.sidos().forEach(function(sido){
		$sido.append(`<option value="${sido}">${sido}</option>`);
	});
	
	$sido.on('change', function(){
		const sido = $(this).val();
		
		$gugun.empty().append('<option value="">시/군/구 선택</option>');
		$region.val('');
		
		if(!sido) return;
		
		TradyRegions.gus(sido).forEach(function(gugun){
			$gugun.append(`<option value="${gugun}">${gugun}</option>`);
		});
		
	});
	
	$gugun.on('change',function(){
		
		const sido = $sido.val();
		const gugun = $(this).val();
		
		if(sido && gugun){
			$region.val(sido + ' ' +gugun);
			$('#messageRegion').text('');
		}else{
			$region.val('');
		}
	})

	//전체 동의
	$('#agreeAll').change(function(){
		$('.agree').prop('checked',$(this).prop('checked'));
		$('#messageAgree').text('');
		
	});
	
	//개별 체크 변경 시 전체 동의 상태 맞추기
	$('.agree').change(function(){
		const allChecked = $('.agree').length === $('.agree:checked').length;
		$('#agreeAll').prop('checked', allChecked);
		$('#messageAgree').text('');
	})
	//==========================
	  // 이메일 중복확인
	  //==========================
	
	  $('#confirm_email').click(function(){
		
		const token = $('meta[name="csrf-token"]').attr('content');
		const header = $('meta[name="csrf-header"]').attr('content');
	
		if($('#email').val().trim() == ''){
			$('#messageEmail').css('color','red').text('이메일을 입력하세요');
			$('#email').focus();
			return;
			
		}
		
		$.ajax({
			   
			url:'/member/confirmEmail',
			type:'post',
			data:{
				email:$('#email').val()
			},
			beforeSend:function(xhr){
				xhr.setRequestHeader(header,token);
			},
			dataType:'json',
			success:function(param){
				if(param.result == 'emailNotFound'){
					checkEmail = 1;
					$('#messageEmail').css('color','#2E7D32').text('사용 가능한 이메일입니다');
				}else if(param.result == 'emailDuplicated'){
					checkEmail = 0;
					
					$('#messageEmail').css('color','red').text('이미 사용중인 이메일입니다');
				}else{
					checkEmail = 0;
					alert('이메일 확인 오류');
				}
				
			},
			error:function(){
				checkEmail = 0;
				alert('이메일 확인 오류2');
			}
			
		})
		
		
	  })
	  
	//각 항목 입력시 메시지 초기화
		$('#userName').on('input',function(){
			$('#messageUserName').text('');
		})
		
		$('#password').on('input',function(){
					$('#messagePassword').text('');
				})
	
		$('#nickname').on('input',function(){
					$('#messageNick').text('');
							})
		$('#email').on('input',function(){
					$('#messageEmail').text('');
					});
		$('#phone').on('input',function(){
					$('#messagePhone').text('');
														});
	//휴대폰 번호 자동 하이픈
		$('#phone').on('input',function(){
				
			//숫자만 남기기
			let phone = $(this).val().replace(/[^0-9]/g, '');
			
			//최대 11자리
			if(phone.length > 11){
				phone = phone.substring(0,11);
			}
			//하이픈 자동 추가
			if(phone.length < 4){
				phone = phone;
			}else if(phone.length < 8){
				phone = phone.replace(/(\d{3})(\d+)/,'$1-$2');
			}else{
				phone = phone.replace(/(\d{3})(\d{4})(\d+)/,'$1-$2-$3');
			}
			
			$(this).val(phone);
			
		})
														
														
    //==========================
    // 회원가입
    //==========================
    $('#registerForm').submit(function (event) {

        event.preventDefault();

        if ($('#userId').val().trim() == '') {
            alert('아이디를 입력하세요.');
            $('#userId').focus();
            return;
        }

        if (checkId == 0) {
            alert('아이디 중복확인을 해주세요.');
            return;
        }

        if ($('#password').val() == '') {
            alert('비밀번호를 입력하세요.');
            $('#password').focus();
            return;
        }
		//비밀번호 8~20자 검사
			const password = $('#password').val();
			const passwordPattern = /^.{8,20}$/;
			
			if(!passwordPattern.test(password)){
				$('#messagePassword')
					.css('color','red')
					.text('비밀번호는 8~20자로 입력하세요');
					
					$('#password').focus();
					return;
			}else{
				$('#messagePassword').text('');
			}

        if ($('#password').val() != $('#password2').val()) {
			$('#messagePassword2')
				.css('color','red')
				.text('비밀번호가 일치하지 않습니다');
								
				$('#password2').focus();
				
            return;
        }else{
			$('#messagePassword2').text('')
			.css('color', '#2E7D32')
			.text('비밀번호가 일치합니다');
		}
		
        if ($('#userName').val().trim() == '') {
			$('#messageUserName')
							.css('color','red')
							.text('이름을 입력하세요');
											
			$('#userName').focus();
			return;
        }else{
			$('#messageUserName').text('');
		}

		
		
		if ($('#nickname').val().trim() == '') {
			$('#messageNick')
										.css('color','red')
										.text('닉네임을 입력하세요');
		    $('#nickname').focus();
		    return;
		}else{
			$('#messageNick').text('');
		}
	

        if (checkNickname == 0) {
            alert('닉네임 중복확인을 해주세요.');
            return;
        }

        if ($('#email').val().trim() == '') {
			$('#messageEmail')
										.css('color','red')
										.text('이메일을 입력하세요');
														
						$('#email').focus();
            return;
        }
		
		if (checkEmail == 0) {
		          alert('이메일 중복확인을 해주세요.');
		          return;
		      }

        if ($('#phone').val().trim() == '') {
			$('#messagePhone')
										.css('color','red')
										.text('휴대폰 번호를 입력하세요');
            $('#phone').focus();
            return;
        }
		
		if($('#region').val().trim()==''){
			$('#messageRegion').css('color','red').text('거래 지역을 선택하세요.');
			
			$('#sido').focus();
			return;
		}
		
		if($('.required-agree:checked').length !== $('.required-agree').length){
			$('#messageAgree').css('color','red').text('필수 약관에 모두 동의해주세요');
			$('.required-agree').not(':checked').first().focus();
			return;
		}

        $.ajax({

            url: '/member/registerUser',
            type: 'post',

            data: $('#registerForm').serialize(),

            dataType: 'json',

            success: function (param) {

                if (param.result == 'success') {

                    alert('회원가입이 완료되었습니다.');

                    location.href = '/';

                } else if (param.result == 'phoneDuplicated') {
                    // 휴대폰 번호는 별도 중복확인 버튼이 없어 가입 시점에 서버가 확인
                    $('#messagePhone').css('color', 'red').text('이미 가입된 휴대폰 번호입니다');
                    $('#phone').focus();

                } else if (param.result == 'idDuplicated') {
                    checkId = 0;
                    $('#message_id').css('color', 'red').text('이미 사용 중인 아이디입니다');
                    $('#userId').focus();

                } else if (param.result == 'nicknameDuplicated') {
                    checkNickname = 0;
                    $('#messageNick').css('color', 'red').text('이미 사용 중인 닉네임입니다');
                    $('#nickname').focus();

                } else if (param.result == 'emailDuplicated') {
                    checkEmail = 0;
                    $('#messageEmail').css('color', 'red').text('이미 사용중인 이메일입니다');
                    $('#email').focus();

                } else if (param.result == 'duplicated') {
                    alert('이미 가입된 정보가 있습니다. 아이디 · 닉네임 · 이메일 · 휴대폰 번호를 확인해 주세요.');

                } else {

                    alert('회원가입 실패');

                }

            },

            error: function () {

                alert('네트워크 오류');

            }

        });

    });



    //==========================
    // 아이디 수정 시 다시 체크
    //==========================
    $('#userId').keydown(function () {

        checkId = 0;

        $('#message_id').text('');

    });



    //==========================
    // 닉네임 수정 시 다시 체크
    //==========================
    $('#nickname').keydown(function () {

        checkNickname = 0;

        $('#messageNick').text('');

    });

});