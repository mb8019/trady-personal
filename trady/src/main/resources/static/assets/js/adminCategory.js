$(function(){
	

	
	$('#parentCategoryForm , #childCategoryForm').submit(function(event){
		event.preventDefault();
		console.log('카테고리 등록 submit 실행');
		$.ajax({
			
			url:'/admin/category/write',
			type:'post',
			data:$(this).serialize(),
			dataType:'json',
			beforeSend:function(xhr){
				xhr.setRequestHeader(
					$('meta[name="_csrf_header"]').attr('content'),
					$('meta[name="_csrf"]').attr('content')
					
				);
			},
			success:function(param){
				if(param.result == 'success'){
					alert('카테고리가 등록되었습니다');
					location.reload();
				}else if(param.result == 'duplicated'){
					alert('이미 존재하는 카테고리입니다');
				}else if(param.result == 'sortDuplicated'){
					alert('같은 카테고리 안에서 노출순서가 이미 사용 중입니다');
				}else{
					alert('카테고리 등록 오류');
				}
				
				
				
			},
			error:function(){
				alert('네트워크 오류');
			}
		})
		
		
	})
	
	$(function(){

	    // 대분류 행 클릭 시 소분류 토글
	    $(document).on('click', '.parent-row', function(event){

	        // 수정/삭제 버튼 클릭했을 때는 펼침 방지
	        if($(event.target).closest('button').length > 0){
	            return;
	        }

	        var cateNum = $(this).data('cate-num');
			console.log('클릭한 대분류 번호:', cateNum);
	        var childArea = $('.child-area[data-parent-num="' + cateNum + '"]');
			console.log('찾은 소분류 영역:', childArea.length);

	        $(this).toggleClass('open');
	        childArea.toggle();
	    });

	    // 대분류/소분류 등록 AJAX
	    $('#parentCategoryForm, #childCategoryForm').submit(function(event){
	        event.preventDefault();

	        $.ajax({
	            url:'/admin/category/write',
	            type:'post',
	            data:$(this).serialize(),
	            dataType:'json',
	            beforeSend:function(xhr){
	                xhr.setRequestHeader(
	                    $('meta[name="_csrf_header"]').attr('content'),
	                    $('meta[name="_csrf"]').attr('content')
	                );
	            },
	            success:function(param){
	                if(param.result == 'success'){
	                    alert('카테고리가 등록되었습니다.');
	                    location.reload();
	                }else if(param.result == 'duplicated'){
	                    alert('이미 존재하는 카테고리입니다.');
	                }else{
	                    alert('카테고리 등록 오류');
	                }
	            },
	            error:function(){
	                alert('네트워크 오류');
	            }
	        });
	    });

	});
	
	
})