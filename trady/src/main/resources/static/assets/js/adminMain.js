// 1. 자바스크립트 파일이 HTML에 정상적으로 연결(Link)되었는지 확인하기 위한 테스트 로그입니다.
console.log("✅ 1. adminMain.js 파일 로드 성공!");

// 2. 'DOMContentLoaded': HTML 문서의 로딩과 파싱(구조화)이 모두 완료된 직후에 내부 코드를 실행하라는 이벤트입니다.
// 캔버스(Canvas) 같은 HTML 요소가 화면에 그려지기도 전에 JS가 먼저 실행되어 요소를 찾지 못하는 에러를 방지합니다.
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ 2. DOMContentLoaded 이벤트 발생 (HTML 렌더링 완료)!");

    // 3. 서버(Thymeleaf 인라인 스크립트)에서 전역 객체인 window에 미리 세팅해 둔 통계 데이터를 가져옵니다.
    // || [] : 혹시라도 서버 오류로 인해 데이터를 받아오지 못했을 때(null 또는 undefined), 
    // 화면 전체가 멈추는 것을 방지하기 위해 기본값으로 '빈 배열'을 넣어주는 안전 장치(방어 코드)입니다.
    const stats = window.serverCategoryStats || [];
    console.log("📊 3. 서버에서 넘어온 데이터 확인:", stats);

    // 4. 차트를 그릴 대상이 되는 HTML의 <canvas> 요소를 id값('categoryChart')으로 찾아옵니다.
    const canvas = document.getElementById('categoryChart');
    
    // [예외 처리 1] 캔버스 요소를 찾지 못한 경우 (HTML에 해당 id가 지워졌거나 오타가 났을 때)
    // 브라우저 콘솔에 에러 메시지를 출력하고, 불필요한 연산을 막기 위해 함수를 즉시 종료(return)합니다.
    if (!canvas) {
        console.error("❌ 에러: id가 'categoryChart'인 캔버스를 찾을 수 없습니다.");
        return; 
    }

    // [예외 처리 2] 서버에서 넘어온 데이터가 0개인 경우 (아직 등록된 카테고리나 상품이 없을 때)
    // 빈 차트를 그리는 대신 경고 메시지를 남기고 작업을 안전하게 취소합니다.
    if (stats.length === 0) {
        console.warn("⚠️ 경고: 통계 데이터가 비어 있어서 차트를 그리지 않습니다.");
        return; 
    }

    console.log("✅ 4. 차트 그리기 시작!");

    // 5. 서버 데이터(stats) 가공하기
    // map() 함수를 사용하여 복잡한 배열을 순회하며, 차트를 그리는 데 딱 필요한 이름(X축)과 개수(Y축)만 추출합니다.
    // (서버 설정에 따라 키값이 대문자로 올 수도, 소문자로 올 수도 있으므로 양쪽을 모두 대비해 둔 세심한 코드입니다.)
    const labels = stats.map(item => item.NAME || item.name);
    const counts = stats.map(item => item.CNT || item.cnt);

    // 6. 찾은 캔버스 요소에 2D 그래픽 렌더링 컨텍스트(차트를 그릴 수 있는 붓과 도화지 환경)를 생성합니다.
    const ctx = canvas.getContext('2d');
    
    // 7. Chart.js 라이브러리를 호출하여 본격적으로 통계 차트를 화면에 생성합니다.
    new Chart(ctx, {
        type: 'bar', // 차트의 형태를 '막대그래프(Bar Chart)'로 지정합니다.
        data: {
            labels: labels, // X축 하단에 표시될 항목 이름들 (예: 전자기기, 의류, 도서 등)
            datasets: [{
                label: '상품 개수', // 마우스 오버 시 표시되는 툴팁의 제목
                data: counts,     // 실제 막대그래프의 높이를 결정하는 숫자 데이터
                backgroundColor: 'rgba(128, 0, 32, 0.7)', // 막대의 배경 색상 (버건디 색상, 70% 투명도)
                borderColor: 'rgba(128, 0, 32, 1)',       // 막대의 테두리 색상 (버건디 색상, 100% 불투명도)
                borderWidth: 1                            // 막대의 테두리 두께
            }]
        },
        options: {
            responsive: true, // 사용자의 브라우저 창 크기 변화에 맞춰 차트 크기도 유연하게 줄어들거나 커지게 설정합니다.
            
            // 💡 플러그인 및 디자인 상세 설정
            plugins: {
                legend: { 
                    display: false // 차트 상단에 표시되는 범례('상품 개수'라는 네모 박스)를 숨겨서 디자인을 깔끔하게 유지합니다.
                }
            },
            scales: {
                y: { 
                    display: false, // 🎯 핵심 디자인 요소: Y축의 숫자(눈금)와 가로 가이드라인 선을 전부 지워버립니다.
                    beginAtZero: true // 막대그래프가 공중에 붕 뜨지 않고, 항상 0 바닥에서부터 시작되도록 강제합니다.
                },
                x: {
                    grid: {
                        display: false // X축의 세로 방향 가이드라인 선도 숨겨서, 배경이 없는 아주 심플한 차트를 완성합니다.
                    }
                }
            }
        }
    });
});