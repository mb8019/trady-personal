/* ===== 자유게시판 글쓰기 ===== */

document.addEventListener('DOMContentLoaded', function() {

	const boardWriteForm =
		document.getElementById('boardWriteForm');

	if (!boardWriteForm) {
		return;
	}


	boardWriteForm.addEventListener('submit', function(event) {

		/* 기본 form 전송 막기 */
		event.preventDefault();


		/* 입력값 가져오기 */
		const type =
			document.getElementById('boardType').value;

		const title =
			document.getElementById('boardTitle').value.trim();

		const content =
			document.getElementById('boardContent').value.trim();


		/* CSRF 정보 */
		const csrfToken =
			document
				.querySelector('meta[name="_csrf"]')
				.getAttribute('content');

		const csrfHeader =
			document
				.querySelector('meta[name="_csrf_header"]')
				.getAttribute('content');


		/* 제목 확인 */
		if (title === '') {

			alert('제목을 입력해주세요.');

			document
				.getElementById('boardTitle')
				.focus();

			return;
		}


		/* 내용 확인 */
		if (content === '') {

			alert('내용을 입력해주세요.');

			document
				.getElementById('boardContent')
				.focus();

			return;
		}


		/* 서버로 전달할 게시글 데이터 */
		const boardData = {

			type: type,

			title: title,

			content: content

		};


		/* 요청 헤더 */
		const requestHeaders = {

			'Content-Type': 'application/json'

		};


		requestHeaders[csrfHeader] =
			csrfToken;


		/* 게시글 등록 요청 */
		fetch('/api/boards', {

			method: 'POST',

			headers: requestHeaders,

			body: JSON.stringify(boardData)

		})

			.then(function(response) {

				if (!response.ok) {

					throw new Error(
						'게시글 등록 요청 실패: '
						+ response.status
					);

				}

				return response.text();

			})

			.then(function(result) {

				/* 로그인하지 않은 경우 */
				if (result === 'loginRequired') {

					alert(
						'로그인이 필요한 기능입니다.'
					);

					window.location.href =
						'/login';

					return;

				}


				/* 등록 성공 */
				if (result === 'ok') {

					alert(
						'게시글이 등록되었습니다.'
					);

					window.location.href =
						'/board-free-list.html';

					return;

				}


				alert(
					'게시글 등록에 실패했습니다.'
				);

			})

			.catch(function(error) {

				console.error(error);

				alert(
					'게시글 등록 중 오류가 발생했습니다.'
				);

			});

	});

});