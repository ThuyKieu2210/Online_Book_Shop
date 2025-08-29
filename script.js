const addressbtn = document.getElementById('address-form'); // Chọn phần tử bằng id
const addressclose = document.getElementById('address-close'); // Chọn phần tử bằng id


addressbtn.addEventListener("click", function(){
    document.querySelector('.address-form').style.display = "flex";
});

addressclose.addEventListener("click", function(){
    document.querySelector('.address-form').style.display = "none";
});

// --------------------------------------LOGIN_-----------------------------
const dangnhap = document.querySelector(".dangnhap");
const dangky = document.querySelector(".dangky");

if(dangnhap){
    dangnhap.addEventListener("click", function(){
        document.querySelector(".login-form-view-DK").style.display = "none";
        document.querySelector(".login-form-view-DN").style.display = "block";
    });
}

if(dangky){
    dangky.addEventListener("click", function(){
        document.querySelector(".login-form-view-DK").style.display = "block";
        document.querySelector(".login-form-view-DN").style.display = "none";
    });
}
const login = document.getElementById('login-form');
const loginclose = document.getElementById('login-close');
login.addEventListener("click", function(event){
    event.preventDefault(); // Ngăn chặn hành vi mặc định của sự kiện click
    document.querySelector('.login-form').style.display = "flex";
});
loginclose.addEventListener("click", function(){
    document.querySelector('.login-form').style.display = "none";
});

// 

const rightbtn = document.querySelector('.fa-angle-right'); 
const leftbtn = document.querySelector('.fa-angle-left'); 
let index =0;
const imgNum = document.querySelectorAll('.slider-content-right-top img');

rightbtn.addEventListener("click", function(){
    index= index+1;
    if(index >imgNum.length -1){
        index=0;
    }
    document.querySelector('.slider-content-right-top').style.right = index*100+"%";
});

leftbtn.addEventListener("click", function(){
    index= index-1;
    if(index <= 0){
        index=imgNum.length-1;
    }
    document.querySelector('.slider-content-right-top').style.right = index*100+"%";
});
//slider 1----------------------------------------------------------------
const imgtruot = document.querySelectorAll('.slider-content-right-bottom li');
imgtruot.forEach(function(image,index){
    image.addEventListener("click", function(){
        removeact();
        document.querySelector('.slider-content-right-top').style.right = index *100+"%";
        
        image.classList.add('active');
    })
})
function removeact(){
    let imgact = document.querySelector('.active');
    imgact.classList.remove('active');
}
// slide2--------------------------------------------------

function imgauto(){
    index = index + 1;
    if(index > imgNum.length - 1){
        index = 0;
    }    
    removeact();
    document.querySelector('.slider-content-right-top').style.right = index * 100 + "%";
    imgtruot[index].classList.add('active');
}
setInterval(imgauto,3000);

// ---------------------------slider product---------------------------------

const rightbtntwo = document.querySelector('.fa-angle-right-two'); 
const leftbtntwo = document.querySelector('.fa-angle-left-two'); 
let index2 = 0;
const imgNumtwo = document.querySelectorAll('.slider-product-one-content-items');

rightbtntwo.addEventListener("click", function(){
    index2 = index2 + 1;
    if(index2 >= imgNumtwo.length){
        index2 = 0;
    }
    document.querySelector('.slider-product-one-content-items-content').style.right = index2 * 100 + "%";
});

leftbtntwo.addEventListener("click", function(){
    index2 = index2 - 1;
    if(index2 < 0){
        index2 = imgNumtwo.length - 1;
    }
    document.querySelector('.slider-product-one-content-items-content').style.right = index2 * 100 + "%";
});

// -----------------------------------------Sach kinh te -----------------------------

const rightbtnkt = document.querySelector('.fa-angle-right-kt'); 
const leftbtnkt = document.querySelector('.fa-angle-left-kt'); 
let index3 = 0;
const imgNumkt = document.querySelectorAll('.slider-product-one-content-items-kt');

rightbtnkt.addEventListener("click", function(){
    index3 = index3 + 1;
    if(index3 >= imgNumkt.length){
        index3 = 0;
    }
    document.querySelector('.slider-product-one-content-items-content-kt').style.right = index3 * 100 + "%";
});

leftbtnkt.addEventListener("click", function(){
    index3 = index3 - 1;
    if(index3 < 0){
        index3 = imgNumkt.length - 1;
    }
    document.querySelector('.slider-product-one-content-items-content-kt').style.right = index3 * 100 + "%";
});

// -----------------------------------------Sach van hoc -----------------------------

const rightbtnvh = document.querySelector('.fa-angle-right-vh'); 
const leftbtnvh = document.querySelector('.fa-angle-left-vh'); 
let index4 = 0;
const imgNumvh = document.querySelectorAll('.slider-product-one-content-items-vh');

rightbtnvh.addEventListener("click", function(){
    index4 = index4 + 1;
    if(index4 >= imgNumvh.length){
        index4 = 0;
    }
    document.querySelector('.slider-product-one-content-items-content-vh').style.right = index4 * 100 + "%";
});

leftbtnvh.addEventListener("click", function(){
    index4 = index4 - 1;
    if(index4 < 0){
        index4 = imgNumvh.length - 1;
    }
    document.querySelector('.slider-product-one-content-items-content-vh').style.right = index4 * 100 + "%";
});

// -----------------------------------------Sach kinh te -----------------------------

const rightbtnpt = document.querySelector('.fa-angle-right-pt'); 
const leftbtnpt = document.querySelector('.fa-angle-left-pt'); 
let index5 = 0;
const imgNumpt = document.querySelectorAll('.slider-product-one-content-items-pt');

rightbtnpt.addEventListener("click", function(){
    index5 = index5 + 1;
    if(index5 >= imgNumpt.length){
        index5 = 0;
    }
    document.querySelector('.slider-product-one-content-items-content-pt').style.right = index5 * 100 + "%";
});

leftbtnpt.addEventListener("click", function(){
    index5 = index5 - 1;
    if(index5 < 0){
        index5 = imgNumpt.length - 1;
    }
    document.querySelector('.slider-product-one-content-items-content-pt').style.right = index5 * 100 + "%";
});



// ------------------------------Trang sản phẩm-------------------------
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
// ------------------------------Chuyển trang ------------------------------
document.addEventListener("DOMContentLoaded", function() {
    const productItems = document.querySelectorAll(".product-gallery-one-content-product-item");

    productItems.forEach(function(item) {
        const image = item.querySelector("img"); 

        image.addEventListener("click", function() {
            const productURL = "product.html";
            
            window.location.href = productURL; 
            
        });
    });
});

// ----------------------------- Chuyển trang Sách Kinh Tế ------------------------
document.addEventListener("DOMContentLoaded", function() {
    const productItems = document.querySelectorAll(".slider-product-one-content-item-kt");

    productItems.forEach(function(item) {
        const image = item.querySelector("img"); 

        image.addEventListener("click", function() {
            const productURL = "product.html";
            
            window.location.href = productURL; 
            
        });
    });
});
//------------------------------Đặt hàng--------------------------------------
    


