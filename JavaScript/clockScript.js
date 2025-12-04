const timeShow=document.querySelectorAll(".hour , .minutes ,.seconds");
const mode =document.querySelector(".mode");
const icon = document.getElementById('icon');

let body=document.querySelector("main");
body.className="dark";


setInterval(function(){
    let time = new Date();
    updateTime(timeShow,time)}
    ,1000);


function updateTime(timeShow,time)
{
    timeShow[0].textContent = time.getHours().toString().padStart(2, '0');
    timeShow[1].textContent = time.getMinutes().toString().padStart(2, '0');
    timeShow[2].textContent = time.getSeconds().toString().padStart(2, '0');

    let date=document.querySelector(".dateShow");
    date.textContent=time.toLocaleDateString();

}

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


