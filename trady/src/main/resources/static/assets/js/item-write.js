const form = document.querySelector("#writeForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const item = {
        sellerNum: loginUserNum,
        cateNum: document.querySelector("#cateNum").value,
        title: document.querySelector("#title").value,
        content: document.querySelector("#content").value,
        price: document.querySelector("#price").value,
        region: document.querySelector("#region").value
    };

    const response = await fetch("/api/items",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(item)
    });
 
    if(response.ok){
        alert("상품이 등록되었습니다.");
        location.href="/item-list.html";
    }else{
        alert("등록 실패");
    }

});