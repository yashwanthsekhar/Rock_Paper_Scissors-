let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const drawGame = () => {
    msg.innerText = "Game was Draw.Play Again.";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (usr, userChoice, compChoice) => {
    if(usr){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Loose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const getCompChoice = () =>{
    const options = ["rock","paper","scissors"];
    const rdmChoice = options[Math.floor(Math.random()*3)];
    return rdmChoice;
}

const playGame = (userChoice) =>{
    console.log("User choice = ",userChoice);
    const compChoice = getCompChoice();
    console.log("Comp choice = ",compChoice);

    if(compChoice === userChoice){
        drawGame();
    }else{
        let usr = true;
        if(userChoice === "rock"){
            usr = compChoice === "paper" ? false : true ;
        }else if(userChoice === "paper"){
            usr = compChoice === "scissors" ? false : true ;
        }else{
            usr = compChoice === "rock" ? false : true ;
        }
        showWinner(usr, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})