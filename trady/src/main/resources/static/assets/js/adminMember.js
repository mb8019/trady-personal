// ==========================================
// ★ 추가: 빠른 선택 버튼 클릭 시 입력창에 숫자 꽂아주는 전역 함수
// ==========================================
function setDays(days) {
	const suspendDaysInput = document.getElementById('suspendDays');
	if (suspendDaysInput) {
		suspendDaysInput.value = days;
	}
}

document.addEventListener('DOMContentLoaded', function() {

	// 1. 전체 선택 및 개별 체크박스 제어 로직
	const checkAll = document.getElementById('checkAll');
	const checkItems = document.querySelectorAll('.check-item');

	if (checkAll) {
		checkAll.addEventListener('change', function() {
			const isChecked = this.checked;
			checkItems.forEach(item => {
				item.checked = isChecked;
			});
		});
	}

	checkItems.forEach(item => {
		item.addEventListener('change', function() {
			const totalItems = checkItems.length;
			const checkedItems = document.querySelectorAll('.check-item:checked').length;

			if (totalItems === checkedItems && totalItems > 0) {
				checkAll.checked = true;
			} else {
				checkAll.checked = false;
			}
		});
	});

	// 2. 선택 회원 상태 변경 (모달창 동작 로직)
	const btnBlock = document.querySelector('.btn-gray');
	const btnWithdraw = document.querySelector('.btn-danger');
	const btnRestore = document.querySelector('.btn-success');

	const modal = document.getElementById('statusModal');
	const modalTitle = document.getElementById('modalTitle');
	const modalDesc = document.getElementById('modalDesc');
	const reasonInput = document.getElementById('actionReason');
	const suspendArea = document.getElementById('suspendArea');
	const suspendDaysInput = document.getElementById('suspendDays');
	const btnModalCancel = document.getElementById('btnModalCancel');
	const btnModalSubmit = document.getElementById('btnModalSubmit');

	let pendingStatus = null;
	let pendingStatusName = null;
	let pendingUserNums = [];

	function openModal(status, statusName) {
		const checkedBoxes = document.querySelectorAll('.check-item:checked');
		if (checkedBoxes.length === 0) {
			alert('선택된 회원이 없습니다.');
			return;
		}

		pendingUserNums = [];
		checkedBoxes.forEach(box => pendingUserNums.push(parseInt(box.value)));

		pendingStatus = status;
		pendingStatusName = statusName;

		modalTitle.innerText = `${statusName} 처리`;
		modalDesc.innerText = `선택하신 ${pendingUserNums.length}명의 회원을 ${statusName} 처리하시겠습니까?`;
		reasonInput.value = '';

		if (status === 2) {
			if (suspendArea) {
				suspendArea.style.display = 'block';
				suspendDaysInput.value = '';
			}
		} else {
			if (suspendArea) {
				suspendArea.style.display = 'none';
			}
		}
		modal.style.display = 'flex';
	}

	if (btnModalCancel) {
		btnModalCancel.addEventListener('click', () => {
			modal.style.display = 'none';
		});
	}

	if (btnModalSubmit) {
		btnModalSubmit.addEventListener('click', () => {
			const reason = reasonInput.value.trim();
			if (reason === "") {
				alert('처리 사유를 반드시 입력해주세요!');
				reasonInput.focus();
				return;
			}

			let suspendDays = 0;
			if (pendingStatus === 2 && suspendDaysInput) {
				suspendDays = suspendDaysInput.value;
				if (suspendDays === "" || parseInt(suspendDays) <= 0) {
					alert("정지 기간을 올바른 숫자(1 이상)로 입력해주세요!");
					suspendDaysInput.focus();
					return;
				}
			}

			const params = new URLSearchParams();
			pendingUserNums.forEach(num => params.append('userNums', num));
			params.append('status', pendingStatus);
			params.append('reason', reason);
			params.append('suspendDays', suspendDays);

			modal.style.display = 'none';

			const csrfToken = document.querySelector('meta[name="_csrf"]').getAttribute('content');
			const csrfHeader = document.querySelector('meta[name="_csrf_header"]').getAttribute('content');

			fetch('/admin/member/updateStatus', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
					[csrfHeader]: csrfToken
				},
				body: params
			})
				.then(response => {
					if (response.ok) return response.json();
					throw new Error('서버 통신에 실패했습니다.');
				})
				.then(data => {
					if (data.success) {
						alert(`${pendingStatusName} 처리가 완료되었습니다.`);
						location.reload();
					} else {
						alert('처리 실패: ' + data.message);
					}
				})
				.catch(error => {
					console.error('오류 상세:', error);
					alert('요청을 처리하는 중 오류가 발생했습니다.');
				});
		});
	}

	if (btnBlock) btnBlock.addEventListener('click', () => openModal(2, '정지'));
	if (btnWithdraw) btnWithdraw.addEventListener('click', () => openModal(9, '강제 탈퇴'));
	if (btnRestore) btnRestore.addEventListener('click', () => openModal(1, '정상 복구'));

}); // <--- DOMContentLoaded 끝!

// ★ 아래에 추가
function changeListSize(size) {
	const url = new URL(window.location.href);
	url.searchParams.set('size', size);
	url.searchParams.set('page', 1);
	window.location.href = url.toString();
} // <--- 이 중괄호가 빠져있었어!

// ==========================================
// ★ 제재 이력 모달창 열기 및 데이터 Fetch 로직
// ==========================================
function openSanctionModal(userNum, nickname) {
	const modal = document.getElementById('sanctionHistoryModal');
	const tbody = document.getElementById('sanctionTableBody');
	const nameSpan = document.getElementById('shModalUserName');

	// 모달창 제목에 닉네임 세팅
	nameSpan.innerText = nickname;
	// 이전 데이터 찌꺼기 초기화 (로딩 표시)
	tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">데이터를 불러오는 중...</td></tr>';

	// 모달 띄우기
	modal.style.display = 'flex';

	// 서버로 데이터 요청 (AJAX)
	fetch('/admin/member/sanctions?userNum=' + userNum)
		.then(response => {
			if (!response.ok) throw new Error('네트워크 응답이 좋지 않습니다.');
			return response.json();
		})
		.then(data => {
			tbody.innerHTML = ''; // 로딩 메시지 삭제

			if (data.length === 0) {
				tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">제재 이력이 없습니다.</td></tr>';
				return;
			}

			// 받아온 JSON 데이터를 돌면서 HTML 행(<tr>) 만들기
			data.forEach(item => {
				const tr = document.createElement('tr');

				// 서버(AdminSanctionVO)는 구분을 actionType, 정지 일수를 period 로 보냄
				const type = item.actionType || '-';
				// 정지 기간 표시 로직 (정지일 때만 일수 표시, 아니면 '-')
				let daysTxt = (type === '정지' && item.period != null) ? `${item.period}일` : '-';
				// 영구 정지(9999 등) 처리 센스
				if (item.period >= 9999) daysTxt = '영구';
				const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

				tr.innerHTML = `
                    <td>${esc(item.createdAt)}</td>
                    <td><span class="status-badge status-${type === '정상복구' ? '1' : (type === '정지' ? '2' : '9')}">${esc(type)}</span></td>
                    <td>${daysTxt}</td>
                    <td style="text-align:left; padding-left:10px;">${esc(item.reason || '사유 없음')}</td>
                `;
				tbody.appendChild(tr);
			});
		})
		.catch(error => {
			console.error('Fetch 에러:', error);
			tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:red;">데이터를 불러오는데 실패했습니다.</td></tr>';
		});
}

// 모달 닫기 함수
function closeSanctionModal() {
	document.getElementById('sanctionHistoryModal').style.display = 'none';
}