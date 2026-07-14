// 상세보기 버튼 클릭 시 우측 패널 띄우기 & 데이터 교체
function showReportDetail(button) {
	// 1. 버튼에 심어둔 data 속성 꺼내오기
	const rnum = button.getAttribute('data-rnum');
	const type = button.getAttribute('data-type');
	const tnum = button.getAttribute('data-tnum');
	const reason = button.getAttribute('data-reason');
	const reporter = button.getAttribute('data-reporter');
	const date = button.getAttribute('data-date');
	const detail = button.getAttribute('data-detail');

	// ★ [추가된 로직] 쿼리 처리를 위해 문자열 'R-'을 떼고 숫자만 hidden에 파싱해서 넣기
	const onlyNum = rnum.replace('R-', '');
	document.getElementById('form-report-num').value = onlyNum;

	// 2. 뱃지 클래스 결정 (색상용)
	let badgeClass = 'badge-type-ITEM';
	if (type === '회원') badgeClass = 'badge-type-USER';
	if (type === '게시글') badgeClass = 'badge-type-POST';

	// 3. 우측 DOM에 꽂아 넣기
	document.getElementById('dt-report-num').textContent = rnum;
	document.getElementById('dt-type').innerHTML = `<span class="badge ${badgeClass}">${type}</span>`;
	document.getElementById('dt-target-num').textContent = tnum;
	document.getElementById('dt-reason').textContent = reason;
	document.getElementById('dt-detail').textContent = detail;
	document.getElementById('dt-reporter').textContent = reporter;
	document.getElementById('dt-date').textContent = date;

	// 4. 데이터 다 채운 뒤에 숨겨진 우측 패널을 화면에 나타나게 함!
	document.getElementById('reportDetailArea').style.display = 'block';
}

// X 버튼 클릭 시 우측 패널 다시 숨기기
function closeReportDetail() {
	document.getElementById('reportDetailArea').style.display = 'none';
}

// 리스트 개수 변경 함수
function changeListSize(size) {
	// 현재 주소창의 파라미터들을 싹 다 가져옴
	const urlParams = new URLSearchParams(window.location.search);

	// size 파라미터 변경
	urlParams.set('size', size);

	// 개수를 바꾸면 무조건 1페이지로 돌아가는 게 국룰!
	urlParams.set('pageNum', 1);

	// 주소창 이동시켜서 새로고침!
	window.location.href = window.location.pathname + '?' + urlParams.toString();
}

// [신규 추가] 상태 변경 Ajax 전송 함수
function submitStatusChange() {
	const form = document.getElementById('statusChangeForm');

	// 1. 시큐리티 사용 시 CSRF 토큰 세팅 필요 (에러 방지)
	const csrfToken = document.querySelector('meta[name="_csrf"]')?.getAttribute('content');
	const csrfHeader = document.querySelector('meta[name="_csrf_header"]')?.getAttribute('content');

	// 2. 폼 데이터를 Key-Value 형태로 편하게 뽑아내기
	const formData = new URLSearchParams(new FormData(form));

	// 3. Fetch API를 이용한 비동기 전송
	fetch('/admin/report/updateStatus', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			[csrfHeader]: csrfToken // CSRF 헤더 추가
		},
		body: formData
	})
		.then(response => response.json())
		.then(data => {
			if (data.result === 'success') {
				alert('상태 변경이 완료되었습니다!');
				location.reload(); // 변경 완료 후 목록 갱신을 위해 새로고침
			} else {
				alert('처리에 실패했습니다. 다시 시도해주세요.');
			}
		})
		.catch(error => {
			console.error('Error:', error);
			alert('네트워크 오류가 발생했습니다.');
		});
}
// ==============================================================
// ★ 페이징 버튼 클릭 시 검색 조건 및 보기 개수(size) 유지 로직
// ==============================================================
document.addEventListener('click', function(e) {
	// 1. 클릭된 요소가 페이징 영역 안의 <a> 태그인지 확인
	const targetA = e.target.closest('.pagination a');

	if (targetA) {
		e.preventDefault(); // 기본 링크 이동(파라미터 초기화되는 현상) 강제 차단!

		// 2. PagingUtil이 만든 원래 이동할 주소에서 pageNum 숫자만 쏙 빼오기
		const targetUrl = new URL(targetA.href, window.location.origin);
		const targetPageNum = targetUrl.searchParams.get('pageNum');

		// 3. 현재 브라우저 주소창의 파라미터(size, 검색어, 날짜 등)를 그대로 가져오기
		const currentParams = new URLSearchParams(window.location.search);

		// 4. 기존 파라미터에 pageNum만 방금 클릭한 번호로 교체
		if (targetPageNum) {
			currentParams.set('pageNum', targetPageNum);
		}

		// 5. 합쳐진 완벽한 주소로 페이지 이동!
		window.location.href = window.location.pathname + '?' + currentParams.toString();
	}
});