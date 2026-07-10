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

	    

		
		
		// 수정 버튼 클릭
		   $(document).on('click', '.js-edit-category', function(event){
		       event.stopPropagation();

		       var row = $(this).closest('tr');

		       // 기존 값 저장
		       row.data('original-name', row.find('.category-name-input').val());
		       row.data('original-sort-order', row.find('.sort-order-input').val());

		       // 일반 텍스트 숨김
		       row.find('.category-name-text').hide();
		       row.find('.sort-order-text').hide();

		       // 수정 input 표시
		       row.find('.category-name-input').show().focus();
		       row.find('.sort-order-input').show();

		       // 버튼 상태 변경
		       row.find('.js-edit-category').hide();
		       row.find('.js-delete').hide();

		       row.find('.js-confirm-edit').show();
		       row.find('.js-cancel-edit').show();

		       row.addClass('editing');
		   });


		   // 수정 취소
		   $(document).on('click', '.js-cancel-edit', function(event){
		       event.stopPropagation();

		       var row = $(this).closest('tr');

		       // 원래 값 복구
		       row.find('.category-name-input')
		          .val(row.data('original-name'));

		       row.find('.sort-order-input')
		          .val(row.data('original-sort-order'));

		       closeEditMode(row);
		   });


		   // 수정 확인
		   $(document).on('click', '.js-confirm-edit', function(event){
		       event.stopPropagation();

		       var row = $(this).closest('tr');

		       var cateNum = row.data('cate-num');
		       var parentNum = row.find('.js-edit-category')
		                          .attr('data-parent-num');

		       var name = row.find('.category-name-input')
		                     .val()
		                     .trim();

		       var sortOrder = row.find('.sort-order-input')
		                          .val();

		       if(name == ''){
		           alert('카테고리명을 입력하세요.');
		           row.find('.category-name-input').focus();
		           return;
		       }

		       if(sortOrder == '' || Number(sortOrder) < 1){
		           alert('노출순서는 1 이상으로 입력하세요.');
		           row.find('.sort-order-input').focus();
		           return;
		       }

		       if(!confirm('수정하시겠습니까?')){
		           return;
		       }

		       $.ajax({
		           url:'/admin/category/update',
		           type:'post',
		           data:{
		               cateNum:cateNum,
		               parentNum:parentNum,
		               name:name,
		               sortOrder:sortOrder
		           },
		           dataType:'json',

		           beforeSend:function(xhr){
		               xhr.setRequestHeader(
		                   $('meta[name="_csrf_header"]').attr('content'),
		                   $('meta[name="_csrf"]').attr('content')
		               );
		           },

		           success:function(param){
		               if(param.result == 'success'){

		                   alert('카테고리가 수정되었습니다.');

		                   // 수정한 값 화면에 반영
		                   row.find('.category-name-text').text(name);
		                   row.find('.sort-order-text').text(sortOrder);

		                   closeEditMode(row);

		                   /*
		                    * 노출순서 변경 시 다른 행들의 순서도 바뀔 수 있으므로
		                    * 가장 안전한 방법은 새로고침
		                    */
		                   location.reload();

		               }else if(param.result == 'duplicated'){
		                   alert('이미 존재하는 카테고리명입니다.');

		               }else{
		                   alert('카테고리 수정 중 오류가 발생했습니다.');
		               }
		           },

		           error:function(xhr){
		               console.log(xhr.responseText);
		               alert('카테고리 수정 요청에 실패했습니다.');
		           }
		       });
		   });


		   // 수정 모드 종료 공통 함수
		   function closeEditMode(row){

		       row.find('.category-name-input').hide();
		       row.find('.sort-order-input').hide();

		       row.find('.category-name-text').show();
		       row.find('.sort-order-text').show();

		       row.find('.js-confirm-edit').hide();
		       row.find('.js-cancel-edit').hide();

		       row.find('.js-edit-category').show();
		       row.find('.js-delete').show();

		       row.removeClass('editing');
		   }
		
		
		   // 카테고리 삭제
		   $(document).on('click', '.js-delete-category', function(event){
		       event.stopPropagation();

		       var cateNum = $(this).data('cate-num');
		       var categoryName = $(this).data('name');

		       if(!confirm('"' + categoryName + '" 카테고리를 삭제하시겠습니까?')){
		           return;
		       }

		       $.ajax({
		           url:'/admin/category/delete',
		           type:'post',
		           data:{
		               cateNum:cateNum
		           },
		           dataType:'json',

		           beforeSend:function(xhr){
		               xhr.setRequestHeader(
		                   $('meta[name="_csrf_header"]').attr('content'),
		                   $('meta[name="_csrf"]').attr('content')
		               );
		           },

		           success:function(param){
		               if(param.result == 'success'){
		                   alert('카테고리가 삭제되었습니다.');
		                   location.reload();

		               }else if(param.result == 'hasChild'){
		                   alert('하위 소분류가 존재하는 대분류는 삭제할 수 없습니다.');

		               }else if(param.result == 'hasItem'){
		                   alert('해당 카테고리를 사용하는 상품이 있어 삭제할 수 없습니다.');

		               }else{
		                   alert('카테고리 삭제 중 오류가 발생했습니다.');
		               }
		           },

		           error:function(xhr){
		               console.log(xhr.responseText);
		               alert('카테고리 삭제 요청에 실패했습니다.');
		           }
		       });
		   });
		   
		
	});
	
	
