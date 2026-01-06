let arr=[];
let isPaused = false;
let stopSorting=false;

const pausebtn=document.getElementById("pausebtn");
pausebtn.addEventListener("click",()=>{
    isPaused=!isPaused;
    pausebtn.textContent =isPaused ? "Resume":"pause";
})
const barsContainer =document.getElementById("bars");
const generateBtn= document.getElementById("generate");
generateBtn.addEventListener("click", () => {
    stopSorting = true;   // kill any running sort
    isPaused = false;    // reset pause
    generateArray();     // ONLY generate, no sorting
});


function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


function generateArray(){
    arr=[];
    stopSorting=true;
    isPaused=false;

    for(let i=0;i<25;i++){
        arr.push(Math.floor(Math.random()*100)+5);
    }
    drawBars();
}
function drawBars(min=-1,current=-1){
    barsContainer.innerHTML= "";

    arr.forEach((value,index) =>{
        const wrapper = document.createElement("div");
wrapper.classList.add("bar-wrapper");

const number = document.createElement("span");
number.classList.add("label");
number.textContent = value;

const bar = document.createElement("div");
bar.classList.add("bar");
bar.style.height = value * 3 + "px";

if(index==min){
    bar.style.background="green";
}
else if(index==current){
    bar.style.background="red";
}

wrapper.appendChild(number);
wrapper.appendChild(bar);

barsContainer.appendChild(wrapper);

    })
}
generateArray();