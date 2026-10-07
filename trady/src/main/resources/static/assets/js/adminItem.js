// CSRF 토큰 세팅 (POST 요청 시 필수)
const csrfToken = document.querySelector("meta[name='_csrf']")?.getAttribute("content");
const csrfHeader = document.querySelector("meta[name='_csrf_header']")?.getAttribute("content");

// 1. 리스트 개수 변경 함수
function changeListSize(size) {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set('size', size);
    urlParams.set('pageNum', '1'); // 사이즈 바꾸면 1페이지로 리셋
    window.location.href = window.location.pathname + '?' + urlParams.toString();
}

// 2. 우측 상세 패널 닫기
function closeItemDetail() {
    document.getElementById('itemDetailPanel').style.display = 'none';
}

// 3. 상품 상세 정보 비동기 로드 (R)
function loadItemDetail(itemNum) {
    fetch(`/admin/item/detailAjax?itemNum=${itemNum}`)
        .then(response => response.json())
        .then(data => {
            if (data.result === 'success') {
                const item = data.item;
                
                // 데이터 바인딩
                document.getElementById('dt-itemNum').value = item.itemNum;
                document.getElementById('dt-num').textContent = item.itemNum;
                document.getElementById('dt-seller').textContent = `${item.sellerNickname} (${item.sellerId})`;
                document.getElementById('dt-title').textContent = item.title;
                document.getElementById('dt-price').textContent = item.price.toLocaleString() + '원';
                document.getElementById('dt-counts').textContent = `조회 ${item.viewCount} / 찜 ${item.wishCount}`;
                document.getElementById('dt-created').textContent = item.createdAt;
                
                // 본문 텍스트 (판매자가 쓴 글이므로 HTML 특수문자는 글자로 바꾼 뒤 줄바꿈 처리)
                const esc = s => s.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
                document.getElementById('dt-content').innerHTML = item.content ? esc(item.content).replace(/\n/g, '<br>') : '내용 없음';
                
                // 상태 텍스트 변환 (DB 제약조건 0, 1, 2 기준)
                let statusText = '';
                if(item.isDeleted === 0) statusText = '정상 판매 중';
                else if(item.isDeleted === 1) statusText = '임시 숨김 처리됨';
                else if(item.isDeleted === 2) statusText = '관리자에 의해 삭제됨';
                
                document.getElementById('dt-status').textContent = statusText;

                // 패널 열기
                document.getElementById('itemDetailPanel').style.display = 'flex';
            } else {
                alert('상품 정보를 불러오는데 실패했습니다.');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('서버 통신 오류가 발생했습니다.');
        });
}

// 4. 상품 상태 변경 (임시 숨김, 강제 삭제) (U)
function updateItemStatus(isDeletedValue) {
    const itemNum = document.getElementById('dt-itemNum').value;
    if(!itemNum) {
        alert('상품이 선택되지 않았습니다.');
        return;
    }

    let confirmMsg = '';
    if(isDeletedValue === 1) confirmMsg = '해당 상품을 리스트에서 임시 숨김 처리하시겠습니까?';
    else if(isDeletedValue === 2) confirmMsg = '해당 상품을 강제 삭제 처리하시겠습니까?\n(사용자에게 노출되지 않습니다)';
    else if(isDeletedValue === 0) confirmMsg = '해당 상품을 다시 정상 상태로 복구하시겠습니까?';

    if(!confirm(confirmMsg)) return;

    // 폼 데이터 생성
    const formData = new URLSearchParams();
    formData.append('itemNum', itemNum);
    formData.append('isDeleted', isDeletedValue);

    // Fetch POST 요청
    fetch('/admin/item/updateStatus', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            [csrfHeader]: csrfToken
        },
        body: formData.toString()
    })
    .then(response => response.json())
    .then(data => {
        if (data.result === 'success') {
            alert('상품 상태가 성공적으로 변경되었습니다.');
            location.reload(); // 새로고침하여 리스트 갱신
        } else {
            alert('상태 변경 처리에 실패했습니다.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('서버 통신 오류가 발생했습니다.');
    });
}

// 5. 현재 활성화된 필터 탭에 색칠해주는 스크립트
document.addEventListener("DOMContentLoaded", function() {
    const activeStatus = new URLSearchParams(window.location.search).get('isDeleted') || '';
    const statusLinks = document.querySelectorAll('.btn-status');
    
    statusLinks.forEach(link => {
        const hrefStatus = new URL(link.href).searchParams.get('isDeleted') || '';
        if(activeStatus === hrefStatus) {
            link.style.backgroundColor = '#901e2e';
            link.style.borderColor = '#901e2e';
            link.style.color = '#fff';
            link.style.fontWeight = 'bold';
        }
    });
});