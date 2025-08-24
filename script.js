let btns = document.querySelectorAll('.btn');

btns.forEach((btn) => {
    btn.addEventListener("mouseover", () => {
        btn.style.cursor = "pointer";
        btn.style.border = "1px solid white";
        btn.style.transition = "all 0.2s ease-in-out";
        btn.style.boxShadow = "2px 2px 10px white, inset -5px -5px 5px black ";
    });

    btn.addEventListener("mouseout", () => {
        btn.style.border = "none"; // remove border when mouse leaves
        btn.style.boxShadow = "none";
    });

    btn.addEventListener("click", () => {
        btn.style.boxShadow = "0px 0px 0px white, inset 5px 5px 5px black";
       
         btn.style.cursor = "pointer";
        btn.style.border = "0px solid white";
    });
});

let resultuser=document.querySelector('#resultuser');
let resultenemy=document.querySelector('#resultenemy');

let userScore = 0;
let enemyScore = 0;

function inputf(value){
    let enemy = Math.floor(Math.random() * 3);
    let result = '';
    if(value === 'rock' && enemy === 0){
        result = 'draw';
    }else if(value === 'rock' && enemy === 1){
        result = 'lose';
    }else if(value === 'rock' && enemy === 2){
        result = 'win';
    }else if(value === 'paper' && enemy === 0){
        result = 'win';
    }else if(value === 'paper' && enemy === 1){
        result = 'draw';
    }else if(value === 'paper' && enemy === 2){
        result = 'lose';
    }else if(value === 'scissor' && enemy === 0){
        result = 'lose';
    }else if(value === 'scissor' && enemy === 1){
        result = 'win';
    }else if(value === 'scissor' && enemy === 2){
        result = 'draw';
    }
    if(result === 'win'){
        userScore += 1;
        resultuser.innerText=userScore;
        resultenemy.innerText=enemyScore;
    }else if(result === 'lose'){
        enemyScore += 1;
        resultenemy.innerText=enemyScore;
        resultuser.innerText=userScore;
    }else if(result === 'draw'){
        resultuser.innerText=userScore;
        resultenemy.innerText=enemyScore;
    }
}