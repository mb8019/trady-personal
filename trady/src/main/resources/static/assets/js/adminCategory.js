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

	    

		function getEditTarget(button){

		    // 소분류 버튼이면 해당 child-item 하나만 반환
		    var childItem = $(button).closest('.child-item');

		    if(childItem.length > 0){
		        return childItem;
		    }

		    // 대분류 버튼이면 해당 parent-row 하나만 반환
		    return $(button).closest('.parent-row');
		}
		
		// 수정 버튼 클릭
		$(document).on('click', '.js-edit-category', function(event){
		    event.stopPropagation();

		    var target = getEditTarget(this);

		    // 현재 값을 취소 시 복구할 수 있도록 저장
		    target.data(
		        'original-name',
		        target.find('.category-name-input').val()
		    );

		    target.data(
		        'original-sort-order',
		        target.find('.sort-order-input').val()
		    );

		    // 현재 항목의 텍스트만 숨김
		    target.find('.category-name-text').hide();
		    target.find('.sort-order-text').hide();

		    // 현재 항목의 입력창만 표시
		    target.find('.category-name-input').show().focus();
		    target.find('.sort-order-input').show();

		    // 현재 항목의 버튼만 변경
		    target.find('.js-edit-category').hide();
		    target.find('.js-delete-category').hide();

		    target.find('.js-confirm-edit').show();
		    target.find('.js-cancel-edit').show();

		    target.addClass('editing');
		});


		// 수정 취소
		$(document).on('click', '.js-cancel-edit', function(event){
		    event.stopPropagation();

		    var target = getEditTarget(this);

		    // 수정 전 값으로 복구
		    target.find('.category-name-input')
		          .val(target.data('original-name'));

		    target.find('.sort-order-input')
		          .val(target.data('original-sort-order'));

		    closeEditMode(target);
		});

		// 수정 확인
		$(document).on('click', '.js-confirm-edit', function(event){
		    event.stopPropagation();

		    var target = getEditTarget(this);

		    var cateNum = target.data('cate-num');
		    var parentNum = target.attr('data-parent-num');

		    var name = target.find('.category-name-input')
		                     .val()
		                     .trim();

		    var sortOrder = target.find('.sort-order-input')
		                          .val();

		    if(name == ''){
		        alert('카테고리명을 입력하세요.');
		        target.find('.category-name-input').focus();
		        return;
		    }

		    if(sortOrder == '' || Number(sortOrder) < 1){
		        alert('노출순서는 1 이상으로 입력하세요.');
		        target.find('.sort-order-input').focus();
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
		   function closeEditMode(target){

		       target.find('.category-name-input').hide();
		       target.find('.sort-order-input').hide();

		       target.find('.category-name-text').show();
		       target.find('.sort-order-text').show();

		       target.find('.js-confirm-edit').hide();
		       target.find('.js-cancel-edit').hide();

		       target.find('.js-edit-category').show();
		       target.find('.js-delete-category').show();

		       target.removeClass('editing');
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
	
	
