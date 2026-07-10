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
	let imagePreviewEmpty = document.getElementById("imagePreviewEmpty");

	const csrfToken = document.querySelector('meta[name="_csrf"]')?.content;
	const csrfHeader = document.querySelector('meta[name="_csrf_header"]')?.content;


	/* ==================================================
	   이미지 미리보기
	================================================== */

	boardPhoto.addEventListener("change", () => {

		const photo = boardPhoto.files[0];

		if (!photo) {
			return;
		}

		boardFileName.textContent = photo.name;

		const imageUrl = URL.createObjectURL(photo);

		if (!imagePreview) {
			imagePreview = document.createElement("img");
			imagePreview.id = "imagePreview";
			imagePreview.alt = "게시글 이미지 미리보기";

			document.querySelector(".board-image-preview")
				.appendChild(imagePreview);
		}

		imagePreview.src = imageUrl;

		if (imagePreviewEmpty) {
			imagePreviewEmpty.hidden = true;
		}
	});


	/* ==================================================
	   게시글 수정
	================================================== */

	boardEditForm.addEventListener("submit", async (event) => {
		event.preventDefault();

		const title = boardTitle.value.trim();
		const content = boardContent.value.trim();
		const photo = boardPhoto.files[0];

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
		formData.append("oldPhoto", oldPhoto.value || "");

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
				location.href = "/member/login";
				return;
			}

			if (result === "emptyTitle") {
				alert("제목을 입력해주세요.");
				return;
			}

			if (result === "emptyContent") {
				alert("내용을 입력해주세요.");
				return;
			}

			if (result === "forbidden") {
				alert("본인의 게시글만 수정할 수 있습니다.");
				return;
			}

			if (result === "ok") {
				location.href = `/board-detail.html?id=${boardNum}`;
				return;
			}

			alert("게시글 수정에 실패했습니다.");

		} catch (error) {
			console.error(error);
			alert("게시글 수정 중 오류가 발생했습니다.");
		}
	});

});