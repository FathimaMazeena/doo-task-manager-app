const inputBox= document.getElementById("input-box");
const tasksContainer= document.getElementById("tasks");


function addTask(){

    if(inputBox.value==''){
        alert("Please enter a task");
    }

    else{
        let li=document.createElement("li");
        li.innerHTML=inputBox.value+ '<i class="fa-solid fa-circle-check check-icon icon-checked" style="font-size: 50px;" onclick="checkTask(this)"></i>';
        li.classList.add("task");
        tasksContainer.appendChild(li);
        inputBox.value = "";
        saveData();
    }
}

function checkTask(icon){
    const li = icon.parentElement; 
    li.classList.toggle("task-checked");
}

function saveData(){
    localStorage.setItem("data", tasksContainer.innerHTML)
}

function showTasks(){
    tasksContainer.innerHTML= localStorage.getItem("data");
}

showTasks();