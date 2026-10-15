/* ===== Trady 커뮤니티 게시글 작성 ===== */
document.addEventListener('DOMContentLoaded', function() {
	'use strict';

	const initializeHeader = function() {
		if (typeof window.tradyInitHeader === 'function') {
			window.tradyInitHeader('community');
		}
	};

	if (typeof window.tradyOnCategoriesReady === 'function') {
		window.tradyOnCategoriesReady(initializeHeader);
	} else {
		initializeHeader();
	}

	const boardWriteForm =
		document.getElementById('boardWriteForm');

	if (!boardWriteForm) {
		return;
	}

	const boardType =
		document.getElementById('boardType');

	const boardCategory =
		document.getElementById('boardCategory');

	const boardTitle =
		document.getElementById('boardTitle');

	const boardContent =
		document.getElementById('boardContent');

	const boardPhoto =
		document.getElementById('boardPhoto');

	const boardFileName =
		document.getElementById('boardFileName');

	const imagePreview =
		document.getElementById('imagePreview');

	const imagePreviewEmpty =
		document.getElementById('imagePreviewEmpty');

	const submitButton =
		boardWriteForm.querySelector(
			'button[type="submit"]'
		);

	const csrfToken =
		document.querySelector(
			'meta[name="_csrf"]'
		)?.content || '';

	const csrfHeader =
		document.querySelector(
			'meta[name="_csrf_header"]'
		)?.content || '';

	let previewObjectUrl = null;

	/* ==================================================
	 * 카테고리별 목록 주소
	 * ================================================== */

	function getListUrl(category) {

		switch (category) {

			case 'INFO':
				return '/board-info-list.html';

			case 'REVIEW':
				return '/board-review-list.html';

			case 'QUESTION':
				return '/board-question-list.html';

			case 'SHARE':
				return '/board-category-list.html'
					+ '?category=SHARE';

			case 'FREE':
			default:
				return '/board-free-list.html';
		}
	}

	/* ==================================================
	 * 이미지 미리보기 주소 해제
	 * ================================================== */

	function revokePreviewObjectUrl() {

		if (!previewObjectUrl) {
			return;
		}

		URL.revokeObjectURL(
			previewObjectUrl
		);

		previewObjectUrl = null;
	}

	/* ==================================================
	 * 이미지 미리보기 초기화
	 * ================================================== */

	function resetImagePreview() {

		revokePreviewObjectUrl();

		if (imagePreview) {
			imagePreview.removeAttribute('src');
			imagePreview.hidden = true;
		}

		if (imagePreviewEmpty) {
			imagePreviewEmpty.hidden = false;
		}

		if (boardFileName) {
			boardFileName.textContent =
				'선택된 파일 없음';
		}
	}

	/* ==================================================
	 * 이미지 선택
	 * ================================================== */

	if (boardPhoto) {

		boardPhoto.addEventListener(
			'change',
			function() {

				const file =
					boardPhoto.files?.[0];

				if (!file) {
					resetImagePreview();
					return;
				}

				if (
					!file.type
						.toLowerCase()
						.startsWith('image/')
				) {

					alert(
						'이미지 파일만 선택할 수 있습니다.'
					);

					boardPhoto.value = '';

					resetImagePreview();

					return;
				}

				revokePreviewObjectUrl();

				previewObjectUrl =
					URL.createObjectURL(file);

				if (imagePreview) {

					imagePreview.src =
						previewObjectUrl;

					imagePreview.hidden =
						false;
				}

				if (imagePreviewEmpty) {
					imagePreviewEmpty.hidden =
						true;
				}

				if (boardFileName) {
					boardFileName.textContent =
						file.name;
				}
			}
		);
	}

	/* ==================================================
	 * 서버 응답 처리
	 * ================================================== */

	function handleResult(
		result,
		category
	) {

		// 금칙어: 서버가 "bannedWord:단어"로 알려 줌
		if (result.startsWith('bannedWord:')) {
			alert(
				'사용할 수 없는 단어(' + result.slice(11)
				+ ')가 들어 있어요. 고쳐서 다시 시도해 주세요.'
			);
			return;
		}

		switch (result) {

			case 'ok':

				alert(
					'게시글이 등록되었습니다.'
				);

				window.location.href =
					getListUrl(category);

				return;

			case 'loginRequired':

				alert(
					'로그인이 필요한 기능입니다.'
				);

				window.location.href =
					'/member/login';

				return;

			case 'invalidCategory':

				alert(
					'올바르지 않은 게시판입니다.'
				);

				boardCategory?.focus();

				return;

			case 'invalidPhoto':

				alert(
					'사진은 이미지 파일(jpg, png, gif, webp)만 올릴 수 있습니다.'
				);

				return;

			case 'emptyTitle':

				alert(
					'제목을 입력해주세요.'
				);

				boardTitle?.focus();

				return;

			case 'emptyContent':

				alert(
					'내용을 입력해주세요.'
				);

				boardContent?.focus();

				return;

			case 'regionRequired':

				alert(
					'동네질문을 작성하려면 '
					+ '마이페이지에 주소를 등록해주세요.'
				);

				return;

			default:

				alert(
					'게시글 등록에 실패했습니다.'
				);
		}
	}

	/* ==================================================
	 * 게시글 등록
	 * ================================================== */

	boardWriteForm.addEventListener(
		'submit',
		async function(event) {

			event.preventDefault();

			const type =
				boardType?.value?.trim()
				|| 'FREE';

			const category =
				boardCategory?.value
					?.trim()
					?.toUpperCase()
				|| 'FREE';

			const title =
				boardTitle?.value.trim()
				|| '';

			const content =
				boardContent?.value.trim()
				|| '';

			if (!title) {

				alert(
					'제목을 입력해주세요.'
				);

				boardTitle?.focus();

				return;
			}

			if (!content) {

				alert(
					'내용을 입력해주세요.'
				);

				boardContent?.focus();

				return;
			}

			const formData =
				new FormData();

			formData.append(
				'type',
				type
			);

			formData.append(
				'category',
				category
			);

			formData.append(
				'title',
				title
			);

			formData.append(
				'content',
				content
			);

			const selectedPhoto =
				boardPhoto?.files?.[0];

			if (selectedPhoto) {

				formData.append(
					'photo',
					selectedPhoto
				);
			}

			const headers = {};

			if (csrfToken && csrfHeader) {
				headers[csrfHeader] =
					csrfToken;
			}

			if (submitButton) {

				submitButton.disabled =
					true;

				submitButton.dataset
					.originalText =
					submitButton.textContent;

				submitButton.textContent =
					'등록 중...';
			}

			try {

				const response = await fetch(
					'/api/boards',
					{
						method: 'POST',
						headers: headers,
						body: formData,
						credentials:
							'same-origin'
					}
				);

				if (!response.ok) {

					throw new Error(
						'게시글 등록 요청 실패: '
						+ response.status
					);
				}

				const result =
					(
						await response.text()
					).trim();

				handleResult(
					result,
					category
				);

			} catch (error) {

				console.error(error);

				alert(
					'게시글 등록 중 오류가 발생했습니다.'
				);

			} finally {

				if (submitButton) {

					submitButton.disabled =
						false;

					submitButton.textContent =
						submitButton.dataset
							.originalText
						|| '등록';
				}
			}
		}
	);

	/* ==================================================
	 * 뒤로가기로 복귀했을 때 버튼 복구
	 * ================================================== */

	window.addEventListener(
		'pageshow',
		function() {

			if (!submitButton) {
				return;
			}

			submitButton.disabled = false;

			submitButton.textContent =
				submitButton.dataset
					.originalText
				|| '등록';
		}
	);

	window.addEventListener(
		'beforeunload',
		revokePreviewObjectUrl
	);
});