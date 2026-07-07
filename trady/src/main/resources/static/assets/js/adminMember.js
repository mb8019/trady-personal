document.addEventListener('DOMContentLoaded', function() {
    
    // 1. 대장 체크박스와 쫄병 체크박스들 찾기
    const checkAll = document.getElementById('checkAll');
    const checkItems = document.querySelectorAll('.check-item');

    // 2. 대장 체크박스를 클릭했을 때 이벤트
    if(checkAll) {
        checkAll.addEventListener('change', function() {
            // 대장이 체크되면 쫄병들도 다 체크, 대장이 해제되면 다 해제
            const isChecked = this.checked;
            checkItems.forEach(item => {
                item.checked = isChecked;
            });
        });
    }

    // 3. 쫄병 체크박스들을 각각 클릭했을 때 이벤트
    checkItems.forEach(item => {
        item.addEventListener('change', function() {
            // 현재 화면에 있는 쫄병들 총 개수
            const totalItems = checkItems.length;
            // 현재 체크된 쫄병들 개수
            const checkedItems = document.querySelectorAll('.check-item:checked').length;

            // 쫄병들이 전부 다 체크됐으면 대장도 체크, 하나라도 비었으면 대장 해제
            if(totalItems === checkedItems && totalItems > 0) { 
                checkAll.checked = true;
            } else {
                checkAll.checked = false;
            }
        });
    });
    
});