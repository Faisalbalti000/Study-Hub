const task = document.getElementById("tasklist");
const fcontainer = document.getElementById("fcontainer");
const ttask = document.getElementById("T-task");

let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (error) {
  console.log("SOMETHING WENT WRONG");
}
Updatetasks();

fcontainer.addEventListener("submit", addtasks);

function addtasks(e) {
  e.preventDefault();
  

  const tasktext = ttask.value.trim();
  if(!tasktext)return;


  tasks.push({
    id: Date.now(),
    tasktext: tasktext,
    completed:false
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  Updatetasks()
  fcontainer.reset();
  
}
function toggleTask(id){

    const task = tasks.find(task => task.id === id);

    task.completed = !task.completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    Updatetasks();
}

function Updatetasks() {
    task.innerHTML= ""
    const sorttasks = [...tasks].reverse()

    sorttasks.forEach((tasks)=>{
        const tctask = createElement(tasks)
        task.appendChild(tctask)
    })
}

function createElement(tasks){
    const li = document.createElement("li");

    li.innerHTML = `
        <span class="s-fath">

            <input
                type="checkbox"
                ${tasks.completed ? "checked" : ""}
                onchange="toggleTask(${tasks.id})"
            >

            <span class="${tasks.completed ? "completed" : ""}">
                ${tasks.tasktext}
            </span>

            <button class="del-btn" onclick="remtask(${tasks.id})">
                x
            </button>

        </span>
    `;

    return li;
}


function remtask(id) {
    tasks = tasks.filter(task => task.id !== id)
    localStorage.setItem("tasks",JSON.stringify(tasks))
    Updatetasks()
}


