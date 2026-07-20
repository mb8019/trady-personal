/* ==========================================================
    customer.js
    고객센터 화면 인터랙션
========================================================== */

tradyInitHeader('');

$(function () {

    initInquiryWrite();
    initFaq();
    initNotice();
    initInquiryDetail();

});


/* ==========================================================
    문의 작성
========================================================== */

function initInquiryWrite() {

    const $submitBtn = $('#inqSubmit');

    if ($submitBtn.length === 0) {
        return;
    }

    $submitBtn.off('click').on('click', function () {

        const title = $('#inqTitle').val().trim();
        const content = $('#inqContent').val().trim();

        hideInquiryError();

        if (title === '') {

            showInquiryError('문의 제목을 입력해 주세요.');

            $('#inqTitle').focus();

            return;
        }

        if (content === '') {

            showInquiryError('문의 내용을 입력해 주세요.');

            $('#inqContent').focus();

            return;
        }

        const csrfToken =
            $('meta[name="_csrf"]').attr('content');

        const csrfHeader =
            $('meta[name="_csrf_header"]').attr('content');

        $submitBtn.prop('disabled', true);

        $.ajax({

            url: '/customer/inquiry/write',

            type: 'post',

            data: {

                title: title,

                content: content

            },

            dataType: 'json',

            beforeSend: function (xhr) {

                if (csrfHeader && csrfToken) {

                    xhr.setRequestHeader(
                        csrfHeader,
                        csrfToken
                    );
                }

            },

            success: function (param) {

                if (param.result === 'success') {

                    alert('문의가 등록되었습니다.');

                    location.href =
                        '/customer/inquiry/list';

                    return;
                }

                if (param.result === 'logout') {

                    alert('로그인이 필요합니다.');

                    location.href =
                        '/member/login';

                    return;
                }

                if (param.result === 'memberNotFound') {

                    alert('회원 정보를 찾을 수 없습니다.');

                    $submitBtn.prop('disabled', false);

                    return;
                }

                alert('문의 등록 중 오류가 발생했습니다.');

                $submitBtn.prop('disabled', false);

            },

            error: function (xhr) {

                if (xhr.status === 401) {

                    alert('로그인이 필요합니다.');

                    location.href =
                        '/member/login';

                } else if (xhr.status === 403) {

                    alert('권한이 없습니다.');

                } else {

                    alert('서버 오류가 발생했습니다.');

                }

                $submitBtn.prop('disabled', false);

            }

        });

    });


    $('#inqTitle,#inqContent').on('input', function () {

        hideInquiryError();

    });

}



/* ==========================================================
    오류메시지
========================================================== */

function showInquiryError(message) {

    $('#inqError')
        .text(message)
        .show();

}

function hideInquiryError() {

    $('#inqError')
        .text('')
        .hide();

}



/* ==========================================================
    FAQ
========================================================== */

function initFaq() {

    const $faqItems = $('.faq-item');

    if ($faqItems.length === 0) {
        return;
    }

    /*
     * 질문 클릭 시 답변 열기/닫기
     */
    $('.faq-question')
        .off('click')
        .on('click', function () {

            const $faqItem = $(this).closest('.faq-item');

            $faqItem.toggleClass('open');

            $faqItem
                .find('.faq-answer')
                .stop()
                .slideToggle(200);
        });

}


/* ==========================================================
    공지사항
========================================================== */

function initNotice() {

    const $notice =
        $('.notice-list');

    if ($notice.length === 0) {

        return;

    }

    // 추후 검색이나 페이징 이벤트 추가

}



/* ==========================================================
    문의 상세
========================================================== */

function initInquiryDetail() {

    const $detail =
        $('#inqDetail');

    if ($detail.length === 0) {

        return;

    }

    // 추후 수정/삭제 이벤트 추가

}
