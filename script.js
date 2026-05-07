let inputBox = document.querySelector("input");
let button = document.querySelectorAll("button")




let string = ""

let arr = Array.from(button)
arr.forEach(btn => {
    btn.addEventListener("click", (e) => {
    if(e.target.innerHTML==="="){
        string=eval(string)
        inputBox.value=string;
    }
    else if(e.target.innerHTML==="Ac"){
        string=" "
        inputBox.value=string   ;

    }
    else if(e.target.innerHTML==="Del"){
        string=string.substring(0,string.length-1)
        inputBox.value=string;
    }
    else{
        string+=e.target.innerHTML;
        inputBox.value=string;
    }


    })
})