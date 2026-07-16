$(function () {

    /*
     * CSRF 헤더 설정
     */
    function setCsrfHeader(xhr) {

        const csrfHeader =
            $('meta[name="_csrf_header"]').attr('content');

        const csrfToken =
            $('meta[name="_csrf"]').attr('content');

        if (csrfHeader && csrfToken) {
            xhr.setRequestHeader(csrfHeader, csrfToken);
        }
    }


    /*
     * 공지사항 삭제
     */
    $('#noticeDeleteButton').click(function () {

        const button = $(this);

        const noticeNum =
            button.data('notice-num');

        const title =
            button.data('title');

        if (!noticeNum) {
            alert('공지사항 번호를 확인할 수 없습니다.');
            return;
        }

        if (!confirm(
            '"' + title + '" 공지사항을 삭제하시겠습니까?'
        )) {
            return;
        }

        if (button.prop('disabled')) {
            return;
        }

        button
            .prop('disabled', true)
            .html(
                '<i class="fa-solid fa-spinner fa-spin"></i>' +
                ' 삭제 중'
            );

        $.ajax({
            url: '/admin/customer/notice/delete',
            type: 'post',

            data: {
                noticeNum: noticeNum
            },

            dataType: 'json',

            beforeSend: function (xhr) {
                setCsrfHeader(xhr);
            },

            success: function (param) {

                if (param.result === 'success') {

                    alert('공지사항이 삭제되었습니다.');

                    location.href =
                        '/admin/customer/notice';

                } else if (param.result === 'notFound') {

                    alert(
                        '이미 삭제되었거나 존재하지 않는 공지사항입니다.'
                    );

                    location.href =
                        '/admin/customer/notice';

                } else {

                    alert('공지사항 삭제 중 오류가 발생했습니다.');
                }
            },

            error: function (xhr) {

                console.log(xhr.responseText);

                alert('공지사항 삭제 요청에 실패했습니다.');
            },

            complete: function () {

                button
                    .prop('disabled', false)
                    .html(
                        '<i class="fa-solid fa-trash"></i>' +
                        ' 삭제'
                    );
            }
        });

    });

});