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
     * 질문 클릭 시 답변 펼치기 / 접기
     */
    $(document).on(
        'click',
        '.js-faq-toggle',
        function (event) {

            /*
             * 수정·삭제 버튼 클릭 시
             * 아코디언 동작을 막음
             */
            if ($(event.target).closest('a, button').length > 0) {
                return;
            }

            const item =
                $(this).closest('.faq-item');

            /*
             * 다른 FAQ는 닫고
             * 현재 FAQ만 토글
             */
            $('.faq-item')
                .not(item)
                .removeClass('open');

            item.toggleClass('open');
        }
    );


    /*
     * FAQ 삭제
     */
    $(document).on(
        'click',
        '.js-faq-delete',
        function (event) {

            event.stopPropagation();

            const button =
                $(this);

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

            button
                .prop('disabled', true)
                .html(
                    '<i class="fa-solid fa-spinner fa-spin"></i>' +
                    ' 삭제 중'
                );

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

                        /*
                         * 삭제된 FAQ만 화면에서 제거
                         */
                        button
                            .closest('.faq-item')
                            .slideUp(200, function () {
                                $(this).remove();

                                /*
                                 * 모든 항목이 삭제되면 새로고침해서
                                 * 빈 목록 화면을 표시
                                 */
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

                    button
                        .prop('disabled', false)
                        .html(
                            '<i class="fa-solid fa-trash"></i>' +
                            ' 삭제'
                        );
                }
            });
        }
    );


    /*
     * 검색창에서 Enter
     */
    $('.faq-search-form input[name="keyword"]')
        .keydown(function (event) {

            if (event.key === 'Enter') {

                event.preventDefault();

                $(this)
                    .closest('form')
                    .submit();
            }
        });

});