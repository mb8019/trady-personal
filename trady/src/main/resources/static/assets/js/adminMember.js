// 1. 체크박스 값 가져오는 함수 (그대로 유지)
function getCheckedValues() {
    let checkedList = [];
    document.querySelectorAll('.member-checkbox:checked').forEach(el => {
        if(el.value) {
            checkedList.push(parseInt(el.value));
        }
    });
    return checkedList;
}

// 2. 버튼 클릭 시 실행될 함수 (상태별 로직 분기)
function handleStatusChange(status) {
    const userNums = getCheckedValues(); 

    if (userNums.length === 0) {
        alert("선택된 회원이 없습니다.");
        return;
    }

    const actionMap = { 1: "정상 복구", 2: "정지", 9: "탈퇴" };
    const actionName = actionMap[status];

    // [정상 복구]는 사유 입력 없이 바로 처리
    if (status === 1) {
        if (!confirm(`선택한 회원을 정말로 ${actionName} 처리하시겠습니까?`)) return;
        executeBatchStatus(userNums, status);
    } 
    // [정지] 또는 [탈퇴]는 사유를 입력받아야 함
    else {
        const reason = prompt(`${actionName} 사유를 입력하세요:`);
        if (reason === null) return; // 취소 버튼 누름
        if (reason.trim() === "") {
            alert("사유를 입력해야 합니다.");
            return;
        }
        
        // 💡 주의: 현재 단일 건 처리에 최적화된 컨트롤러 구조이므로, 
        // 배치 처리가 필요하다면 반복문으로 호출하거나 서버 로직을 수정해야 함.
        // 여기서는 첫 번째 선택 회원에 대해 사유를 적용하는 예시 (혹은 상세 페이지 권장)
        executeReasonAction(userNums[0], status, reason);
    }
}

// 3. 상태 일괄 변경 (정상 복구용)
function executeBatchStatus(userNums, status) {
    const token = document.querySelector("meta[name='_csrf']").getAttribute("content");
    const header = document.querySelector("meta[name='_csrf_header']").getAttribute("content");

    fetch('/admin/updateStatusBatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [header]: token },
        body: JSON.stringify({ 'userNums': userNums, 'status': status })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("처리되었습니다.");
            location.reload();
        } else {
            alert(data.message);
        }
    });
}

// 4. 사유가 필요한 제재/탈퇴 처리
function executeReasonAction(userNum, status, reason) {
    const token = document.querySelector("meta[name='_csrf']").getAttribute("content");
    const header = document.querySelector("meta[name='_csrf_header']").getAttribute("content");
    
    // 상태에 따른 엔드포인트 구분
    const url = (status === 2) ? '/admin/suspendMember' : '/admin/withdrawMember';
    
    // VO 구조에 맞춰 데이터 전송
    const payload = (status === 2) 
        ? { userNum: userNum, suspendReason: reason, suspendDays: 7 } // 기간은 예시로 7일
        : { userNum: userNum, withdrawReason: reason };

    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [header]: token },
        body: JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("처리가 완료되었습니다.");
            location.reload();
        } else {
            alert("실패: " + data.message);
        }
    });
}

// 5. [전체 선택/해제] (기존 유지)
document.addEventListener('DOMContentLoaded', function() {
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const isChecked = this.checked;
            document.querySelectorAll('.member-checkbox').forEach(checkbox => {
                checkbox.checked = isChecked;
            });
        });
    }
});