$(function () {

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
     * FAQ 펼치기 / 접기
     */
    $(document).on('click', '.js-faq-toggle', function (event) {

        if ($(event.target).closest('button').length > 0) {
            return;
        }

        const item = $(this).closest('.faq-item');

        $('.faq-item')
            .not(item)
            .removeClass('open');

        item.toggleClass('open');
    });


    /*
     * 신규 FAQ 폼 열기
     */
    $('#btnAddFaq').click(function () {

        $('#faqAddForm').slideDown(180);

        $('#newQuestion').focus();
    });


    /*
     * 신규 FAQ 폼 닫기
     */
    $('#btnCancelAddFaq').click(function () {

        resetAddForm();

        $('#faqAddForm').slideUp(180);
    });


    /*
     * FAQ 등록
     */
    $('#btnConfirmAddFaq').click(function () {

        const question = $('#newQuestion').val().trim();
        const answer = $('#newAnswer').val().trim();

        if (question === '') {
            alert('질문을 입력하세요.');
            $('#newQuestion').focus();
            return;
        }

        if (answer === '') {
            alert('답변을 입력하세요.');
            $('#newAnswer').focus();
            return;
        }

        if (!confirm('FAQ를 등록하시겠습니까?')) {
            return;
        }

        const button = $(this);

        if (button.prop('disabled')) {
            return;
        }

        button.prop('disabled', true).text('등록 중...');

        $.ajax({
            url: '/admin/customer/faq/write',
            type: 'post',

            data: {
                question: question,
                answer: answer
            },

            dataType: 'json',

            beforeSend: function (xhr) {
                setCsrfHeader(xhr);
            },

            success: function (param) {

                if (param.result === 'success') {

                    alert('FAQ가 등록되었습니다.');
                    location.reload();

                } else if (param.result === 'questionEmpty') {

                    alert('질문을 입력하세요.');

                } else if (param.result === 'answerEmpty') {

                    alert('답변을 입력하세요.');

                } else {

                    alert('FAQ 등록 중 오류가 발생했습니다.');
                }
            },

            error: function (xhr) {

                console.log(xhr.responseText);

                alert('FAQ 등록 요청에 실패했습니다.');
            },

            complete: function () {

                button
                    .prop('disabled', false)
                    .text('등록');
            }
        });
    });


    /*
     * 수정 버튼 클릭
     */
    $(document).on('click', '.js-faq-edit', function (event) {

        event.stopPropagation();

        const item =
            $(this).closest('.faq-item');

        /*
         * 다른 수정폼 닫기
         */
        $('.faq-item')
            .not(item)
            .each(function () {
                closeEditMode($(this), true);
            });

        item.removeClass('open');

        item.find('.faq-view-mode').hide();
        item.find('.faq-edit-mode').show();

        item.data(
            'original-question',
            item.find('.edit-question').val()
        );

        item.data(
            'original-answer',
            item.find('.edit-answer').val()
        );

        item.find('.edit-question').focus();
    });


    /*
     * 수정 취소
     */
    $(document).on(
        'click',
        '.js-faq-edit-cancel',
        function () {

            const item =
                $(this).closest('.faq-item');

            closeEditMode(item, true);
        }
    );


    /*
     * 수정 확인
     */
    $(document).on(
        'click',
        '.js-faq-edit-confirm',
        function () {

            const button = $(this);

            const item =
                button.closest('.faq-item');

            const faqId =
                item.data('faq-id');

            const question =
                item.find('.edit-question').val().trim();

            const answer =
                item.find('.edit-answer').val().trim();

            if (!faqId) {
                alert('FAQ 번호를 확인할 수 없습니다.');
                return;
            }

            if (question === '') {
                alert('질문을 입력하세요.');
                item.find('.edit-question').focus();
                return;
            }

            if (answer === '') {
                alert('답변을 입력하세요.');
                item.find('.edit-answer').focus();
                return;
            }

            if (!confirm('FAQ를 수정하시겠습니까?')) {
                return;
            }

            if (button.prop('disabled')) {
                return;
            }

            button.prop('disabled', true).text('수정 중...');

            $.ajax({
                url: '/admin/customer/faq/update',
                type: 'post',

                data: {
                    faqId: faqId,
                    question: question,
                    answer: answer
                },

                dataType: 'json',

                beforeSend: function (xhr) {
                    setCsrfHeader(xhr);
                },

                success: function (param) {

                    if (param.result === 'success') {

                        alert('FAQ가 수정되었습니다.');

                        item
                            .find('.faq-question-text')
                            .text(question);

                        item
                            .find('.faq-answer-text')
                            .text(answer);

                        item
                            .find('.js-faq-delete')
                            .data('question', question)
                            .attr('data-question', question);

                        closeEditMode(item, false);

                    } else if (param.result === 'notFound') {

                        alert(
                            '수정할 FAQ를 찾을 수 없습니다.'
                        );

                        location.reload();

                    } else if (
                        param.result === 'questionEmpty'
                    ) {

                        alert('질문을 입력하세요.');

                    } else if (
                        param.result === 'answerEmpty'
                    ) {

                        alert('답변을 입력하세요.');

                    } else {

                        alert('FAQ 수정 중 오류가 발생했습니다.');
                    }
                },

                error: function (xhr) {

                    console.log(xhr.responseText);

                    alert('FAQ 수정 요청에 실패했습니다.');
                },

                complete: function () {

                    button
                        .prop('disabled', false)
                        .text('확인');
                }
            });
        }
    );


    /*
     * FAQ 삭제
     */
    $(document).on('click', '.js-faq-delete', function (event) {

        event.stopPropagation();

        const button = $(this);

        const faqId =
            button.data('faq-id');

        const question =
            button.data('question');

        if (!faqId) {
            alert('FAQ 번호를 확인할 수 없습니다.');
            return;
        }

        if (!confirm(
            '"' + question + '" FAQ를 삭제하시겠습니까?'
        )) {
            return;
        }

        if (button.prop('disabled')) {  
            return;
        }

        button.prop('disabled', true);

        $.ajax({
            url: '/admin/customer/faq/delete',
            type: 'post',

            data: {
                faqId: faqId
            },

            dataType: 'json',

            beforeSend: function (xhr) {
                setCsrfHeader(xhr);
            },

            success: function (param) {

                if (param.result === 'success') {

                    alert('FAQ가 삭제되었습니다.');

                    button
                        .closest('.faq-item')
                        .slideUp(180, function () {

                            $(this).remove();

                            if ($('.faq-item').length === 0) {
                                location.reload();
                            }
                        });

                } else if (param.result === 'notFound') {

                    alert(
                        '이미 삭제되었거나 존재하지 않는 FAQ입니다.'
                    );

                    location.reload();

                } else {

                    alert('FAQ 삭제 중 오류가 발생했습니다.');
                }
            },

            error: function (xhr) {

                console.log(xhr.responseText);

                alert('FAQ 삭제 요청에 실패했습니다.');
            },

            complete: function () {
                button.prop('disabled', false);
            }
        });
    });


    /*
     * 수정 모드 종료
     */
    function closeEditMode(item, restoreOriginal) {

        if (restoreOriginal) {

            item
                .find('.edit-question')
                .val(item.data('original-question'));

            item
                .find('.edit-answer')
                .val(item.data('original-answer'));
        }

        item.find('.faq-edit-mode').hide();
        item.find('.faq-view-mode').show();
    }


    /*
     * 등록 폼 초기화
     */
    function resetAddForm() {

        $('#newQuestion').val('');
        $('#newAnswer').val('');
    }


    /*
     * 검색창 Enter
     */
    $('.faq-search-form input[name="keyword"]')
        .keydown(function (event) {

            if (event.key === 'Enter') {

                event.preventDefault();

                $(this).closest('form').submit();
            }
        });

});