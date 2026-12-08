
let seconds = 0;
let timer = null;

let disp = document.querySelector(".display");
let startbtn = document.querySelector(".start");
let resetbtn = document.querySelector(".reset");
let pausebtn = document.querySelector(".pause");
let lapbtn = document.querySelector(".lap");

const showtm = () => {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    disp.innerText = String(hrs).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");
}

const startwtch = () => {
    if (timer !== null) return;

    timer = setInterval(() => {
        seconds++;
        showtm();
    }, 1000);
}

const pausewtch = () => {
    clearInterval(timer);
    timer = null;
}

const resetwtch = () => {
    pausewtch();
    seconds = 0;
    showtm();
    document.getElementById("laps").innerHTML = "";
}

const laptm = () => {
    if (timer === null) return;

    let li = document.createElement("li");
    li.innerText = disp.innerText;

    document.getElementById("laps").appendChild(li);
}

startbtn.addEventListener("click", startwtch);
resetbtn.addEventListener("click", resetwtch);
pausebtn.addEventListener("click", pausewtch);
lapbtn.addEventListener("click", laptm);

showtm();
