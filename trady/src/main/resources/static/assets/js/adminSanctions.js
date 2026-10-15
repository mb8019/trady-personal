// 화면에 넣는 글자 이스케이프 (사유 등에 < > 가 있어도 그대로 보이도록)
function esc(v) {
	return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// 1. [이력보기] 버튼 클릭 시 우측 패널(모달) 열기 & 데이터 통신
function openRightPanel(userNum, nickname) {
	// 1-1. 패널 헤더에 선택한 유저 닉네임 꽂아주기
	document.getElementById('panelUserName').textContent = nickname;

	// 1-2. 컨트롤러에 매핑된 주소로 해당 유저의 제재 이력 요청 (Fetch API)
	fetch(`/admin/sanction/history?userNum=${userNum}`)
		.then(response => response.json()) // 백엔드에서 리턴한 List를 JSON으로 파싱
		.then(data => {
			const tbody = document.getElementById('historyTableBody');
			tbody.innerHTML = ''; // 기존에 남아있던 다른 유저의 데이터 싹 비우기

			// 1-3. 이력이 하나도 없을 경우의 예외 처리
			if (!data || data.length === 0) {
				tbody.innerHTML = '<tr><td colspan="5" style="padding: 30px; color: #999;">제재 이력이 존재하지 않습니다.</td></tr>';
			} else {
				// 1-4. 배열(List)로 넘어온 이력 데이터를 반복문으로 돌면서 테이블 행(tr) 만들기
				data.forEach(item => {
					// 기간: 정지만 'N일'(없으면 영구), 정상복구 · 강제탈퇴는 기간이 없으므로 '-'
					const type = item.actionType || '-';
					let periodText = type !== '정지' ? '-'
						: (item.period ? `${item.period}일` : '<span style="color:#901e2e; font-weight:bold;">영구</span>');
					
					// 처리한 관리자 닉네임 (예전 이력은 기록이 없어 '-')
					let adminText = item.adminNickname ? esc(item.adminNickname) : '-';

					// 뱃지 색상 동적 처리 (탈퇴 · 영구 정지는 빨간색, 기간 정지는 주황색, 정상복구는 기본색)
					let badgeClass = type === '정상복구' ? 'badge-success' : (type === '정지' && item.period ? 'badge-warning' : 'badge-danger');

					// 행(tr) HTML 조립
					let tr = `
						<tr>
							<td>${esc(item.createdAt)}</td>
							<td><span class="badge ${badgeClass}">${esc(type)}</span></td>
							<td>${periodText}</td>
							<td style="text-align: left;">${esc(item.reason)}</td>
							<td>${adminText}</td>
						</tr>
					`;
					
					// 완성된 행을 tbody 아래에 쏙쏙 끼워넣기
					tbody.insertAdjacentHTML('beforeend', tr);
				});
			}

			// 1-5. 데이터 세팅이 다 끝나면 숨겨져 있던 패널을 화면에 노출!
			document.getElementById('rightDetailPanel').style.display = 'block';
		})
		.catch(error => {
			console.error('이력 불러오기 에러:', error);
			alert('데이터를 불러오는 중 네트워크 오류가 발생했습니다.');
		});
}

// 2. 우측 패널 X 버튼 클릭 시 닫기
function closeRightPanel() {
	document.getElementById('rightDetailPanel').style.display = 'none';
}

// 3. 리스트 보기 개수 변경 함수
function changeListSize(size) {
	const currentParams = new URLSearchParams(window.location.search);
	currentParams.set('size', size);
	currentParams.set('pageNum', 1); // 갯수 바뀌면 무조건 1페이지로 리셋
	window.location.href = window.location.pathname + '?' + currentParams.toString();
}

// ==============================================================
// ★ 4. 페이징 버튼 클릭 시 검색 조건 및 보기 개수(size) 유지 로직
// ==============================================================
document.addEventListener('click', function(e) {
	const targetA = e.target.closest('.pagination a');

	if (targetA) {
		e.preventDefault(); // 기본 링크 이동 강제 차단

		const targetUrl = new URL(targetA.href, window.location.origin);
		const targetPageNum = targetUrl.searchParams.get('pageNum');
		const currentParams = new URLSearchParams(window.location.search);

		if (targetPageNum) {
			currentParams.set('pageNum', targetPageNum);
		}

		window.location.href = window.location.pathname + '?' + currentParams.toString();
	}
});