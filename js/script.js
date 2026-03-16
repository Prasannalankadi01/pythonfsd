 /* const header = document.getElementById("header")
console.log(header)
header.style.color="blue"
header.style.background="green"
 */
/* const clasSelector = document.getElementsByClassName("clasSelector")
console.log(clasSelector [0])
const arr = Array.from(clasSelector)
arr.forEach((ele )=> {
  ele.style.color="blue"
  ele.style.background="gray"
})

const h3 = document.getElementsByTagName("h3")
console.log(h3)
const arrr = Array.from(h3)
arrr.forEach((ele )=> {
  ele.style.color="blue"
  ele.style.background="red"
  
})   */

  /* const clasSelector = document.querySelector(".clasSelector")
  console.log(clasSelector)
  clasSelector.style.color="blue"
  const clasSelector = document.querySelector("h3")
  console.log(h3)
  clasSelector.style.color="blue" */

  /* const clasSelector = document.querySelectorAll(".clasSelector")
  console.log(clasSelector)

  clasSelector.forEach((ele)=>{
    ele.style.color="blue"
  })

  const h3 = document.querySelectorAll("h3")
  h3.forEach((ele)=>{
    ele.style.color="blue"
  }) */

    const header = document.querySelector("#header")
      const main = document.getElementById("main")
     header.textContent="hello adam!,how are u?"
     main.innerHTML="<p>this is the innerHTML text</p>"

      const outer= document.getElementById("outer")
      const inner = document.createElement("div")
      inner.setAttribute("class","inner")

      inner.innerHTML = "<p>hello</p>"

      outer.removeChild(inner)



