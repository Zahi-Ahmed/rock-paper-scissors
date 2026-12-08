console.log("Rock-Paper-Scissors");

var humanScore = 0;
var computerScore = 0;

function getComputerChoice(){
    var enemy = Math.random();
    var CompChoice = enemy;

    if(enemy>=0 && enemy<0.33){
        CompChoice = "rock"
    }
    else if(enemy>=0.33 && enemy<=0.66  ){
        CompChoice = "paper"
    }
    else if (enemy>0.66){
        CompChoice = "scissors"

    }
    return CompChoice;
    // return enemy;
}

function getHumanChoice(Human){
    Human = prompt("Pick Rock, Paper, or Scissors","Rock");
    return Human;
}


function playRound(humanChoice,computerChoice){
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    console.log("Human:", humanChoice);
    console.log("Computer:", computerChoice);

    if(humanChoice == "rock"){
        if (computerChoice == "rock"){
            console.log(`It's a Draw! Rock and Rock, ${humanScore}, ${computerScore}`);
        }
        else if(computerChoice == "paper"){
            computerScore = computerScore +1;
            console.log(`You lose! Paper beats Rock,${humanScore}, ${computerScore}`);
            
        }
        else if (computerChoice == "scissors"){
            humanScore = humanScore+1;
            console.log(`You Win! Rock beats Scissors, ${humanScore}, ${computerScore}`);
            
        }
    }
    if(humanChoice == "paper"){
        if (computerChoice == "paper"){
            console.log(`It's a Draw! Paper and Paper, ${humanScore}, ${computerScore}`);
        }
        else if(computerChoice == "scissors"){
            computerScore = computerScore +1;
            console.log(`You lose!, Scissors cut through Paper, ${humanScore}, ${computerScore}`);
            
        }
        else if (computerChoice == "rock"){
            humanScore = humanScore+1;
            console.log(`You win! You folded the Rock, ${humanScore}, ${computerScore}`);
            
        }
    }
    if(humanChoice == "scissors"){
        if (computerChoice == "scissors"){
            console.log(`It's a Draw! Scissors and Scissors, ${humanScore}, ${computerScore}`);
        }
        else if(computerChoice == "rock"){
            computerScore = computerScore +1;
            console.log(`You lost! A Rock just smashed your Scissors, ${humanScore}, ${computerScore}`);
            
        }
        else if (computerChoice == "paper"){
            humanScore = humanScore+1;
            console.log(`You win! You cut through the computer's Paper, ${humanScore}, ${computerScore}`);
            
        }
    }

    console.log(humanScore);
    console.log(computerScore);


}

function playGame(rounds){

    for(let i = 0; i < rounds; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    

    if(humanScore>computerScore){
        console.log(`You won! You've beaten the computer by ${humanScore}:${computerScore}`)
    }
    else if (humanScore<computerScore){
        console.log(`You've lost! You've been beaten by the computer, ${humanScore}:${computerScore}`)

    }
    else{
        console.log(`It's a Draw, ${humanScore}:${computerScore}`)
    }
    
}



playGame(5);

// console.log(getComputerChoice());
// console.log(getHumanChoice());