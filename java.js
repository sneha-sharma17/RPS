let userscore=0;
let compscore=0;
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const option=document.querySelectorAll(".choices");
const msg=document.querySelector("#msg");
const gencompid=()=>{
      const arr=["rock","paper","scissor"];
      const randid=Math.floor(Math.random()*3);
      return(arr[randid]);
}

const showwinner=(userwin)=>{
    if(userwin){
        userscore++;
        userScorePara.innerText = userscore;
        console.log("you winn!!");
        msg.innerText="you winn!!";
        msg.style.backgroundColor="green";
       
    }
    else{
        compscore++;
         compScorePara.innerText = compscore;
        console.log("computer wins!!");
        msg.innerText="you loss";
         msg.style.backgroundColor="red";
    }
}

const draw=()=>{
    console.log("game was draw");
     msg.innerText="Draw!! play again";
     msg.style.backgroundColor="grey";
}


const playgame=(uid)=>{
    console.log("button was clicked" ,uid );
    const compchoice=gencompid();
    console.log("computers choice is" ,compchoice);
    if(uid===compchoice){
        draw();
    }
    else{
        let userwin=true;
        if(uid==="rock"){
             userwin=compchoice==="paper"?false:true;
        }
        else if(uid==="paper") {
            userwin=compchoice==="scissor"?false:true;
        }
        else{
            userwin=compchoice==="rock"?false:true;
        }
        showwinner(userwin);
    }
}
option.forEach((choices)=>{
    choices.addEventListener("click",()=>{
        const uid =choices.getAttribute("id");
        playgame(uid);
    })

});