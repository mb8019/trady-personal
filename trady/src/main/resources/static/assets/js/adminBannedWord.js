// ==========================================
// 1. 금칙어 등록 (비동기 Ajax POST)
// ==========================================
function addBannedWord() {
	const inputElement = document.getElementById('newBannedText');
	const bannedText = inputElement.value.trim();

	// 1-1. 유효성 검사 (빈 값 체크)
	if (!bannedText) {
		alert("추가할 금칙어를 입력하세요.");
		inputElement.focus();
		return;
	}

	// 1-2. CSRF 보안 헤더 획득
	const csrfToken = document.querySelector('meta[name="_csrf"]').getAttribute('content');
	const csrfHeader = document.querySelector('meta[name="_csrf_header"]').getAttribute('content');

	// 1-3. 전송용 폼 데이터 생성
	const params = new URLSearchParams();
	params.append('bannedText', bannedText);

	// 1-4. Controller(/admin/forbidden/write)로 비동기 전송
	fetch('/admin/forbidden/write', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			[csrfHeader]: csrfToken
		},
		body: params
	})
	.then(response => {
		if (response.ok) {
			alert("금칙어가 정상적으로 등록되었습니다.");
			location.reload(); // 성공 시 새로고침하여 목록 갱신
		} else {
			alert("등록 중 오류가 발생했습니다.");
		}
	})
	.catch(error => {
		console.error("통신 에러:", error);
		alert("서버 통신 실패!");
	});
}

// ==========================================
// 2. 금칙어 삭제 (비동기 Ajax POST)
// ==========================================
function deleteBannedWord(wordNum) {
	if (!confirm("선택한 금칙어를 정말 삭제하시겠습니까?")) {
		return;
	}

	const csrfToken = document.querySelector('meta[name="_csrf"]').getAttribute('content');
	const csrfHeader = document.querySelector('meta[name="_csrf_header"]').getAttribute('content');

	const params = new URLSearchParams();
	params.append('wordNum', wordNum);

	fetch('/admin/forbidden/delete', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			[csrfHeader]: csrfToken
		},
		body: params
	})
	.then(response => {
		if (response.ok) {
			alert("삭제가 완료되었습니다.");
			location.reload();
		} else {
			alert("삭제 중 오류가 발생했습니다.");
		}
	})
	.catch(error => {
		console.error("통신 에러:", error);
		alert("서버 통신 실패!");
	});
}

// ==========================================
// 3. 보기 개수 변경 함수
// ==========================================
function changeListSize(size) {
	const currentParams = new URLSearchParams(window.location.search);
	currentParams.set('size', size);
	currentParams.set('pageNum', 1); // 보기 개수가 바뀌면 항상 1페이지로 강제 리셋
	window.location.href = window.location.pathname + '?' + currentParams.toString();
}

// ==========================================
// 4. 페이징 버튼 클릭 시 파라미터(size 등) 유실 방지
// ==========================================
document.addEventListener('click', function(e) {
	const targetA = e.target.closest('.pagination a');

	if (targetA) {
		e.preventDefault(); // 기본 <a> 링크 이동 차단

		const targetUrl = new URL(targetA.href, window.location.origin);
		const targetPageNum = targetUrl.searchParams.get('pageNum');
		const currentParams = new URLSearchParams(window.location.search);

		if (targetPageNum) {
			currentParams.set('pageNum', targetPageNum);
		}

		// 최종 쿼리 스트링 조합 후 페이지 이동
		window.location.href = window.location.pathname + '?' + currentParams.toString();
	}
});