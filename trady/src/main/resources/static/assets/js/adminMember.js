// 1. 체크박스 값 가져오는 함수
function getCheckedValues() {
    let checkedList = [];
    document.querySelectorAll('.member-checkbox:checked').forEach(el => {
        if(el.value) { // 값이 비어있지 않을 때만!
            checkedList.push(parseInt(el.value));
        }
    });
    return checkedList;
}

// 2. 버튼 클릭 시 실행될 최종 함수
function handleStatusChange(status) {
    const userNums = getCheckedValues(); 

    if (userNums.length === 0) {
        alert("선택된 회원이 없습니다.");
        return;
    }

    // 💡 actionMap 추가 (1: 정상 복구, 2: 정지, 9: 탈퇴)
    const actionMap = { 1: "정상 복구", 2: "정지", 9: "탈퇴" };
    const actionName = actionMap[status];

    if (!confirm(`선택한 회원을 정말로 ${actionName} 처리하시겠습니까?`)) {
        return; 
    }

    const token = document.querySelector("meta[name='_csrf']").getAttribute("content");
    const header = document.querySelector("meta[name='_csrf_header']").getAttribute("content");

    fetch('/admin/updateStatusBatch', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            [header]: token
        },
        body: JSON.stringify({
            'userNums': userNums, // 선택된 회원 번호들
            'status': status      // 1, 2, 또는 9
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert(data.message);
            location.reload(); // 성공하면 새로고침
        } else {
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("통신 중 에러가 발생했습니다.");
    });
}
// 💡 [전체 선택/해제] 기능 추가
document.addEventListener('DOMContentLoaded', function() {
    const selectAllCheckbox = document.getElementById('selectAll');
    
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            // 헤더 체크박스가 체크되었는지 확인
            const isChecked = this.checked;
            
            // 모든 회원 체크박스를 가져와서 상태값 동기화
            document.querySelectorAll('.member-checkbox').forEach(checkbox => {
                checkbox.checked = isChecked;
            });
        });
    }
});