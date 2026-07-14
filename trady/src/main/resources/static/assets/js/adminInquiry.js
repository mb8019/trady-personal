$(function () {

    /*
    ========================================
    CSRF 공통 함수
    ========================================
    */
    function setCsrfHeader(xhr) {
        const header = $('meta[name="_csrf_header"]').attr('content');
        const token = $('meta[name="_csrf"]').attr('content');

        if (header && token) {
            xhr.setRequestHeader(header, token);
        }
    }


    /*
    ========================================
    문의 모달 열기
    ========================================
    */
    $(document).on('click', '.js-inquiry-open', function () {

        const inquiryNum = $(this).data('inquiry-num');

        if (!inquiryNum) {
            alert('문의 번호를 확인할 수 없습니다.');
            return;
        }

        // 이전 내용 초기화
        resetInquiryModal();

        $.ajax({
            url: '/admin/customer/inquiry/detail',
            type: 'get',
            data: {
                inquiryNum: inquiryNum
            },
            dataType: 'json',

            success: function (param) {

                if (param.result !== 'success') {
                    alert('문의 정보를 불러오지 못했습니다.');
                    return;
                }

                const inquiry = param.inquiry;

                $('#modalInquiryNum').val(inquiry.inquiryNum);
                $('#modalInquiryTitle').text(inquiry.title);
                $('#modalInquiryWriter').text(inquiry.nickname);
                $('#modalInquiryCategory').text(inquiry.categoryName);
                $('#modalInquiryDate').text(inquiry.regDate);
                $('#modalInquiryContent').text(inquiry.content);

                // 기존 답변이 있다면 표시
                $('#adminAnswer').val(inquiry.answer || '');

                changeModalStatus(inquiry.status);

                // 상태에 따라 버튼 문구 변경
                if (inquiry.status === 'COMPLETED') {
                    $('#answerSaveButton').text('답변 수정');
                } else {
                    $('#answerSaveButton').text('답변 등록');
                }

                $('#inquiryModal').removeClass('hidden');
                $('body').addClass('modal-open');
            },

            error: function (xhr) {
                console.log(xhr.responseText);
                alert('문의 상세 조회 중 오류가 발생했습니다.');
            }
        });

    });


    /*
    ========================================
    답변 등록 또는 수정
    ========================================
    */
    $('#answerSaveButton').click(function () {

        const inquiryNum = $('#modalInquiryNum').val();
        const answer = $('#adminAnswer').val().trim();

        if (!inquiryNum) {
            alert('문의 번호가 없습니다.');
            return;
        }

        if (answer === '') {
            alert('답변 내용을 입력하세요.');
            $('#adminAnswer').focus();
            return;
        }

        if (!confirm('답변을 저장하시겠습니까?')) {
            return;
        }

        const button = $(this);

        // 중복 클릭 방지
        if (button.prop('disabled')) {
            return;
        }

        button.prop('disabled', true);

        $.ajax({
            url: '/admin/customer/inquiry/answer',
            type: 'post',
            data: {
                inquiryNum: inquiryNum,
                answer: answer
            },
            dataType: 'json',

            beforeSend: function (xhr) {
                setCsrfHeader(xhr);
            },

            success: function (param) {

                if (param.result === 'success') {
                    alert('답변이 저장되었습니다.');
                    closeInquiryModal();
                    location.reload();

                } else if (param.result === 'notFound') {
                    alert('해당 문의를 찾을 수 없습니다.');

                } else {
                    alert('답변 저장 중 오류가 발생했습니다.');
                }
            },

            error: function (xhr) {
                console.log(xhr.responseText);
                alert('답변 저장 요청에 실패했습니다.');
            },

            complete: function () {
                button.prop('disabled', false);
            }
        });

    });


    /*
    ========================================
    모달 닫기 버튼
    ========================================
    */
    $('#inquiryModalClose, #inquiryCancelButton').click(function () {
        closeInquiryModal();
    });


    /*
    ========================================
    모달 바깥 배경 클릭 시 닫기
    ========================================
    */
    $('#inquiryModal').click(function (event) {

        if (event.target === this) {
            closeInquiryModal();
        }

    });


    /*
    ========================================
    ESC 키로 닫기
    ========================================
    */
    $(document).keydown(function (event) {

        if (event.key === 'Escape' &&
            !$('#inquiryModal').hasClass('hidden')) {

            closeInquiryModal();
        }

    });


    /*
    ========================================
    상태 필터 변경 시 자동 검색
    ========================================
    */
    $('select[name="status"]').change(function () {
        $(this).closest('form').submit();
    });


    /*
    ========================================
    검색창 Enter
    ========================================
    */
    $('.search-form input').keydown(function (event) {

        if (event.key === 'Enter') {
            event.preventDefault();
            $(this).closest('form').submit();
        }

    });


    /*
    ========================================
    모달 닫기 공통 함수
    ========================================
    */
    function closeInquiryModal() {
        $('#inquiryModal').addClass('hidden');
        $('body').removeClass('modal-open');
        resetInquiryModal();
    }


    /*
    ========================================
    모달 초기화
    ========================================
    */
    function resetInquiryModal() {

        $('#modalInquiryNum').val('');
        $('#modalInquiryTitle').text('문의 제목');
        $('#modalInquiryWriter').text('-');
        $('#modalInquiryCategory').text('-');
        $('#modalInquiryDate').text('-');
        $('#modalInquiryContent').text('');
        $('#adminAnswer').val('');
        $('#answerSaveButton').text('답변 등록');

        const status = $('#modalInquiryStatus');

        status
            .removeClass('waiting completed')
            .addClass('waiting')
            .text('미답변');
    }


    /*
    ========================================
    모달 상태 변경
    ========================================
    */
    function changeModalStatus(statusValue) {

        const status = $('#modalInquiryStatus');

        status.removeClass('waiting completed');

        if (statusValue === 'COMPLETED') {
            status
                .addClass('completed')
                .text('답변 완료');
        } else {
            status
                .addClass('waiting')
                .text('미답변');
        }

    }

});