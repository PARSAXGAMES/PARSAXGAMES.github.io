/* ===========================
   AP System
   Core
=========================== */

const boot=document.getElementById("boot");
const login=document.getElementById("login");
const desktop=document.getElementById("desktop");

const loginBtn=document.getElementById("loginBtn");

const startBtn=document.getElementById("startBtn");
const startMenu=document.getElementById("startMenu");

const windows=document.getElementById("windows");

const clock=document.getElementById("clock");

window.addEventListener("load",()=>{

setTimeout(()=>{

boot.classList.add("hidden");

login.classList.remove("hidden");

document.getElementById("startupSound").play().catch(()=>{});

},3000);

});

loginBtn.onclick=function(){

login.classList.add("hidden");

desktop.classList.remove("hidden");

};

startBtn.onclick=function(){

startMenu.classList.toggle("hidden");

};

document.addEventListener("click",(e)=>{

if(!startMenu.contains(e.target) && e.target!==startBtn){

startMenu.classList.add("hidden");

}

});

function updateClock(){

const d=new Date();

const h=String(d.getHours()).padStart(2,"0");

const m=String(d.getMinutes()).padStart(2,"0");

clock.textContent=h+":"+m;

}

updateClock();

setInterval(updateClock,1000);
/* ===========================
   Window Manager
=========================== */

let zIndex=100;

function createWindow(title,content){

const template=document.getElementById("windowTemplate");

const win=template.content.firstElementChild.cloneNode(true);

win.style.left=(80+Math.random()*120)+"px";
win.style.top=(60+Math.random()*80)+"px";
win.style.zIndex=++zIndex;

win.querySelector(".title").textContent=title;

win.querySelector(".window-content").innerHTML=content;

windows.appendChild(win);

/* Focus */

win.addEventListener("mousedown",()=>{

win.style.zIndex=++zIndex;

});

/* Close */

win.querySelector(".close-btn").onclick=()=>{

win.remove();

};

/* Minimize */

win.querySelector(".min-btn").onclick=()=>{

win.style.display="none";

};

/* Maximize */

win.querySelector(".max-btn").onclick=()=>{

win.classList.toggle("maximized");

};

makeDraggable(win);

return win;

}
/* ===========================
   Drag Window
=========================== */

function makeDraggable(win){

const titlebar=win.querySelector(".titlebar");

let dragging=false;

let offsetX=0;
let offsetY=0;

titlebar.addEventListener("mousedown",(e)=>{

if(win.classList.contains("maximized")) return;

dragging=true;

offsetX=e.clientX-win.offsetLeft;

offsetY=e.clientY-win.offsetTop;

});

document.addEventListener("mousemove",(e)=>{

if(!dragging) return;

win.style.left=(e.clientX-offsetX)+"px";

win.style.top=(e.clientY-offsetY)+"px";

});

document.addEventListener("mouseup",()=>{

dragging=false;

});

}
/* ===========================
   Open Applications
=========================== */

function openApp(app){

switch(app){

case "explorer":

createWindow("File Explorer",`
<h2>📁 File Explorer</h2>

<ul>
<li>📂 Desktop</li>
<li>📂 Documents</li>
<li>📂 Downloads</li>
<li>📂 Pictures</li>
<li>📂 Music</li>
<li>📂 Videos</li>
</ul>
`);

break;

case "notepad":

createWindow("Notepad",`
<textarea id="noteArea"
placeholder="متن خود را بنویسید..."></textarea>

<br><br>

<button onclick="saveNote()">
ذخیره
</button>
`);

setTimeout(loadNote,100);

break;

case "calculator":

createWindow("Calculator",`

<input
id="calcDisplay"
readonly>

<div id="calcButtons">

<button onclick="calc('7')">7</button>
<button onclick="calc('8')">8</button>
<button onclick="calc('9')">9</button>
<button onclick="calc('/')">÷</button>

<button onclick="calc('4')">4</button>
<button onclick="calc('5')">5</button>
<button onclick="calc('6')">6</button>
<button onclick="calc('*')">×</button>

<button onclick="calc('1')">1</button>
<button onclick="calc('2')">2</button>
<button onclick="calc('3')">3</button>
<button onclick="calc('-')">−</button>

<button onclick="calc('0')">0</button>
<button onclick="calc('.')">.</button>
<button onclick="calculate()">=</button>
<button onclick="calc('+')">+</button>

</div>

`);

break;
/* ادامه openApp(app) */

case "paint":

createWindow("Paint",`

<canvas
id="paintCanvas"
width="900"
height="500">
</canvas>

<br>

<button onclick="clearCanvas()">
پاک کردن
</button>

`);

setTimeout(initPaint,100);

break;

case "browser":

createWindow("Browser",`

<iframe
src="https://example.com">
</iframe>

`);

break;

case "terminal":

createWindow("Terminal",`

<div id="terminal"

style="background:#000;
color:#00ff00;
height:100%;
padding:10px;
font-family:monospace;
overflow:auto;">

AP System Terminal

<br><br>

C:\Users\AP>

<input
id="terminalInput"
style="background:black;
color:#00ff00;
border:none;
width:80%;">

</div>

`);

setTimeout(initTerminal,100);

break;
/* ادامه openApp(app) */

case "settings":

createWindow("Settings",`

<h2>Settings</h2>

<button onclick="toggleDarkMode()">
🌙 حالت تیره
</button>

<br><br>

<button onclick="changeWallpaper()">
🖼 تغییر تصویر زمینه
</button>

`);

break;

case "taskmanager":

createWindow("Task Manager",`

<h2>Task Manager</h2>

<div id="taskManagerList"></div>

`);

setTimeout(updateTaskManager,100);

break;

case "calendar":

createWindow("Calendar",`

<input type="date"
style="font-size:18px;">

`);

break;

case "clock":

createWindow("Clock",`

<h1 id="bigClock"
style="font-size:70px;text-align:center;">
00:00:00
</h1>

`);

setTimeout(startBigClock,100);

break;
/* ادامه openApp(app) */

case "music":

createWindow("Music Player",`

<audio
id="musicPlayer"
controls
style="width:100%;">

<source
src="music/song.mp3"
type="audio/mpeg">

</audio>

`);

break;

case "video":

createWindow("Video Player",`

<video
controls
style="width:100%;height:100%;">

<source
src="videos/video.mp4"
type="video/mp4">

</video>

`);

break;

case "gallery":

createWindow("Gallery",`

<img
src="pictures/sample.jpg"
style="width:100%;border-radius:10px;">

`);

break;

case "notes":

createWindow("Sticky Notes",`

<textarea
id="stickyNote"
placeholder="یادداشت...">
</textarea>

`);

break;

case "snake":

createWindow("Snake",`

<canvas
id="snakeCanvas"
width="500"
height="500">
</canvas>

`);

setTimeout(startSnake,100);

break;
/* ادامه openApp(app) */

case "mines":

createWindow("Minesweeper",`

<div id="minesGame">

<h2>💣 Minesweeper</h2>

<div id="minesBoard"></div>

</div>

`);

setTimeout(startMines,100);

break;

case "tictactoe":

createWindow("Tic Tac Toe",`

<div id="ticGame">

<h2>⭕ Tic Tac Toe</h2>

<div id="ticBoard"></div>

</div>

`);

setTimeout(startTicTacToe,100);

break;

case "lock":

document.getElementById("lockScreen").classList.remove("hidden");

break;

case "restart":

location.reload();

break;

case "shutdown":

document.getElementById("shutdownScreen").classList.remove("hidden");

setTimeout(()=>{

window.close();

},3000);

break;

default:

createWindow("AP System",`

<h2>برنامه پیدا نشد.</h2>

`);

}

}

/* Desktop Icons */

document.querySelectorAll(".icon").forEach(icon=>{

icon.onclick=()=>{

openApp(icon.dataset.app);

};

});

/* Start Menu Buttons */

document.querySelectorAll("[data-open]").forEach(btn=>{

btn.onclick=()=>{

openApp(btn.dataset.open);

};

});
/* ===========================
   Calculator
=========================== */

function calc(value){

const display=document.getElementById("calcDisplay");

if(!display) return;

display.value+=value;

}

function calculate(){

const display=document.getElementById("calcDisplay");

if(!display) return;

try{

display.value=eval(display.value);

}catch{

display.value="Error";

}

}

/* ===========================
   Notepad
=========================== */

function saveNote(){

const note=document.getElementById("noteArea");

if(note){

localStorage.setItem("AP_NOTE",note.value);

alert("ذخیره شد.");

}

}

function loadNote(){

const note=document.getElementById("noteArea");

if(note){

note.value=localStorage.getItem("AP_NOTE")||"";

}

}
/* ===========================
   Paint
=========================== */

let canvas;
let ctx;
let drawing=false;

function initPaint(){

canvas=document.getElementById("paintCanvas");

if(!canvas) return;

ctx=canvas.getContext("2d");

ctx.lineWidth=3;

ctx.lineCap="round";

canvas.onmousedown=()=>{

drawing=true;

};

canvas.onmouseup=()=>{

drawing=false;

ctx.beginPath();

};

canvas.onmousemove=drawPaint;

}

function drawPaint(e){

if(!drawing) return;

const rect=canvas.getBoundingClientRect();

ctx.lineTo(

e.clientX-rect.left,

e.clientY-rect.top

);

ctx.stroke();

ctx.beginPath();

ctx.moveTo(

e.clientX-rect.left,

e.clientY-rect.top

);

}

function clearCanvas(){

ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);

}

/* ===========================
   Dark Mode
=========================== */

function toggleDarkMode(){

document.body.classList.toggle("dark");

localStorage.setItem(

"AP_THEME",

document.body.classList.contains("dark")

);

}

window.addEventListener("load",()=>{

if(localStorage.getItem("AP_THEME")=="true"){

document.body.classList.add("dark");

}

});
/* ===========================
   Wallpaper
=========================== */

const wallpapers=[
"wallpapers/default.jpg",
"wallpapers/wall1.jpg",
"wallpapers/wall2.jpg",
"wallpapers/wall3.jpg",
"wallpapers/wall4.jpg"
];

function changeWallpaper(){

const img=wallpapers[
Math.floor(Math.random()*wallpapers.length)
];

document.getElementById("desktop").style.backgroundImage=
`url('${img}')`;

localStorage.setItem("AP_WALLPAPER",img);

}

window.addEventListener("load",()=>{

const img=localStorage.getItem("AP_WALLPAPER");

if(img){

document.getElementById("desktop").style.backgroundImage=
`url('${img}')`;

}

});

/* ===========================
   Notification
=========================== */

function notify(text){

const n=document.createElement("div");

n.className="notification";

n.innerHTML=text;

document.body.appendChild(n);

const sound=document.getElementById("notifySound");

if(sound){

sound.play().catch(()=>{});

}

setTimeout(()=>{

n.remove();

},3000);

}

/* ===========================
   Big Clock
=========================== */

function startBigClock(){

const el=document.getElementById("bigClock");

if(!el) return;

setInterval(()=>{

const d=new Date();

el.innerHTML=d.toLocaleTimeString();

},1000);

}
/* ===========================
   Terminal
=========================== */

function initTerminal(){

const input=document.getElementById("terminalInput");

const terminal=document.getElementById("terminal");

if(!input||!terminal) return;

input.focus();

input.addEventListener("keydown",function(e){

if(e.key!=="Enter") return;

const cmd=input.value.trim().toLowerCase();

terminal.innerHTML+=`<br>C:\\Users\\AP> ${cmd}<br>`;

switch(cmd){

case "help":
terminal.innerHTML+="Commands: help, cls, date, time, about";
break;

case "cls":
terminal.innerHTML="AP System Terminal<br><br>";
break;

case "date":
terminal.innerHTML+=new Date().toLocaleDateString()+"<br>";
break;

case "time":
terminal.innerHTML+=new Date().toLocaleTimeString()+"<br>";
break;

case "about":
terminal.innerHTML+="AP System Web Edition<br>";
break;

default:
terminal.innerHTML+="Unknown command.<br>";
}

terminal.appendChild(input);

input.value="";

});

}

/* ===========================
   Task Manager
=========================== */

function updateTaskManager(){

const list=document.getElementById("taskManagerList");

if(!list) return;

const wins=document.querySelectorAll(".window");

list.innerHTML="";

wins.forEach((w,i)=>{

list.innerHTML+=`<p>${i+1}. ${w.querySelector(".title").textContent}</p>`;

});

}
/* ===========================
   Lock Screen
=========================== */

const unlockBtn=document.getElementById("unlockBtn");

if(unlockBtn){

unlockBtn.onclick=function(){

document.getElementById("lockScreen").classList.add("hidden");

};

}

setInterval(()=>{

const t=document.getElementById("lockTime");
const d=document.getElementById("lockDate");

if(t){

t.innerHTML=new Date().toLocaleTimeString();

}

if(d){

d.innerHTML=new Date().toLocaleDateString("fa-IR",{
weekday:"long",
year:"numeric",
month:"long",
day:"numeric"
});

}

},1000);

/* ===========================
   Games (Placeholder)
=========================== */

function startSnake(){

const c=document.getElementById("snakeCanvas");

if(!c) return;

const ctx=c.getContext("2d");

ctx.fillStyle="#28a745";

ctx.fillRect(40,40,20,20);

}

function startMines(){

const board=document.getElementById("minesBoard");

if(!board) return;

board.innerHTML="<p>Minesweeper در نسخه بعدی کامل می‌شود.</p>";

}

function startTicTacToe(){

const board=document.getElementById("ticBoard");

if(!board) return;

board.innerHTML="<h2>⭕ بازی آماده است.</h2>";

}

/* ===========================
   Startup Notification
=========================== */

setTimeout(()=>{

notify("Welcome to AP System");

},4500);