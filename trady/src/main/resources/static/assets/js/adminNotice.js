$(function () {

    $('.js-notice-delete').on('click', function () {

        const noticeNum = $(this).data('notice-num');
        const title = $(this).data('title');

        if (!confirm('[' + title + '] 공지사항을 삭제하시겠습니까?')) {
            return;
        }

        const csrfToken =
            $('meta[name="_csrf"]').attr('content');

        const csrfHeader =
            $('meta[name="_csrf_header"]').attr('content');

        $.ajax({

            url: '/admin/customer/notice/delete',

            type: 'post',

            data: {
                noticeNum: noticeNum
            },

            beforeSend: function (xhr) {
                xhr.setRequestHeader(csrfHeader, csrfToken);
            },

            success: function (result) {

                if (result.result === 'success') {

                    alert('공지사항이 삭제되었습니다.');

                    location.href =
                        '/admin/customer/notice';

                } else {

                    alert('삭제에 실패했습니다.');

                }

            },

            error: function () {

                alert('서버 오류가 발생했습니다.');

            }

        });

    });

});