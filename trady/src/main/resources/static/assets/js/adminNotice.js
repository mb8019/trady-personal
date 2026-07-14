$(function () {

    /*
    ================================
    전체 체크
	
	<button type="button"
	        id="deleteSelectedNotice"
	        class="btn-delete">
	    선택삭제
	</button> 공지 목록 위에 버튼 추가
    ================================
    */

    $('#noticeCheckAll').change(function () {
        $('.notice-check').prop('checked', $(this).prop('checked'));
    });

    $(document).on('change', '.notice-check', function () {

        $('#noticeCheckAll').prop(
            'checked',
            $('.notice-check').length === $('.notice-check:checked').length
        );

    });




    /*
    ================================
    공지 삭제
    ================================
    */

    $(document).on('click', '.js-notice-delete', function () {

        const noticeNum = $(this).data('notice-num');
        const title = $(this).data('title');

        if (!confirm('"' + title + '" 공지를 삭제하시겠습니까?')) {
            return;
        }

        $.ajax({

            url: '/admin/customer/notice/delete',
            type: 'post',

            data: {
                noticeNum: noticeNum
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

                    alert('공지사항이 삭제되었습니다.');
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
    ================================
    선택 삭제
    ================================
    */

    $('#deleteSelectedNotice').click(function () {

        let checked = $('.notice-check:checked');

        if (checked.length == 0) {

            alert('삭제할 공지를 선택하세요.');
            return;

        }

        if (!confirm('선택한 공지를 삭제하시겠습니까?')) {
            return;
        }

        let noticeArray = [];

        checked.each(function () {

            noticeArray.push($(this).val());

        });

        $.ajax({

            url: '/admin/customer/notice/deleteSelected',

            type: 'post',

            traditional: true,

            data: {

                noticeArray: noticeArray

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

                    alert('삭제되었습니다.');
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
    ================================
    중요 공지 변경
    ================================
    */

    $(document).on('change', '.js-important', function () {

        const noticeNum = $(this).data('notice-num');

        const important = $(this).is(':checked');

        $.ajax({

            url: '/admin/customer/notice/changeImportant',

            type: 'post',

            data: {

                noticeNum: noticeNum,

                important: important

            },

            dataType: 'json',

            beforeSend: function (xhr) {

                xhr.setRequestHeader(
                    $('meta[name="_csrf_header"]').attr('content'),
                    $('meta[name="_csrf"]').attr('content')
                );

            },

            success: function (param) {

                if (param.result != 'success') {

                    alert('변경 실패');

                }

            },

            error: function () {

                alert('네트워크 오류');

            }

        });

    });







    /*
    ================================
    검색창 엔터
    ================================
    */

    $('.search-form input').keydown(function (event) {

        if (event.key == 'Enter') {

            $(this).closest('form').submit();

        }

    });

});