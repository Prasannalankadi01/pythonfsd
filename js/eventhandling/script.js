const backgroundChanger = document.getElementById("backgroundChanger");
const heel = document.getElementById("heel")
backgroundChanger.addEventListener("click",()=>{
     heel.textContent="hello adam!,how are u?"
})



const submitBtn = document.getElementById("submitBtn");
const output = document.getElementById("output");
console.log(userName)

//input event
submitBtn.addEventListener("click",(e)=>{
const userName = document.getElementById("userName").value;
   e.preventDefault();
   output.innerHTML=(userName)


})

