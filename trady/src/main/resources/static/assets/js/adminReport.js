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

	// ★ 핵심: 데이터 다 채운 뒤에 숨겨진 우측 패널을 화면에 나타나게 함!
	document.getElementById('reportDetailArea').style.display = 'block';
}

// X 버튼 클릭 시 우측 패널 다시 숨기기
function closeReportDetail() {
	document.getElementById('reportDetailArea').style.display = 'none';
}