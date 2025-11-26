const inputField = document.getElementById("inputField");
const taskList = document.getElementById("taskList");
const numberOfTasks = document.getElementById("numberOfTasks");
const buttongruops = document.getElementsByClassName("btn-group");


function handlekeypress(event) {
    if(event.key == "Enter"){
        handleAddTask();
    }
}


function handleAddTask(){
    const taskDiv = document.createElement("div");
    taskDiv.setAttribute("class","btn-group mb-1 w-100");
    const checkBtn = document.createElement("button");
    checkBtn.setAttribute("class","btn btn-warning bi bi-circle col-2");
    checkBtn.addEventListener("click",handleDone);
    const taskBtn = document.createElement("button");
    taskBtn.setAttribute("class","btn btn-light col-10");
    taskBtn.innerHTML = inputField.value;
    const delBtn = document.createElement("button");
    delBtn.setAttribute("class","btn btn-danger bi bi-trash col-2");
    delBtn.addEventListener("click", handleDelete);


    function handleDone() {
        checkBtn.setAttribute("class","btn btn-success bi bi-check2-circle col-2");
        taskBtn.setAttribute("class","btn btn-light text-success fw-bold col-10");
        checkBtn.removeEventListener("click",handleDone);
        checkBtn.addEventListener("click",handlePending);
    }


    function handlePending() {
        checkBtn.setAttribute("class","btn btn-warning bi bi-circle col-2");
        taskBtn.setAttribute("class","btn btn-light col-10");
        checkBtn.removeEventListener("click",handlePending);
        checkBtn.addEventListener("click",handleDone);
    }


    function handleDelete() {
        taskBtn.setAttribute("class","btn btn-light text-danger fw-bold text-decoration-line-through col-10");
        setTimeout(() => {
            taskDiv.remove();
            numberOfTasks.innerHTML = buttongruops.length -1;
        }, 2000);
    }


    taskDiv.appendChild(checkBtn);
    taskDiv.appendChild(taskBtn);
    taskDiv.appendChild(delBtn);
    taskList.appendChild(taskDiv);
    numberOfTasks.innerHTML = buttongruops.length -1 ;
    inputField.value = "";
}