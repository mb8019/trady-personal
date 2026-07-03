// 1. 체크박스 값 가져오는 함수 (네가 만든 거)
function getCheckedValues() {
    let checkedList = [];
    document.querySelectorAll('.member-checkbox:checked').forEach(el => {
        checkedList.push(parseInt(el.value)); 
    });
    return checkedList;
}

// 2. 버튼 클릭 시 실행될 최종 함수
function handleStatusChange(status) {
    const userNums = getCheckedValues(); // 1번 함수 호출

    if (userNums.length === 0) {
        alert("선택된 회원이 없어!");
        return;
    }

    if (!confirm("정말로 상태를 변경하시겠습니까?")) return;

    const token = document.querySelector("meta[name='_csrf']").getAttribute("content");
    const header = document.querySelector("meta[name='_csrf_header']").getAttribute("content");

    fetch('/admin/updateStatusBatch', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            [header]: token
        },
        body: JSON.stringify({
            'userNums': userNums, // 여기서 추출한 배열 사용
            'status': status      // 파라미터로 받은 상태값
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert(data.message);
            location.reload();
        } else {
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("통신 중 에러가 발생했어.");
    });
}