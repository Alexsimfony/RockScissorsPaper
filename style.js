

function getComputerChoice () {
    let random = ["rock", "paper", "scissors"];
    let randomNumber = Math.floor(Math.random()*3);
    return random[randomNumber];
    
}

function getHumanChoice () {
  let choice =  prompt(`Enter "paper","rock" or "scissors"` ).toLowerCase();

  if (choice === "paper" || choice === "rock" || choice === "scissors") {
    return choice
    } else { alert("❌ Error! You must enter only rock, paper, or scissors.");
    return getHumanChoice();
  }
}

    
    let humanScore = 0;
    let computerScore = 0;


function playGame () {

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log(`You chose: ${humanSelection}`);
    console.log(`Computer chose: ${computerSelection}`);
    

    if (computerSelection === "paper" && humanSelection === "rock" || computerSelection === "rock" && humanSelection === "scissors" || computerSelection === "scissors" && humanSelection ===  "paper") {
        computerScore ++; console.log(`Computer winnig: ${computerScore} : ${humanScore}`);
    } else if (computerSelection === humanSelection) {
    console.log("🤝 It's a tie!");
    }
    else { humanScore++; console.log(`You winnig: ${humanScore} : ${computerScore}`)};

    if (humanScore === 5) {
        console.log("Game over. You WIN!!!");
    }
    else if (computerScore === 5) {
        console.log(" Game over! Computer WIN!!!");
    }
    else {
        playGame();

    }
    
}

playGame();


  





 





