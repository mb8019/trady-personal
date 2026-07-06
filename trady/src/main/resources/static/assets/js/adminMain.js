console.log("✅ adminMain.js 파일 로드 성공!");

document.addEventListener('DOMContentLoaded', function() {
    const stats = window.serverCategoryStats || [];

    const canvas = document.getElementById('categoryChart');
    
    if (!canvas) {
        console.error("❌ 에러: id가 'categoryChart'인 캔버스를 찾을 수 없습니다.");
        return; 
    }

    if (stats.length === 0) {
        console.warn("⚠️ 경고: 통계 데이터가 비어 있어서 차트를 그리지 않습니다.");
        return; 
    }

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
            plugins: {
                legend: { 
                    display: false
                }
            },
            scales: {
                y: { 
                    display: false,
                    beginAtZero: true
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
});