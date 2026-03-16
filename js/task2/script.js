const backgroundChanger = document.getElementById("backgroundChanger");
const backgroundChange = document.getElementById("backgroundChange");

backgroundChanger.addEventListener("click",()=>{
    window.document.body.style.background="dark"
})

backgroundChange.addEventListener("click",()=>{
    window.document.body.style.background="light"
})