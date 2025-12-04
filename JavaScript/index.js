const input = document.querySelector("#inputId");
const addBtn = document.querySelector(".addBtn");
const ol = document.querySelector(".list");
const totalTask= document.querySelector("#totalTask");
const checkbox= document.querySelector("#checkId");
const completedTaskCount=document.querySelector("#completed");

let taskCount=0;
let completedTask=0;
function validationInput(name){
    if(name.length<=0 | name===" "){
        return false;
    }
    else if(!(/^[A-Za-z ]+$/.test(name))){
        return false;
    }
    else {
        return true;
    }


}
function showingTask(completedTaskCount,totalTask){
     completedTaskCount.textContent = completedTask;
    totalTask.textContent=taskCount.toString();

}

ol.addEventListener("click", (e) => {
    if (e.target && e.target.matches("input[type='checkbox']")) {
        const li = e.target.parentElement;

        if (e.target.checked) {
            li.style.textDecoration = "line-through";
            completedTask++;
            console.log(completedTask);
            showingTask(completedTaskCount,totalTask);
        } else {
            li.style.textDecoration = "none";
            if (completedTask > 0) {
                completedTask--;
                console.log(completedTask);
                showingTask(completedTaskCount,totalTask);
            }
        }

       
    }
    if(e.target.id==="delete")
    {
        const li=e.target.parentElement;
        li.remove()
        taskCount--;
        console.log(taskCount);
        showingTask(completedTaskCount,totalTask);
            
    }
    
});



addBtn.addEventListener("click", () => {
    let name=input.value.trim();
        if(validationInput(name)){
            const taskHTML=`<li>
                    <input type="checkbox" name="task" id="checkId">
                    ${name}
                     <button type="button" id="delete">Delete</button>
                </li>`
                taskCount++;
                showingTask(completedTaskCount,totalTask);
                ol.insertAdjacentHTML("beforeend",taskHTML);
               
        }

})





