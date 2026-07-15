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
     * 공지사항 수정
     */
    $('#noticeUpdateForm').submit(function (event) {

        event.preventDefault();

        const noticeNum =
            $('#noticeNum').val();

        const title =
            $('#title').val().trim();

        const content =
            $('#content').val().trim();

        clearErrors();

        if (!noticeNum) {
            alert('공지사항 번호를 확인할 수 없습니다.');
            return;
        }

        if (title === '') {
            showError(
                $('#title'),
                '제목을 입력하세요.'
            );
            return;
        }

        if (title.length > 200) {
            showError(
                $('#title'),
                '제목은 200자 이내로 입력하세요.'
            );
            return;
        }

        if (content === '') {
            showError(
                $('#content'),
                '내용을 입력하세요.'
            );
            return;
        }

        if (!confirm('공지사항을 수정하시겠습니까?')) {
            return;
        }

        const submitButton =
            $('.btn-save');

        if (submitButton.prop('disabled')) {
            return;
        }

        submitButton
            .prop('disabled', true)
            .text('수정 중...');

        $.ajax({
            url: '/admin/customer/notice/update',
            type: 'post',

            /*
             * noticeNum, title, content,
             * 체크 시 important=1 전송
             */
            data: $(this).serialize(),

            dataType: 'json',

            beforeSend: function (xhr) {
                setCsrfHeader(xhr);
            },

            success: function (param) {

                if (param.result === 'success') {

                    alert('공지사항이 수정되었습니다.');

                    location.href =
                        '/admin/customer/notice/detail' +
                        '?noticeNum=' +
                        noticeNum;

                } else if (param.result === 'notFound') {

                    alert(
                        '수정할 공지사항을 찾을 수 없습니다.'
                    );

                    location.href =
                        '/admin/customer/notice';

                } else {

                    alert('공지사항 수정 중 오류가 발생했습니다.');
                }
            },

            error: function (xhr) {

                console.log(xhr.responseText);

                alert('공지사항 수정 요청에 실패했습니다.');
            },

            complete: function () {

                submitButton
                    .prop('disabled', false)
                    .text('수정하기');
            }
        });
    });


    /*
     * 입력할 때 오류 제거
     */
    $('#title, #content').on('input', function () {

        const group =
            $(this).closest('.form-group');

        group.removeClass('has-error');
        group.find('.field-error').remove();
    });


    function showError(input, message) {

        const group =
            input.closest('.form-group');

        group.addClass('has-error');

        group.append(
            '<span class="field-error">' +
            message +
            '</span>'
        );

        input.focus();
    }


    function clearErrors() {

        $('.form-group')
            .removeClass('has-error');

        $('.field-error').remove();
    }

});