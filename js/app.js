/*-------------------------------- Constants --------------------------------*/

const choices = ['rock', 'paper', 'scissors'];
/*-------------------------------- Variables --------------------------------*/

let playerChoice;
let computerChoice; 
let msg;
/*------------------------ Cached Element References ------------------------*/
const resultDisplayEl = document.querySelector('#result-display');



const getPlayerChoice = (event) => {
    playerChoice = event.target.id;
};


const getcomputerchoice = () => {
const randomindx = Math.floor(Math.random() * choices.length)
computerChoice = choices[randomindx];
};

const compair = () => {
    if (playerChoice === computerChoice) {
    msg = 'You tied!';
}
    else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        msg = 'Congrats! You win!';}
else {
    msg = 'You lose! Try again?';
  }
};

const render = () =>
    resultDisplayEl.textContent = `you chose ${playerChoice} computer choise ${computerChoice}. ${msg}`;


const play = (event) => {
  getPlayerChoice(event);  
  getcomputerchoice();  
  compair();           
  render();              
};

const resetGame = () => {
  playerChoice = null;
  computerChoice = null;
  msg = ''; 
  resultDisplayEl.textContent = 'Game reset. Make your move!';

}

/*----------------------------- Event Listeners -----------------------------*/
document.querySelector('#rock').addEventListener('click',play);
document.querySelector('#paper').addEventListener('click',play);
document.querySelector('#scissors').addEventListener('click',play);
document.querySelector('#resetButton').addEventListener('click', resetGame);

