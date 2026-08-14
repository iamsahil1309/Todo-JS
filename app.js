document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("todo-input");
    const addTask = document.getElementById("add-task");
    const taskList = document.getElementById("todo-list");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || []

    tasks.forEach(task => {
        renderTask(task)
    });

    addTask.addEventListener("click", () => {
        const taskText = input.value.trim()
        if(taskText === "")  return
        const newTask = {
            id : Date.now(),
            text : taskText,
            completed : false,
        }

        tasks.push(newTask)
        renderTask(newTask)
        saveTask()
        input.value = ""
        console.log(tasks)
    })

    function renderTask(task){
        console.log(task)
        const li = document.createElement("li")
        if(li.completed) li.classList.add('completed')
        li.setAttribute("data-id",task.id)
        li.innerHTML = 
                        `
                        <span>${task.text}</span>   
                        <button>Delete</button>   `

        li.addEventListener("click", (e) => {
            if(e.target.tagName === "BUTTON") return
            task.completed = !task.completed
            li.classList.toggle("completed")
            saveTask()
        })

        li.querySelector('button').addEventListener('click',(e) => {
            e.stopPropagation()
            tasks = tasks.filter(t => t.id !== task.id)
            li.remove()
            saveTask()
        })
        
        taskList.appendChild(li)
    }

    function saveTask(){
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }

})