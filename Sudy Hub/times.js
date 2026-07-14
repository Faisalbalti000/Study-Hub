const timer = document.getElementById("timer");
const resetbtn = document.getElementById("resetbtn");
const strtbtn = document.getElementById("strtbtn");
const pausebtn = document.getElementById("pausebtn");

let timeleft = 1500;
let interval;

const updateTimer = () =>{
    const minutes = Math.floor(timeleft / 60)
    const seconds = timeleft % 60;

    timer.innerHTML = `${minutes.toString().padStart(2, "0")} 
    :
     ${seconds.toString().padStart(2, "0")}`
}
const strtTimer = () =>{
    if(interval)return;

    interval = setInterval(()=>{
        timeleft--;
        updateTimer()

        if (timeleft === 0) {
            clearInterval(interval)
            alert("Times up");

            timeleft = 1500
            updateTimer()
        }
    },1000)
}

const stopTimer = ()=>{
    clearInterval(interval)
    interval = null;
}

const resetTimer = ()=>{
    clearInterval(interval)
    interval = null;
    timeleft = 1500;
    updateTimer()
}

strtbtn.addEventListener("click", strtTimer)
pausebtn.addEventListener("click", stopTimer)
resetbtn.addEventListener("click", resetTimer)