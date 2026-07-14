const total = document.getElementById("total")
const compelete = document.getElementById("complete")
const pending = document.getElementById("pending")

let tasks = []

try {
    tasks = JSON.parse(localStorage.getItem("tasks")) ||[];
} catch (error) {
    console.log("Something went wrong");
}
updateChecklist()

function updateChecklist() {
    total.textContent = tasks.length;

    const compeletedtask = tasks.filter(task => task.completed)
    compelete.textContent = compeletedtask.length;

    const pendingtask = tasks.filter(task => !task.completed)
    pending.textContent = pendingtask.length;
}