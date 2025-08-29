const bigImg = document.querySelector(".product-content-left-big-img img");
const smallImg = document.querySelectorAll(".product-content-left-small-img img");

smallImg.forEach(function(imgItem) {
    imgItem.addEventListener("click", function() {
        bigImg.src = imgItem.src; // Sửa thành imgItem.src
    });
});

const gioithieu = document.querySelector(".gioithieu");
const chitiet = document.querySelector(".chitiet");
if(gioithieu){
    gioithieu.addEventListener("click", function(){
        document.querySelector(".product-content-right-bottom-content-thongtin").style.display = "none";
        document.querySelector(".product-content-right-bottom-content-gioithieu").style.display = "block";
    });
}

if(chitiet){
    chitiet.addEventListener("click", function(){
        document.querySelector(".product-content-right-bottom-content-thongtin").style.display = "block";
        document.querySelector(".product-content-right-bottom-content-gioithieu").style.display = "none";
    });
}

const button = document.querySelector(".product-content-right-bottom-top");

if(button){
    button.addEventListener("click", function(){
        document.querySelector(".product-content-right-bottom-content-big").classList.toggle("activeB");
    });
}