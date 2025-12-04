const input= document.getElementById("minutes");
const btn= document.getElementById("submitBtn");
const clear=document.getElementById("clearBtn");

// console.dir(input);
let time=0;
let interval;
btn.addEventListener("click",()=>
{
    clearInterval(interval);
    time=Number(input.value)*60;
    interval= setInterval(updateTime,1000);
})

clear.addEventListener("click",()=>{
    clearInterval(interval);
    input.value="";

     document.querySelector(".minutes").textContent = "00";
        

    document.querySelector(".seconds").textContent = "00";
       
    
})

function updateTime(){

    if (time < 0) {
        clearInterval(interval);
        return;
    }

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    time--;

    document.querySelector(".minutes").textContent = 
        minutes.toString().padStart(2, "0");

    document.querySelector(".seconds").textContent = 
        seconds.toString().padStart(2, "0");
};

const mode =document.querySelector(".mode");
const body=document.querySelector("body");

mode.addEventListener("click",function(){
    if(body.className==="dark"){
        body.classList.remove("dark");
        body.classList.add("light");
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
    else{
        body.classList.remove("light");
        body.classList.add("dark");
         icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');

    }
})

