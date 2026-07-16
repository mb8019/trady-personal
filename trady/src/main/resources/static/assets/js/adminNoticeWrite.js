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
     * 공지사항 등록
     */
    $('#noticeWriteForm').submit(function (event) {

        event.preventDefault();

        const title = $('#title').val().trim();
        const content = $('#content').val().trim();

        clearErrors();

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

        if (!confirm('공지사항을 등록하시겠습니까?')) {
            return;
        }

        const submitButton = $('.btn-save');

        if (submitButton.prop('disabled')) {
            return;
        }

        submitButton
            .prop('disabled', true)
            .text('등록 중...');

        $.ajax({
            url: '/admin/customer/notice/write',
            type: 'post',

            /*
             * form 안의 name 속성을 기준으로
             * title=...&content=...&important=1
             * 형태로 전송
             */
            data: $(this).serialize(),

            dataType: 'json',

            beforeSend: function (xhr) {
                setCsrfHeader(xhr);
            },

            success: function (param) {

                if (param.result === 'success') {

                    alert('공지사항이 등록되었습니다.');

                    location.href =
                        '/admin/customer/notice';

                } else if (param.result === 'notLoggedIn') {

                    alert('로그인 정보가 없습니다.');

                    location.href =
                        '/member/login';

                } else {

                    alert('공지사항 등록 중 오류가 발생했습니다.');
                }
            },

            error: function (xhr) {

                console.log(xhr.responseText);

                alert('공지사항 등록 요청에 실패했습니다.');
            },

            complete: function () {

                submitButton
                    .prop('disabled', false)
                    .text('등록하기');
            }
        });
    });


    /*
     * 입력할 때 오류 메시지 제거
     */
    $('#title, #content').on('input', function () {

        const group =
            $(this).closest('.form-group');

        group.removeClass('has-error');
        group.find('.field-error').remove();
    });


    /*
     * 오류 표시
     */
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


    /*
     * 모든 오류 제거
     */
    function clearErrors() {

        $('.form-group')
            .removeClass('has-error');

        $('.field-error').remove();
    }

});