document.addEventListener("DOMContentLoaded", () => {

	const boardEditForm = document.getElementById("boardEditForm");

	if (!boardEditForm) {
		return;
	}

	const boardNum = boardEditForm.dataset.boardNum;

	const boardTitle = document.getElementById("boardTitle");
	const boardContent = document.getElementById("boardContent");
	const boardPhoto = document.getElementById("boardPhoto");
	const oldPhoto = document.getElementById("oldPhoto");

	const boardFileName = document.getElementById("boardFileName");
	let imagePreview = document.getElementById("imagePreview");
	const imagePreviewEmpty = document.getElementById("imagePreviewEmpty");

	const csrfToken = document.querySelector('meta[name="_csrf"]')?.content;
	const csrfHeader = document.querySelector('meta[name="_csrf_header"]')?.content;

	let previewUrl = null;


	/* ==================================================
	   이미지 미리보기
	================================================== */

	if (boardPhoto) {

		boardPhoto.addEventListener("change", () => {

			const photo = boardPhoto.files[0];

			if (previewUrl) {
				URL.revokeObjectURL(previewUrl);
				previewUrl = null;
			}

			if (!photo) {

				if (boardFileName) {
					boardFileName.textContent =
						oldPhoto?.value ? oldPhoto.value : "선택된 파일 없음";
				}

				if (imagePreview && !oldPhoto?.value) {
					imagePreview.hidden = true;
					imagePreview.removeAttribute("src");
				}

				if (imagePreviewEmpty && !oldPhoto?.value) {
					imagePreviewEmpty.hidden = false;
				}

				return;
			}

			if (!photo.type.startsWith("image/")) {

				alert("이미지 파일만 선택할 수 있어요.");

				boardPhoto.value = "";

				if (boardFileName) {
					boardFileName.textContent =
						oldPhoto?.value ? oldPhoto.value : "선택된 파일 없음";
				}

				return;
			}

			if (boardFileName) {
				boardFileName.textContent = photo.name;
			}

			previewUrl = URL.createObjectURL(photo);

			if (!imagePreview) {

				imagePreview = document.createElement("img");
				imagePreview.id = "imagePreview";
				imagePreview.alt = "게시글 이미지 미리보기";

				const previewBox = document.querySelector(".board-image-preview");

				if (previewBox) {
					previewBox.appendChild(imagePreview);
				}
			}

			if (imagePreview) {
				imagePreview.src = previewUrl;
				imagePreview.hidden = false;
			}

			if (imagePreviewEmpty) {
				imagePreviewEmpty.hidden = true;
			}

		});
	}


	/* ==================================================
	   게시글 수정
	================================================== */

	boardEditForm.addEventListener("submit", async (event) => {

		event.preventDefault();

		const title = boardTitle.value.trim();
		const content = boardContent.value.trim();
		const photo = boardPhoto?.files[0];

		if (!title) {

			alert("제목을 입력해주세요.");

			boardTitle.focus();

			return;
		}

		if (!content) {

			alert("내용을 입력해주세요.");

			boardContent.focus();

			return;
		}

		const formData = new FormData();

		formData.append("title", title);
		formData.append("content", content);

		if (oldPhoto) {
			formData.append("oldPhoto", oldPhoto.value || "");
		}

		if (photo) {
			formData.append("photo", photo);
		}

		const headers = {};

		if (csrfToken && csrfHeader) {
			headers[csrfHeader] = csrfToken;
		}

		try {

			const response = await fetch(`/api/boards/${boardNum}`, {

				method: "PUT",
				headers: headers,
				body: formData

			});

			if (!response.ok) {
				throw new Error("게시글 수정 실패");
			}

			const result = await response.text();

			if (result === "loginRequired") {

				alert("로그인 후 수정할 수 있어요.");

				location.href = "/member/login";

				return;
			}

			if (result === "emptyTitle") {

				alert("제목을 입력해주세요.");

				boardTitle.focus();

				return;
			}

			if (result === "emptyContent") {

				alert("내용을 입력해주세요.");

				boardContent.focus();

				return;
			}

			if (result === "forbidden") {

				alert("본인의 게시글만 수정할 수 있습니다.");

				return;
			}

			if (result === "ok") {

				alert("게시글이 수정되었습니다.");

				location.href = `/board-detail.html?id=${boardNum}`;

				return;
			}

			alert("게시글 수정에 실패했습니다.");

		} catch (error) {

			console.error(error);

			alert("게시글 수정 중 오류가 발생했습니다.");
		}

	});


	window.addEventListener("beforeunload", () => {

		if (previewUrl) {
			URL.revokeObjectURL(previewUrl);
		}

	});

});