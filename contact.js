var btn = document.getElementById("btn")

btn.addEventListener("click",function(){
    alert("Submitted Succesfully !! ")
})
var sidenavbar = document.querySelector(".side-navbar")

function showmenu(){
    sidenavbar.style.left="0"

}
function closemenu(){
    sidenavbar.style.left="-50%"
}