// 이의신청 관리(adminAppealList.html) 스크립트 — 신고 관리(adminReport.js)와 같은 방식

// 상세보기 버튼 클릭 시 우측 패널에 데이터 채우고 띄우기
function showAppealDetail(button) {
	const anum = button.getAttribute('data-anum');
	const status = button.getAttribute('data-status');

	document.getElementById('form-appeal-num').value = anum;
	document.getElementById('dt-sanc-num').textContent = 'S-' + button.getAttribute('data-snum');
	document.getElementById('dt-writer').textContent = button.getAttribute('data-writer');
	document.getElementById('dt-title').textContent = button.getAttribute('data-title');
	document.getElementById('dt-content').textContent = button.getAttribute('data-content');
	document.getElementById('form-reply').value = button.getAttribute('data-reply') || '';

	// 이미 처리된 건이면 기존 결과(1: 제재 유지, 2: 제재 해제)를 선택해 둠
	document.querySelectorAll('#appealStatusForm input[name="status"]').forEach(function(radio) {
		radio.checked = (radio.value === status);
	});

	document.getElementById('appealDetailArea').style.display = 'block';
}

// X 버튼 클릭 시 우측 패널 숨기기
function closeAppealDetail() {
	document.getElementById('appealDetailArea').style.display = 'none';
}

// 목록 개수 변경 (현재 검색 조건 유지)
function changeListSize(size) {
	const urlParams = new URLSearchParams(window.location.search);
	urlParams.set('size', size);
	urlParams.set('pageNum', 1);
	window.location.href = '/admin/objection/list?' + urlParams.toString();
}

// 답변 저장 및 상태 변경 (Ajax)
function submitAppealStatus() {
	const form = document.getElementById('appealStatusForm');

	if (!form.querySelector('input[name="status"]:checked')) {
		alert('제재 유지 또는 제재 해제를 선택해 주세요.');
		return;
	}
	if (!document.getElementById('form-reply').value.trim()) {
		alert('회원에게 보낼 답변을 입력해 주세요.');
		document.getElementById('form-reply').focus();
		return;
	}

	const csrfToken = document.querySelector('meta[name="_csrf"]')?.getAttribute('content');
	const csrfHeader = document.querySelector('meta[name="_csrf_header"]')?.getAttribute('content');

	fetch('/admin/objection/updateStatus', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			[csrfHeader]: csrfToken
		},
		body: new URLSearchParams(new FormData(form))
	})
		.then(response => response.json())
		.then(data => {
			if (data.result === 'success') {
				alert('답변이 저장되었습니다.');
				location.reload();
			} else {
				alert('처리에 실패했습니다. 다시 시도해주세요.');
			}
		})
		.catch(error => {
			console.error('Error:', error);
			alert('네트워크 오류가 발생했습니다.');
		});
}
