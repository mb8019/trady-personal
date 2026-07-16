$(function() {

    /*
     * 관리자 답변 등록 및 수정
     */
    $('#reply_form').submit(function(event) {

        const replyContent = $('#reply_content').val().trim();

        if (replyContent === '') {
            alert('답변 내용을 입력해 주세요.');
            $('#reply_content').val('').focus();

            // form 전송 중단
            event.preventDefault();
            return;
        }

        const result = confirm('답변을 저장하시겠습니까?');

        if (!result) {
            event.preventDefault();
        }
    });


    /*
     * 문의 삭제
     */
    $('#delete_btn').click(function() {

        const inqNum = $(this).data('inq-num');

        const result = confirm(
            '문의 내용을 삭제하시겠습니까?\n삭제한 문의는 복구할 수 없습니다.'
        );

        if (!result) {
            return;
        }

        location.href =
            '/admin/inquiry/delete?inqNum=' + inqNum;
    });

});