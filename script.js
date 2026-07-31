var sidenavbar = document.querySelector(".side-navbar")

function showmenu(){
    sidenavbar.style.left="0"

}
function closemenu(){
    sidenavbar.style.left="-50%"
}
var btn = document.querySelectorAll(".btnshop")

for(var i = 0; i < btn.length; i++){
    btn[i].addEventListener("click", function(){
        alert("Congratulations your order is placed!!")
    })
}

var firstbtn = document.querySelector(".header-btn")

firstbtn.addEventListener("click",function(){
    alert("Congratulations your order is placed !!")
})
var firstsub = document.querySelector(".sub1")

firstsub.addEventListener("click",function(){
    alert("Congratulations your subscription confirmed !!")
})  