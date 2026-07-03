// 1. JS 파일이 제대로 연결됐는지 확인
console.log("✅ 1. adminMain.js 파일 로드 성공!");

document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ 2. DOMContentLoaded 이벤트 발생 (HTML 렌더링 완료)!");

    // HTML에서 세팅한 변수 가져오기
    const stats = window.serverCategoryStats || [];
    console.log("📊 3. 서버에서 넘어온 데이터 확인:", stats);

    const canvas = document.getElementById('categoryChart');
    
    // 캔버스 태그를 못 찾았을 때
    if (!canvas) {
        console.error("❌ 에러: id가 'categoryChart'인 캔버스를 찾을 수 없어!");
        return; 
    }

    // 데이터가 비어있을 때
    if (stats.length === 0) {
        console.warn("⚠️ 경고: 통계 데이터가 비어 있어서 차트를 그리지 않음!");
        return; 
    }

    console.log("✅ 4. 차트 그리기 시작!");

    const labels = stats.map(item => item.NAME || item.name);
    const counts = stats.map(item => item.CNT || item.cnt);

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar', 
        data: {
            labels: labels,
            datasets: [{
                label: '상품 개수',
                data: counts,
                backgroundColor: 'rgba(128, 0, 32, 0.7)', 
                borderColor: 'rgba(128, 0, 32, 1)', 
                borderWidth: 1
            }]
        },
		options: {
		            responsive: true,
		            // 💡 상단의 '상품 개수' 범례도 지우고 싶다면 이거 활성화 (디자인이 더 깔끔해짐)
		            plugins: {
		                legend: { display: false }
		            },
		            scales: {
		                y: { 
		                    display: false, // 🎯 핵심: Y축 숫자와 가이드라인을 완전히 숨김!
		                    beginAtZero: true
		                },
		                x: {
		                    grid: {
		                        display: false // (선택) X축 세로선도 지워서 더 깔끔하게 만듦
		                    }
		                }
		            }
		        }
    });
});