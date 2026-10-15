/* ===== Trady 커뮤니티 게시글 수정 ===== */
document.addEventListener('DOMContentLoaded', function() {
	'use strict';

	if (typeof tradyInitHeader === 'function') {
		tradyInitHeader('community');
	}

	const boardEditForm =
		document.getElementById('boardEditForm');

	if (!boardEditForm) {
		return;
	}

	const boardNum =
		boardEditForm.dataset.boardNum;

	const titleInput =
		document.getElementById('boardTitle');

	const contentInput =
		document.getElementById('boardContent');

	const photoInput =
		document.getElementById('boardPhoto');

	const fileNameElement =
		document.getElementById('boardFileName');

	const oldPhotoInput =
		document.getElementById('oldPhoto');

	const submitButton =
		boardEditForm.querySelector(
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

	const originalPhotoName =
		oldPhotoInput?.value?.trim() || '';

	let imagePreview =
		document.getElementById('imagePreview');

	let imagePreviewEmpty =
		document.getElementById(
			'imagePreviewEmpty'
		);

	const previewContainer =
		document.querySelector(
			'.board-image-preview'
		);

	const originalPreviewSrc =
		imagePreview?.getAttribute('src') || '';

	let previewObjectUrl = null;

	/* ==================================================
	 * 누락된 미리보기 요소 생성
	 * Thymeleaf th:if 때문에 요소 자체가 없을 수 있음
	 * ================================================== */

	function ensurePreviewElements() {

		if (!previewContainer) {
			return;
		}

		if (!imagePreview) {

			imagePreview =
				document.createElement('img');

			imagePreview.id = 'imagePreview';
			imagePreview.alt =
				'게시글 이미지 미리보기';
			imagePreview.hidden = true;

			previewContainer.prepend(
				imagePreview
			);
		}

		if (!imagePreviewEmpty) {

			imagePreviewEmpty =
				document.createElement('div');

			imagePreviewEmpty.id =
				'imagePreviewEmpty';

			imagePreviewEmpty.className =
				'board-image-preview-empty';

			imagePreviewEmpty.innerHTML = `
				<span>▧</span>
				<p>이미지 미리보기</p>
			`;

			imagePreviewEmpty.hidden = true;

			previewContainer.appendChild(
				imagePreviewEmpty
			);
		}
	}

	ensurePreviewElements();

	/* ==================================================
	 * Object URL 정리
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
	 * 기존 이미지 상태 복원
	 * ================================================== */

	function restoreOriginalPreview() {

		revokePreviewObjectUrl();

		if (
			originalPhotoName
			&& originalPreviewSrc
		) {

			imagePreview.src =
				originalPreviewSrc;

			imagePreview.hidden = false;
			imagePreviewEmpty.hidden = true;

			if (fileNameElement) {
				fileNameElement.textContent =
					originalPhotoName;
			}

			return;
		}

		imagePreview.removeAttribute('src');
		imagePreview.hidden = true;
		imagePreviewEmpty.hidden = false;

		if (fileNameElement) {
			fileNameElement.textContent =
				'선택된 파일 없음';
		}
	}

	/* ==================================================
	 * 새 이미지 미리보기
	 * ================================================== */

	function showSelectedImage(file) {

		revokePreviewObjectUrl();

		previewObjectUrl =
			URL.createObjectURL(file);

		imagePreview.src =
			previewObjectUrl;

		imagePreview.hidden = false;
		imagePreviewEmpty.hidden = true;

		if (fileNameElement) {
			fileNameElement.textContent =
				file.name;
		}
	}

	/* ==================================================
	 * 이미지 선택
	 * ================================================== */

	if (photoInput) {

		photoInput.addEventListener(
			'change',
			function() {

				const file =
					photoInput.files?.[0];

				if (!file) {
					restoreOriginalPreview();
					return;
				}

				if (
					!file.type.startsWith(
						'image/'
					)
				) {

					alert(
						'이미지 파일만 선택할 수 있습니다.'
					);

					photoInput.value = '';

					restoreOriginalPreview();

					return;
				}

				showSelectedImage(file);
			}
		);
	}

	/* ==================================================
	 * 서버 결과 처리
	 * ================================================== */

	function handleResult(result) {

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
					'게시글이 수정되었습니다.'
				);

				window.location.href =
					'/board-detail.html?id='
					+ encodeURIComponent(
						boardNum
					);

				return;

			case 'loginRequired':

				alert(
					'로그인이 필요한 기능입니다.'
				);

				window.location.href =
					'/member/login';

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

				titleInput?.focus();

				return;

			case 'emptyContent':

				alert(
					'내용을 입력해주세요.'
				);

				contentInput?.focus();

				return;

			case 'forbidden':

				alert(
					'게시글을 수정할 권한이 없습니다.'
				);

				window.location.href =
					'/board-detail.html?id='
					+ encodeURIComponent(
						boardNum
					);

				return;

			default:

				alert(
					'게시글 수정에 실패했습니다.'
				);
		}
	}

	/* ==================================================
	 * 수정 요청
	 * ================================================== */

	boardEditForm.addEventListener(
		'submit',
		async function(event) {

			event.preventDefault();

			if (!boardNum) {

				alert(
					'게시글 번호를 확인할 수 없습니다.'
				);

				return;
			}

			const title =
				titleInput?.value.trim() || '';

			const content =
				contentInput?.value.trim() || '';

			if (!title) {

				alert(
					'제목을 입력해주세요.'
				);

				titleInput?.focus();

				return;
			}

			if (!content) {

				alert(
					'내용을 입력해주세요.'
				);

				contentInput?.focus();

				return;
			}

			const formData =
				new FormData();

			formData.append(
				'title',
				title
			);

			formData.append(
				'content',
				content
			);

			const selectedPhoto =
				photoInput?.files?.[0];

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

				submitButton.disabled = true;

				submitButton.dataset.originalText =
					submitButton.textContent;

				submitButton.textContent =
					'수정 중...';
			}

			try {

				const response = await fetch(
					'/api/boards/'
					+ encodeURIComponent(
						boardNum
					),
					{
						method: 'PUT',
						headers: headers,
						body: formData,
						credentials:
							'same-origin'
					}
				);

				if (!response.ok) {

					throw new Error(
						'게시글 수정 요청 실패: '
						+ response.status
					);
				}

				const result =
					(
						await response.text()
					).trim();

				handleResult(result);

			} catch (error) {

				console.error(error);

				alert(
					'게시글 수정 중 오류가 발생했습니다.'
				);

			} finally {

				if (submitButton) {

					submitButton.disabled = false;

					submitButton.textContent =
						submitButton.dataset
							.originalText
						|| '수정하기';
				}
			}
		}
	);

	window.addEventListener(
		'beforeunload',
		revokePreviewObjectUrl
	);
});