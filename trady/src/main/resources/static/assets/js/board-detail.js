document.addEventListener("DOMContentLoaded", () => {

	const postDetail = document.getElementById("postDetail");

	if (!postDetail) {
		return;
	}

	const boardNum = postDetail.dataset.boardNum;

	const boardListUrl =
		postDetail.dataset.listUrl
		|| "/board-main-list.html";

	const csrfToken =
		document.querySelector('meta[name="_csrf"]')?.content;

	const csrfHeader =
		document.querySelector('meta[name="_csrf_header"]')?.content;


	function createHeaders() {

		const headers = {
			"Content-Type": "application/json"
		};

		if (csrfToken && csrfHeader) {
			headers[csrfHeader] = csrfToken;
		}

		return headers;
	}


	async function submitReply(content, parentReplyNum) {

		const response = await fetch(
			`/api/boards/${boardNum}/replies`,
			{
				method: "POST",
				headers: createHeaders(),
				body: JSON.stringify({
					content: content,
					parentReplyNum: parentReplyNum
				})
			}
		);

		if (!response.ok) {
			throw new Error("댓글 등록 실패");
		}

		return await response.text();
	}


	function handleReplyResult(result) {

		if (result === "loginRequired") {

			location.href = "/member/login";

			return;
		}

		if (result === "emptyContent") {

			alert("댓글 내용을 입력해주세요.");

			return;
		}

		if (result === "ok") {

			location.reload();

			return;
		}

		alert("댓글 등록에 실패했습니다.");
	}


	function closeAllReplyForms() {

		document
			.querySelectorAll(".cmt-reply-form")
			.forEach((form) => {

				form.hidden = true;

				const input = form.querySelector(".cmt-reply-input");

				if (input) {
					input.value = "";
				}

			});
	}


	const likeButton = document.getElementById("likeButton");
	const likeCount = document.getElementById("likeCount");

	if (likeButton && likeCount) {

		likeButton.addEventListener("click", async () => {

			try {

				const response = await fetch(
					`/api/boards/${boardNum}/like`,
					{
						method: "POST",
						headers: createHeaders()
					}
				);

				if (!response.ok) {
					throw new Error("좋아요 처리 실패");
				}

				const result = await response.json();

				if (result.result === "loginRequired") {

					location.href = "/member/login";

					return;
				}

				if (result.result !== "ok") {

					alert("좋아요 처리에 실패했습니다.");

					return;
				}

				likeButton.classList.toggle(
					"on",
					result.liked
				);

				likeCount.textContent = result.likeCount;

			} catch (error) {

				console.error(error);

				alert("좋아요 처리 중 오류가 발생했습니다.");
			}

		});

	}


	const boardDeleteButton =
		document.getElementById("boardDeleteButton");

	if (boardDeleteButton) {

		boardDeleteButton.addEventListener("click", async () => {

			if (!confirm("게시글을 삭제하시겠습니까?")) {
				return;
			}

			try {

				const response = await fetch(
					`/api/boards/${boardNum}`,
					{
						method: "DELETE",
						headers: createHeaders()
					}
				);

				if (!response.ok) {
					throw new Error("게시글 삭제 실패");
				}

				const result = await response.text();

				if (result === "loginRequired") {

					location.href = "/member/login";

					return;
				}

				if (result === "forbidden") {

					alert("본인의 게시글만 삭제할 수 있습니다.");

					return;
				}

				if (result === "ok") {

					location.href = boardListUrl;

					return;
				}

				alert("게시글 삭제에 실패했습니다.");

			} catch (error) {

				console.error(error);

				alert("게시글 삭제 중 오류가 발생했습니다.");
			}

		});

	}


	const replySubmit = document.getElementById("replySubmit");
	const replyContent = document.getElementById("replyContent");

	if (replySubmit && replyContent) {

		replySubmit.addEventListener("click", async () => {

			const content = replyContent.value.trim();

			if (!content) {

				alert("댓글 내용을 입력해주세요.");

				replyContent.focus();

				return;
			}

			try {

				const result = await submitReply(content, null);

				handleReplyResult(result);

			} catch (error) {

				console.error(error);

				alert("댓글 등록 중 오류가 발생했습니다.");
			}

		});


		replyContent.addEventListener("keydown", (event) => {

			if (event.key === "Enter") {

				event.preventDefault();

				replySubmit.click();
			}

		});

	}


	const replyList = document.getElementById("replyList");

	if (replyList) {

		replyList.addEventListener("click", async (event) => {

			const button = event.target.closest("button");

			if (!button) {
				return;
			}

			const comment = button.closest(".cmt");

			if (!comment) {
				return;
			}

			const replyNum = comment.dataset.replyNum;
			const replyTargetNum = comment.dataset.replyTargetNum || replyNum;

			const text = comment.querySelector(".cmt-text");
			const editForm = comment.querySelector(".cmt-edit-form");
			const editInput = comment.querySelector(".cmt-edit-input");

			const replyForm = comment.querySelector(".cmt-reply-form");
			const replyInput = comment.querySelector(".cmt-reply-input");
			if (button.classList.contains("cmt-reply-button")) {
				closeAllReplyForms();
				if (editForm && text) {
					editForm.hidden = true;
					text.hidden = false;
				}
				replyForm.hidden = false;
				replyInput.focus();
				return;
			}
			if (button.classList.contains("cmt-reply-cancel-button")) {
				replyForm.hidden = true;
				replyInput.value = "";
				return;
			}
			if (button.classList.contains("cmt-reply-submit-button")) {
				const content = replyInput.value.trim();
				if (!content) {
					alert("답글 내용을 입력해주세요.");
					replyInput.focus();
					return;
				}
				try {
					const result = await submitReply(
						content,
						Number(replyTargetNum)
					);
					handleReplyResult(result);
				} catch (error) {
					console.error(error);
					alert("답글 등록 중 오류가 발생했습니다.");
				}
				return;
			}
			if (button.classList.contains("cmt-edit-button")) {
				if (replyForm) {
					replyForm.hidden = true;
				}
				text.hidden = true;
				editForm.hidden = false;
				editInput.value = text.textContent.trim();
				editInput.focus();
				return;
			}
			if (button.classList.contains("cmt-cancel-button")) {
				editForm.hidden = true;
				text.hidden = false;
				editInput.value = text.textContent.trim();
				return;
			}
			if (button.classList.contains("cmt-save-button")) {
				const content = editInput.value.trim();
				if (!content) {
					alert("댓글 내용을 입력해주세요.");
					editInput.focus();
					return;
				}
				try {
					const response = await fetch(
						`/api/replies/${replyNum}`,
						{
							method: "PUT",
							headers: createHeaders(),
							body: JSON.stringify({
								content: content
							})
						}
					);
					if (!response.ok) {
						throw new Error("댓글 수정 실패");
					}
					const result = await response.text();

					if (result === "loginRequired") {
						location.href = "/member/login";
						return;
					}
					if (result === "forbidden") {
						alert("본인의 댓글만 수정할 수 있습니다.");
						return;
					}

					if (result === "emptyContent") {
						alert("댓글 내용을 입력해주세요.");
						return;
					}
					if (result === "ok") {
						location.reload();
						return;
					}
					alert("댓글 수정에 실패했습니다.");
				} catch (error) {
					console.error(error);
					alert("댓글 수정 중 오류가 발생했습니다.");
				}
				return;
			}

			if (button.classList.contains("cmt-delete-button")) {

				if (!confirm("댓글을 삭제하시겠습니까?")) {
					return;
				}

				try {

					const response = await fetch(
						`/api/replies/${replyNum}`,
						{
							method: "DELETE",
							headers: createHeaders()
						}
					);

					if (!response.ok) {
						throw new Error("댓글 삭제 실패");
					}

					const result = await response.text();

					if (result === "loginRequired") {

						location.href = "/member/login";

						return;
					}

					if (result === "forbidden") {

						alert("본인의 댓글만 삭제할 수 있습니다.");

						return;
					}

					if (result === "ok") {

						location.reload();

						return;
					}

					alert("댓글 삭제에 실패했습니다.");

				} catch (error) {

					console.error(error);

					alert("댓글 삭제 중 오류가 발생했습니다.");
				}

			}

		});
		replyList.addEventListener("keydown", (event) => {

			if (event.key !== "Enter") {
				return;
			}

			const input = event.target.closest(".cmt-reply-input");

			if (!input) {
				return;
			}

			event.preventDefault();

			const form = input.closest(".cmt-reply-form");

			if (!form) {
				return;
			}

			const submitButton = form.querySelector(".cmt-reply-submit-button");

			if (submitButton) {
				submitButton.click();
			}
		});
	}
});