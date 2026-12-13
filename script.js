// Adds the Login / Logout link to the navbar on every page that uses this file
var authScript = document.createElement("script")
authScript.src = "auth.js"
document.body.appendChild(authScript)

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

// These buttons only exist on the home page, so check before using them
var firstbtn = document.querySelector(".header-btn")

if (firstbtn) {
    firstbtn.addEventListener("click",function(){
        alert("Congratulations your order is placed !!")
    })
}

var firstsub = document.querySelector(".sub1")

if (firstsub) {
    firstsub.addEventListener("click",function(){
        alert("Congratulations your subscription confirmed !!")
    })
}
