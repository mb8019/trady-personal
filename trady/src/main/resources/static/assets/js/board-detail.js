/* ===== Trady 커뮤니티 게시글 상세 ===== */
document.addEventListener('DOMContentLoaded', function() {
	'use strict';

	if (typeof tradyInitHeader === 'function') {
		tradyInitHeader('community');
	}

	const postDetail =
		document.getElementById('postDetail');

	if (!postDetail) {
		return;
	}

	const boardNum =
		postDetail.dataset.boardNum;

	const boardListUrl =
		postDetail.dataset.listUrl
		|| '/board-main-list.html';

	if (!boardNum) {
		console.error(
			'게시글 번호를 확인할 수 없습니다.'
		);

		return;
	}

	const csrfToken =
		document.querySelector(
			'meta[name="_csrf"]'
		)?.content || '';

	const csrfHeader =
		document.querySelector(
			'meta[name="_csrf_header"]'
		)?.content || '';

	function createHeaders(jsonRequest) {

		const headers = {};

		if (jsonRequest) {
			headers['Content-Type'] =
				'application/json';
		}

		if (csrfToken && csrfHeader) {
			headers[csrfHeader] =
				csrfToken;
		}

		return headers;
	}

	async function requestText(
		url,
		options = {}
	) {

		const response = await fetch(
			url,
			{
				credentials: 'same-origin',
				...options
			}
		);

		if (!response.ok) {
			throw new Error(
				'요청 실패: '
				+ response.status
			);
		}

		return response.text();
	}

	async function requestJson(
		url,
		options = {}
	) {

		const response = await fetch(
			url,
			{
				credentials: 'same-origin',
				...options
			}
		);

		if (!response.ok) {
			throw new Error(
				'요청 실패: '
				+ response.status
			);
		}

		return response.json();
	}

	function moveToLogin() {

		alert(
			'로그인이 필요한 기능입니다.'
		);

		window.location.href =
			'/member/login';
	}

	function handleTextResult(
		result,
		successMessage
	) {

		if (result === 'loginRequired') {
			moveToLogin();
			return false;
		}

		if (result === 'emptyContent') {

			alert(
				'내용을 입력해주세요.'
			);

			return false;
		}

		if (result === 'forbidden') {

			alert(
				'처리 권한이 없습니다.'
			);

			return false;
		}

		if (result === 'notFound') {

			alert(
				'게시글을 찾을 수 없습니다.'
			);

			return false;
		}

		// 금칙어: 서버가 "bannedWord:단어"로 알려 줌
		if (typeof result === 'string' && result.startsWith('bannedWord:')) {

			alert(
				'사용할 수 없는 단어(' + result.slice(11)
				+ ')가 들어 있어요. 고쳐서 다시 시도해 주세요.'
			);

			return false;
		}

		if (result !== 'ok') {

			alert(
				'요청을 처리하지 못했습니다.'
			);

			return false;
		}

		if (successMessage) {
			alert(successMessage);
		}

		return true;
	}

	function closeAllReplyForms(
		exceptElement
	) {

		document
			.querySelectorAll(
				'.cmt-reply-form'
			)
			.forEach(function(form) {

				if (form !== exceptElement) {
					form.hidden = true;
				}
			});
	}

	function closeAllEditForms(
		exceptElement
	) {

		document
			.querySelectorAll(
				'.cmt-edit-form'
			)
			.forEach(function(form) {

				if (form === exceptElement) {
					return;
				}

				form.hidden = true;

				const replyElement =
					form.closest('.cmt');

				const textElement =
					replyElement?.querySelector(
						'.cmt-text'
					);

				if (textElement) {
					textElement.hidden = false;
				}
			});
	}

	/* ==================================================
	 * 게시글 삭제
	 * ================================================== */

	const boardDeleteButton =
		document.getElementById(
			'boardDeleteButton'
		);

	if (boardDeleteButton) {

		boardDeleteButton.addEventListener(
			'click',
			async function() {

				if (
					!confirm(
						'게시글을 삭제하시겠습니까?'
					)
				) {
					return;
				}

				boardDeleteButton.disabled =
					true;

				try {

					const result =
						await requestText(
							'/api/boards/'
							+ boardNum,
							{
								method: 'DELETE',
								headers:
									createHeaders(
										false
									)
							}
						);

					if (
						handleTextResult(
							result,
							'게시글이 삭제되었습니다.'
						)
					) {
						window.location.href =
							boardListUrl;
					}

				} catch (error) {

					console.error(error);

					alert(
						'게시글 삭제 중 오류가 발생했습니다.'
					);

				} finally {

					boardDeleteButton.disabled =
						false;
				}
			}
		);
	}

	/* ==================================================
	 * 좋아요
	 * ================================================== */

	const likeButton =
		document.getElementById(
			'likeButton'
		);

	const likeCount =
		document.getElementById(
			'likeCount'
		);

	if (likeButton) {

		likeButton.addEventListener(
			'click',
			async function() {

				if (likeButton.disabled) {
					return;
				}

				likeButton.disabled = true;

				try {

					const result =
						await requestJson(
							'/api/boards/'
							+ boardNum
							+ '/like',
							{
								method: 'POST',
								headers:
									createHeaders(
										false
									)
							}
						);

					if (
						result.result
						=== 'loginRequired'
					) {
						moveToLogin();
						return;
					}

					if (
						result.result
						=== 'notFound'
					) {

						alert(
							'게시글을 찾을 수 없습니다.'
						);

						return;
					}

					if (
						result.result
						!== 'ok'
					) {

						alert(
							'좋아요 처리에 실패했습니다.'
						);

						return;
					}

					likeButton.classList.toggle(
						'on',
						Boolean(result.liked)
					);

					likeButton.setAttribute(
						'aria-pressed',
						String(
							Boolean(result.liked)
						)
					);

					if (likeCount) {
						likeCount.textContent =
							String(
								result.likeCount
								?? 0
							);
					}

				} catch (error) {

					console.error(error);

					alert(
						'좋아요 처리 중 오류가 발생했습니다.'
					);

				} finally {

					likeButton.disabled = false;
				}
			}
		);
	}

	/* ==================================================
	 * 게시글 저장
	 * ================================================== */

	const saveButton =
		document.getElementById(
			'saveButton'
		);

	const saveText =
		document.getElementById(
			'saveText'
		);

	if (saveButton) {

		saveButton.addEventListener(
			'click',
			async function() {

				if (saveButton.disabled) {
					return;
				}

				saveButton.disabled = true;

				try {

					const result =
						await requestJson(
							'/api/boards/'
							+ boardNum
							+ '/save',
							{
								method: 'POST',
								headers:
									createHeaders(
										false
									)
							}
						);

					if (
						result.result
						=== 'loginRequired'
					) {
						moveToLogin();
						return;
					}

					if (
						result.result
						=== 'notFound'
					) {

						alert(
							'게시글을 찾을 수 없습니다.'
						);

						return;
					}

					if (
						result.result
						!== 'ok'
					) {

						alert(
							'게시글 저장 처리에 실패했습니다.'
						);

						return;
					}

					const saved =
						Boolean(result.saved);

					saveButton.classList.toggle(
						'on',
						saved
					);

					saveButton.setAttribute(
						'aria-pressed',
						String(saved)
					);

					if (saveText) {
						saveText.textContent =
							saved
								? '저장됨'
								: '저장';
					}

				} catch (error) {

					console.error(error);

					alert(
						'게시글 저장 처리 중 오류가 발생했습니다.'
					);

				} finally {

					saveButton.disabled = false;
				}
			}
		);
	}

	/* ==================================================
	 * 댓글 등록 공통
	 * ================================================== */

	const replyContent =
		document.getElementById(
			'replyContent'
		);

	const replySubmit =
		document.getElementById(
			'replySubmit'
		);

	async function submitReply(
		content,
		parentReplyNum
	) {

		const body = {
			content: content
		};

		if (parentReplyNum) {
			body.parentReplyNum =
				Number(parentReplyNum);
		}

		return requestText(
			'/api/boards/'
			+ boardNum
			+ '/replies',
			{
				method: 'POST',
				headers:
					createHeaders(true),
				body:
					JSON.stringify(body)
			}
		);
	}

	async function addReply() {

		if (
			!replyContent
			|| !replySubmit
		) {
			return;
		}

		const content =
			replyContent.value.trim();

		if (!content) {

			alert(
				'댓글을 입력해주세요.'
			);

			replyContent.focus();

			return;
		}

		replySubmit.disabled = true;

		try {

			const result =
				await submitReply(
					content,
					null
				);

			if (
				handleTextResult(
					result,
					'댓글이 등록되었습니다.'
				)
			) {
				window.location.reload();
			}

		} catch (error) {

			console.error(error);

			alert(
				'댓글 등록 중 오류가 발생했습니다.'
			);

		} finally {

			replySubmit.disabled = false;
		}
	}

	if (replySubmit) {

		replySubmit.addEventListener(
			'click',
			addReply
		);
	}

	if (replyContent) {

		replyContent.addEventListener(
			'keydown',
			function(event) {

				if (
					event.key === 'Enter'
					&& !event.isComposing
				) {
					event.preventDefault();
					addReply();
				}
			}
		);
	}

	/* ==================================================
	 * 댓글 / 대댓글
	 * ================================================== */

	const replyList =
		document.getElementById(
			'replyList'
		);

	if (replyList) {

		replyList.addEventListener(
			'click',
			async function(event) {

				const replyElement =
					event.target.closest(
						'.cmt'
					);

				if (!replyElement) {
					return;
				}

				const replyNum =
					replyElement.dataset.replyNum;

				const replyTargetNum =
					replyElement.dataset
						.replyTargetNum
					|| replyNum;

				if (!replyNum) {
					return;
				}

				const textElement =
					replyElement.querySelector(
						'.cmt-text'
					);

				const editForm =
					replyElement.querySelector(
						'.cmt-edit-form'
					);

				const editInput =
					replyElement.querySelector(
						'.cmt-edit-input'
					);

				const replyForm =
					replyElement.querySelector(
						'.cmt-reply-form'
					);

				const replyInput =
					replyElement.querySelector(
						'.cmt-reply-input'
					);

				/* 답글창 열기 */

				if (
					event.target.closest(
						'.cmt-reply-button'
					)
				) {

					closeAllEditForms(null);

					closeAllReplyForms(
						replyForm
					);

					if (replyForm) {
						replyForm.hidden = false;
					}

					if (replyInput) {
						replyInput.focus();
					}

					return;
				}

				/* 답글 취소 */

				if (
					event.target.closest(
						'.cmt-reply-cancel-button'
					)
				) {

					if (replyInput) {
						replyInput.value = '';
					}

					if (replyForm) {
						replyForm.hidden = true;
					}

					return;
				}

				/* 답글 등록 */

				const replyRegisterButton =
					event.target.closest(
						'.cmt-reply-submit-button'
					);

				if (replyRegisterButton) {

					const content =
						replyInput?.value.trim()
						|| '';

					if (!content) {

						alert(
							'답글 내용을 입력해주세요.'
						);

						replyInput?.focus();

						return;
					}

					replyRegisterButton.disabled =
						true;

					try {

						const result =
							await submitReply(
								content,
								replyTargetNum
							);

						if (
							handleTextResult(
								result,
								'답글이 등록되었습니다.'
							)
						) {
							window.location.reload();
						}

					} catch (error) {

						console.error(error);

						alert(
							'답글 등록 중 오류가 발생했습니다.'
						);

					} finally {

						replyRegisterButton.disabled =
							false;
					}

					return;
				}

				/* 수정창 열기 */

				if (
					event.target.closest(
						'.cmt-edit-button'
					)
				) {

					closeAllReplyForms(null);

					closeAllEditForms(
						editForm
					);

					if (textElement) {
						textElement.hidden = true;
					}

					if (editForm) {
						editForm.hidden = false;
					}

					if (editInput) {
						editInput.focus();
						editInput.select();
					}

					return;
				}

				/* 수정 취소 */

				if (
					event.target.closest(
						'.cmt-cancel-button'
					)
				) {

					if (
						editInput
						&& textElement
					) {
						editInput.value =
							textElement
								.textContent
								.trim();
					}

					if (textElement) {
						textElement.hidden = false;
					}

					if (editForm) {
						editForm.hidden = true;
					}

					return;
				}

				/* 댓글 수정 저장 */

				const editSaveButton =
					event.target.closest(
						'.cmt-save-button'
					);

				if (editSaveButton) {

					const content =
						editInput?.value.trim()
						|| '';

					if (!content) {

						alert(
							'댓글 내용을 입력해주세요.'
						);

						editInput?.focus();

						return;
					}

					editSaveButton.disabled = true;

					try {

						const result =
							await requestText(
								'/api/replies/'
								+ replyNum,
								{
									method: 'PUT',
									headers:
										createHeaders(
											true
										),
									body:
										JSON.stringify(
											{
												content:
													content
											}
										)
								}
							);

						if (
							handleTextResult(
								result,
								'댓글이 수정되었습니다.'
							)
						) {
							window.location.reload();
						}

					} catch (error) {

						console.error(error);

						alert(
							'댓글 수정 중 오류가 발생했습니다.'
						);

					} finally {

						editSaveButton.disabled =
							false;
					}

					return;
				}

				/* 댓글 삭제 */

				const deleteButton =
					event.target.closest(
						'.cmt-delete-button'
					);

				if (deleteButton) {

					if (
						!confirm(
							'댓글을 삭제하시겠습니까?'
						)
					) {
						return;
					}

					deleteButton.disabled = true;

					try {

						const result =
							await requestText(
								'/api/replies/'
								+ replyNum,
								{
									method: 'DELETE',
									headers:
										createHeaders(
											false
										)
								}
							);

						if (
							handleTextResult(
								result,
								'댓글이 삭제되었습니다.'
							)
						) {
							window.location.reload();
						}

					} catch (error) {

						console.error(error);

						alert(
							'댓글 삭제 중 오류가 발생했습니다.'
						);

					} finally {

						deleteButton.disabled =
							false;
					}
				}
			}
		);

		/* 수정/답글 Enter 등록 */

		replyList.addEventListener(
			'keydown',
			function(event) {

				if (
					event.key !== 'Enter'
					|| event.isComposing
				) {
					return;
				}

				const replyInput =
					event.target.closest(
						'.cmt-reply-input'
					);

				const editInput =
					event.target.closest(
						'.cmt-edit-input'
					);

				if (replyInput) {

					event.preventDefault();

					replyInput
						.closest(
							'.cmt-reply-form'
						)
						?.querySelector(
							'.cmt-reply-submit-button'
						)
						?.click();
				}

				if (editInput) {

					event.preventDefault();

					editInput
						.closest(
							'.cmt-edit-form'
						)
						?.querySelector(
							'.cmt-save-button'
						)
						?.click();
				}
			}
		);
	}
});