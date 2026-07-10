document.addEventListener("DOMContentLoaded", () => {

	const boardWriteForm = document.getElementById("boardWriteForm");

	if (!boardWriteForm) {
		return;
	}

	const boardType = document.getElementById("boardType");
	const boardCategory = document.getElementById("boardCategory");
	const boardTitle = document.getElementById("boardTitle");
	const boardContent = document.getElementById("boardContent");
	const boardPhoto = document.getElementById("boardPhoto");

	const boardFileName = document.getElementById("boardFileName");
	const imagePreview = document.getElementById("imagePreview");
	const imagePreviewEmpty = document.getElementById("imagePreviewEmpty");

	const csrfToken =
		document.querySelector('meta[name="_csrf"]')?.content;

	const csrfHeader =
		document.querySelector('meta[name="_csrf_header"]')?.content;

	let previewUrl = null;


	function boardListUrl(category) {

		switch (category) {

			case "INFO":
				return "/board-info-list.html";

			case "REVIEW":
				return "/board-category-list.html?category=REVIEW";

			case "QUESTION":
				return "/board-category-list.html?category=QUESTION";

			case "SHARE":
				return "/board-category-list.html?category=SHARE";

			default:
				return "/board-free-list.html";
		}
	}


	if (boardPhoto) {

		boardPhoto.addEventListener("change", () => {

			const photo = boardPhoto.files[0];

			if (previewUrl) {

				URL.revokeObjectURL(previewUrl);

				previewUrl = null;
			}

			if (!photo) {

				if (boardFileName) {
					boardFileName.textContent = "선택된 파일 없음";
				}

				if (imagePreview) {
					imagePreview.hidden = true;
				}

				if (imagePreviewEmpty) {
					imagePreviewEmpty.hidden = false;
				}

				return;
			}

			if (boardFileName) {
				boardFileName.textContent = photo.name;
			}

			previewUrl = URL.createObjectURL(photo);

			if (imagePreview) {

				imagePreview.src = previewUrl;
				imagePreview.hidden = false;
			}

			if (imagePreviewEmpty) {
				imagePreviewEmpty.hidden = true;
			}

		});
	}


	boardWriteForm.addEventListener("submit", async (event) => {

		event.preventDefault();

		const type = boardType?.value || "FREE";
		const category = boardCategory?.value || "FREE";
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

		formData.append("type", type);
		formData.append("category", category);
		formData.append("title", title);
		formData.append("content", content);

		if (photo) {
			formData.append("photo", photo);
		}

		const headers = {};

		if (csrfToken && csrfHeader) {
			headers[csrfHeader] = csrfToken;
		}

		try {

			const response = await fetch("/api/boards", {

				method: "POST",
				headers: headers,
				body: formData

			});

			if (!response.ok) {
				throw new Error("게시글 등록 실패");
			}

			const result = await response.text();

			if (result === "loginRequired") {

				location.href = "/member/login";

				return;
			}

			if (result === "invalidCategory") {

				alert("게시판을 다시 선택해주세요.");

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

			if (result === "ok") {

				alert("게시글이 등록되었습니다.");

				location.href = boardListUrl(category);

				return;
			}

			alert("게시글 등록에 실패했습니다.");

		} catch (error) {

			console.error(error);

			alert("게시글 등록 중 오류가 발생했습니다.");
		}

	});

});