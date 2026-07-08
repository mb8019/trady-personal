// ==========================================
// ★ 추가: 빠른 선택 버튼 클릭 시 입력창에 숫자 꽂아주는 전역 함수
// HTML의 onclick 속성에서 호출하므로 DOMContentLoaded 바깥에 둬야 함!
// ==========================================
function setDays(days) {
	const suspendDaysInput = document.getElementById('suspendDays');
	if (suspendDaysInput) {
		suspendDaysInput.value = days;
	}
}

document.addEventListener('DOMContentLoaded', function() {

	// ==========================================
	// 1. 전체 선택 및 개별 체크박스 제어 로직 (기존 그대로 유지)
	// ==========================================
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

	// ==========================================
	// 2. 선택 회원 상태 변경 (모달창 동작 로직)
	// ==========================================
	const btnBlock = document.querySelector('.btn-gray');
	const btnWithdraw = document.querySelector('.btn-danger');
	const btnRestore = document.querySelector('.btn-success'); 

	// 모달창 관련 DOM 요소 할당
	const modal = document.getElementById('statusModal');
	const modalTitle = document.getElementById('modalTitle');
	const modalDesc = document.getElementById('modalDesc');
	const reasonInput = document.getElementById('actionReason');
	
	// ★ 수정: 영역(Area) 전체를 제어하기 위해 변수 추가
	const suspendArea = document.getElementById('suspendArea'); 
	const suspendDaysInput = document.getElementById('suspendDays'); 
	
	const btnModalCancel = document.getElementById('btnModalCancel');
	const btnModalSubmit = document.getElementById('btnModalSubmit');

	// 상태 임시 저장 변수 선언
	let pendingStatus = null;
	let pendingStatusName = null;
	let pendingUserNums = [];

	// 모달창 열기 함수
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

		// ★ 수정됨: 상태가 2(정지)일 때 묶음 영역(suspendArea) 전체를 보여주기
		if (status === 2) {
			if(suspendArea) {
				suspendArea.style.display = 'block';
				suspendDaysInput.value = ''; // 켤 때마다 입력창 초기화
			}
		} else {
			if(suspendArea) {
				suspendArea.style.display = 'none';
			}
		}

		modal.style.display = 'flex'; 
	}

	// 취소 버튼 클릭 시 모달창 닫기
	if (btnModalCancel) {
		btnModalCancel.addEventListener('click', () => {
			modal.style.display = 'none';
		});
	}

	// [확인 버튼 클릭] -> 서버로 Fetch 전송!
	if (btnModalSubmit) {
		btnModalSubmit.addEventListener('click', () => {
			
			// 사유 필수 입력 검사
			const reason = reasonInput.value.trim();
			if (reason === "") {
				alert('처리 사유를 반드시 입력해주세요!');
				reasonInput.focus();
				return; 
			}

			// 정지(2) 처리일 때 정지 기간 필수 입력 검사
			let suspendDays = 0;
			if (pendingStatus === 2 && suspendDaysInput) {
				suspendDays = suspendDaysInput.value;
				if (suspendDays === "" || parseInt(suspendDays) <= 0) {
					alert("정지 기간을 올바른 숫자(1 이상)로 입력해주세요!");
					suspendDaysInput.focus();
					return; 
				}
			}

			// 검사를 모두 통과했으면 파라미터 세팅
			const params = new URLSearchParams();
			pendingUserNums.forEach(num => params.append('userNums', num));
			params.append('status', pendingStatus);
			params.append('reason', reason); 
			params.append('suspendDays', suspendDays); 

			modal.style.display = 'none';

			// CSRF 토큰 세팅
			const csrfToken = document.querySelector('meta[name="_csrf"]').getAttribute('content');
			const csrfHeader = document.querySelector('meta[name="_csrf_header"]').getAttribute('content');

			// fetch 요청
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

	// 버튼 이벤트 리스너 등록
	if (btnBlock) btnBlock.addEventListener('click', () => openModal(2, '정지'));
	if (btnWithdraw) btnWithdraw.addEventListener('click', () => openModal(9, '강제 탈퇴'));
	if (btnRestore) btnRestore.addEventListener('click', () => openModal(1, '정상 복구'));

});