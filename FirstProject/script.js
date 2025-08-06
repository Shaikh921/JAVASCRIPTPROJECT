document.addEventListener("DOMContentLoaded",()=>{
    const todoInput=document.getElementById("todo-input");
    const addButton=document.getElementById("add-task-btn");
    const todoList=document.getElementById("todo-list");
    let Tasks=JSON.parse(localStorage.getItem("tasks")) || []
    Tasks.forEach((element) => renderTAsk(element));
    addButton.addEventListener('click',()=>{
        const taskText=todoInput.value.trim()
        if (taskText==="") return;

        const newTask={
            id:Date.now(),
            text:taskText,
            completed: false
        }
        Tasks.push(newTask);
        saveTask()
        todoInput.value=""
        // console.log(Tasks); 
    })


    function renderTAsk(task){
        const li= document.createElement("li")
        li.setAttribute('data-id',task.id)
        if(task.completed) li.classList.add("completed");
        li.innerHTML=`<span>${task.text}</span>
        <button>Delete</button>`;
        todoList.appendChild(li)   

    }

    function saveTask(){
        localStorage.setItem("tasks",JSON.stringify(Tasks))
    }



})