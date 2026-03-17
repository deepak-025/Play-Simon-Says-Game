// let btn=document.querySelectorAll(".btn");
let gmeData=[];
let usrData=[];

let btns=["pink","skyblue","orange","blue"];

let started=false;
let level=0;

let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if (started==false){
        console.log("game started");
        started=true;

        levelUp();
    }
});


function check(idx){
    // console.log("curr level :",level);
    // let idx=level-1;
    if(usrData[idx]===gmeData[idx]){
        if(usrData.length==gmeData.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML=`Game over!your score was <b>${level}</b> </br> press key to restart `;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },100);
        reset();
    }
}

function levelUp(){
    usrData=[];
    level++;
    h2.innerText=`level ${level}`;

    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randbtn=document.querySelector(`.${randColor}`)
    // console.log(randIdx);
    // console.log(randColor);
    // console.log("randbtn");
    gmeData.push(randColor)
    // console.log(gmeData);
    gameflash(randbtn);
}

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}



function btnPress(){
    // console.log(this);
    let btn=this;
    userflash(btn);

    usrcolor=btn.getAttribute("id");
    usrData.push(usrcolor);
    check(usrData.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gmeData=[];
    usrData=[];
    level=0;
}