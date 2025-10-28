let listSort = [];
let numberLimit = 10;
let secretNumber = getRandomNumber();
let tries = 1;

function showScreen(tag, text) {
    let field = document.querySelector(tag);
    field.innerHTML = text;
}

function showMessageInitial() {
    showScreen('h1', 'Adivinhe o Número:');
    showScreen('p', 'Escolha um número entre 1 e 10 e tente adivinhar o número secreto!');
}

showMessageInitial();

function guessChecker() {
    let guess = document.querySelector('input').value;
    
    if (guess == secretNumber) {
        showScreen('h1', 'Parabéns!');
        let wordTries = tries > 1 ? 'tentativas' : 'tentativa';
        let msgTries = `Você acertou o número secreto! Com ${tries} ${wordTries}.`;
        showScreen('p', msgTries);
        document.getElementById('reiniciar').removeAttribute('disabled');
        } else {
        if (guess > secretNumber){
            showScreen('h1', `Que pena! O número secreto é menor!`);
            showScreen('p', 'Tente novamente!');
        }  else {
            showScreen('h1', `Que pena! O número secreto é maior!`);
            showScreen('p', 'Tente novamente!'); 
        }   
        tries++;
        clearField();    
    }
}

function getRandomNumber(){
    let chosenNumber = parseInt(Math.random() * numberLimit) + 1;
    let listSize = listSort.length;

    if (listSize == numberLimit) {
        listSort = [];
    } 

    if (listSort.includes(chosenNumber)) {
        return getRandomNumber();
    } else {
        listSort.push(chosenNumber);
        return chosenNumber;
    }
}

function clearField() {
    guess = document.querySelector('input');
    guess.value = "";
}

function restart() {
    secretNumber = getRandomNumber();
    clearField();
    tries = 1;
    showMessageInitial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

