

    function getComputerChoice () {
    let random = ["rock", "paper", "scissors"];
    let randomNumber = Math.floor(Math.random()*3);
    return random[randomNumber];
    }

    const choice = document.querySelector("#choice");
    choice.style.width = "300px";
    choice.style.color = "black";
    choice.style.border = "2px solid black";
    choice.style.marginTop = "20px";
    choice.style.padding = "10px";

    const score = document.querySelector("#score");
    score.style.width = "300px";
    score.style.color = "black";
    score.style.border = "2px solid black";
    score.style.marginTop = "20px";
    score.style.padding = "10px";

    const buttons = document.querySelectorAll("button");
    buttons.forEach(button => {
    button.style.width = "90px";
    button.style.padding = "10px 12px";
    button.style.margin = "10px";
    button.style.fontSize = "16px";
    button.style.borderRadius = "8px";
    button.style.border = "2px solid black";
    button.style.cursor = "pointer";
    button.style.textAlign = "center"; 
    


    }
    );

    let humanScore = 0;
    let computerScore = 0;

    let humanSelection = "";
    let computerSelection =  getComputerChoice ();

    function playGame() {
    
    if (computerSelection === "paper" && humanSelection === "rock" || computerSelection === "rock" && humanSelection === "scissors" || computerSelection === "scissors" && humanSelection ===  "paper") {
        computerScore ++; score.textContent = `Computer winnig: ${computerScore} : ${humanScore}`;
    } else if (
        computerSelection === humanSelection) { score.textContent = "🤝 It's a tie!";
    }
    else { humanScore++; score.textContent = `You winnig: ${humanScore} : ${computerScore}`};

    if (humanScore === 5) {
    score.textContent = "Game over. You WIN!!!";
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
    } else if (computerScore === 5) {
    score.textContent = "Game over! Computer WIN!!!";
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
    }


    }


    const rock = document.querySelector("#rock");
    rock.onclick = () => {
    computerSelection =  getComputerChoice ();
    humanSelection = "rock";
    choice.textContent = `Your: rock | Computer: ${computerSelection}`;
    playGame();

    }

    const paper = document.querySelector("#paper");
    paper.onclick = () => {
    computerSelection =  getComputerChoice ();
    humanSelection = "paper";
    choice.textContent = `Your: paper | Computer: ${computerSelection}`;
    playGame();

    }


    const scissors = document.querySelector("#scissors");
    scissors.onclick = () => {
    computerSelection =  getComputerChoice ();
    humanSelection = "scissors";
    choice.textContent = `Your: scissors | Computer: ${computerSelection}`;
    playGame();

    }

    
  


    






 





