// 1. 우측 이력 패널 열기 + Ajax 데이터 바인딩
function openRightPanel(userNum, nickname) {
	// 패널 헤더에 선택한 유저 닉네임 꽂기
	document.getElementById('panelUserName').textContent = nickname;

	// 컨트롤러에 매핑된 @ResponseBody 주소로 요청
	fetch(`/admin/sanction/history?userNum=${userNum}`)
		.then(response => response.json())
		.then(data => {
			const tbody = document.getElementById('historyTableBody');
			tbody.innerHTML = ''; // 기존에 쌓여있던 데이터 초기화

			if (data.length === 0) {
				tbody.innerHTML = '<tr><td colspan="5" style="padding:20px; color:#999;">제재 이력이 존재하지 않습니다.</td></tr>';
			} else {
				// 백엔드에서 넘어온 List<AdminSanctionVO> 배열 순회
				data.forEach(item => {
					// period가 null이면 영구, 있으면 숫자일 처리
					let periodText = item.period ? `${item.period}일` : '<span style="color:#901e2e; font-weight:bold;">영구</span>';
					// 처리자가 없으면 시스템 자동 처리로 방어
					let adminText = item.adminNickname ? item.adminNickname : '시스템';

					let tr = `
                        <tr>
                            <td>${item.createdAt}</td>
                            <td><span class="badge">${item.actionType}</span></td>
                            <td>${periodText}</td>
                            <td style="text-align:left;">${item.reason}</td>
                            <td>${adminText}</td>
                        </tr>
                    `;
					tbody.insertAdjacentHTML('beforeend', tr);
				});
			}
			// display: block으로 패널 화면에 노출
			document.getElementById('rightDetailPanel').style.display = 'block';
		})
		.catch(error => {
			console.error('제재 이력 긁어오기 실패:', error);
			alert('이력 데이터를 가져오는 중 오류가 발생했습니다.');
		});
}

// 2. 우측 이력 패널 닫기
function closeRightPanel() {
	document.getElementById('rightDetailPanel').style.display = 'none';
}

// 3. 보기 개수 변경 함수
function changeListSize(size) {
	const currentParams = new URLSearchParams(window.location.search);
	currentParams.set('size', size);
	currentParams.set('pageNum', 1); // 개수 바꾸면 1페이지로 리셋
	window.location.href = window.location.pathname + '?' + currentParams.toString();
}