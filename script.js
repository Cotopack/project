// Гірлянда та гра
const gameBulbs = document.querySelectorAll("#gameGarland .bulb");
const winMessage = document.getElementById("winMessage");
const fireworks = document.getElementById("fireworks");

// Штекер
const plug = document.getElementById("plug");
const socket = document.getElementById("socket");
let power = false;

plug.addEventListener("dragstart", e => {
    e.dataTransfer.setDragImage(new Image(), 0, 0);
});

plug.addEventListener("drag", e => {
    plug.style.left = e.pageX - plug.offsetWidth/2 + "px";
    plug.style.top = e.pageY - plug.offsetHeight/2 + "px";
});

socket.addEventListener("dragover", e => e.preventDefault());

socket.addEventListener("drop", () => {
    plug.style.left = "215px";
    plug.style.top = "50px";
    plug.classList.add("connected");
    power = true;

    gameBulbs.forEach(b => b.classList.add("on"));
    gameBulbs.forEach(b => b.dataset.on = "1");

    winMessage.classList.remove("hidden");
    launchFireworks();
});

gameBulbs.forEach(bulb => {
    bulb.addEventListener("click", () => {
        if(!power) return;
        bulb.classList.toggle("on");
        bulb.dataset.on = bulb.classList.contains("on") ? "1":"0";
        checkWin();
    });
});

function checkWin(){
    if([...gameBulbs].every(b => b.dataset.on==="1")){
        winMessage.classList.remove("hidden");
        launchFireworks();
    }
}

function launchFireworks(){
    fireworks.classList.remove("hidden");
    for(let i=0;i<10;i++){
        const dot=document.createElement("div");
        dot.classList.add("firework");
        dot.style.left=Math.random()*100+"%";
        dot.style.top=Math.random()*100+"%";
        dot.style.background=`hsl(${Math.random()*360},100%,60%)`;
        fireworks.appendChild(dot);
        setTimeout(()=>dot.remove(),1000);
    }
}
