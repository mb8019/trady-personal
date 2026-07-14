$(function () {

    /*
    ===============================
    FAQ 펼치기 / 접기
    ===============================
    */

    $(document).on('click', '.js-faq-toggle', function () {

        const item = $(this).closest('.faq-admin-item');

        // 다른 FAQ 닫기
        $('.faq-admin-item').not(item).removeClass('open');

        // 현재 FAQ 토글
        item.toggleClass('open');

    });





    /*
    ===============================
    FAQ 삭제
    ===============================
    */

    $(document).on('click', '.js-faq-delete', function (event) {

        event.stopPropagation();

        const faqNum = $(this).data('faq-num');
        const question = $(this).data('question');

        if (!confirm('"' + question + '" FAQ를 삭제하시겠습니까?')) {
            return;
        }

        $.ajax({

            url: '/admin/customer/faq/delete',

            type: 'post',

            data: {

                faqNum: faqNum

            },

            dataType: 'json',

            beforeSend: function (xhr) {

                xhr.setRequestHeader(
                    $('meta[name="_csrf_header"]').attr('content'),
                    $('meta[name="_csrf"]').attr('content')
                );

            },

            success: function (param) {

                if (param.result == 'success') {

                    alert('FAQ가 삭제되었습니다.');
                    location.reload();

                } else {

                    alert('삭제 실패');

                }

            },

            error: function () {

                alert('네트워크 오류');

            }

        });

    });






    /*
    ===============================
    수정 버튼
    ===============================
    */

	$(document).on('click', '.js-faq-edit', function(event){

	    event.stopPropagation();

	    const faqNum = $(this).data('faq-num');

	    location.href =
	        '/admin/customer/faq/update?faqNum=' + faqNum;
	});





    /*
    ===============================
    FAQ 등록
    ===============================
    */

    $('#btnFaqWrite').click(function () {

        location.href =
            '/admin/customer/faq/write';

    });






    /*
    ===============================
    검색창 Enter
    ===============================
    */

    $('.search-form input').keydown(function (event) {

        if (event.key == 'Enter') {

            $(this).closest('form').submit();

        }

    });






    /*
    ===============================
    카테고리 변경시 자동 검색
    ===============================
    */

    $('select[name=category]').change(function () {

        $(this).closest('form').submit();

    });

});