// Variáveis do DOM
const firstPage = document.getElementById('first-page');
const secondPage = document.getElementById('second-page');
const playBtn = document.getElementById('play-button');
const themeSelect = document.getElementById('theme-options');
const gameBoard = document.getElementById('game-board');

// Variáveris de placar, tema e vidas
const scoreDisplay = document.querySelector('#score-container span');
const themeNameDisplay = document.querySelector('#theme-name h2');
const hearts = document.querySelectorAll('#life-row svg');

// Variáveis de estado

let score = 3;
let lives = 3;
let matchedPairs = 0;
let firstCard = null;
let secondCard = null;
let lockBoard = false;

// Temas

const themeData = {
    deadbydaylight: [
        '/3_JogoDaMemoria/img/dbd_img/hag.webp',
        '/3_JogoDaMemoria/img/dbd_img/hillbilly.png',
        '/3_JogoDaMemoria/img/dbd_img/huntress.png',
        '/3_JogoDaMemoria/img/dbd_img/nurse.webp',
        '/3_JogoDaMemoria/img/dbd_img/trapper.webp',
        '/3_JogoDaMemoria/img/dbd_img/ghostface.webp',
        '/3_JogoDaMemoria/img/dbd_img/krasue.webp',
        '/3_JogoDaMemoria/img/dbd_img/michael.webp',
        '/3_JogoDaMemoria/img/dbd_img/pig.png',
        '/3_JogoDaMemoria/img/dbd_img/wraith.webp',
    ],
    leagueoflegends: [
        '/3_JogoDaMemoria/img/lol_img/ezreal.jpg',
        '/3_JogoDaMemoria/img/lol_img/irelia.jpg',
        '/3_JogoDaMemoria/img/lol_img/katarina.jpg',
        '/3_JogoDaMemoria/img/lol_img/lux.webp',
        '/3_JogoDaMemoria/img/lol_img/yasuo.jpeg',
        '/3_JogoDaMemoria/img/lol_img/akali.webp',
        '/3_JogoDaMemoria/img/lol_img/caitlyn.jpg',
        '/3_JogoDaMemoria/img/lol_img/kayn.jpg',
        '/3_JogoDaMemoria/img/lol_img/seraphine.jpg',
        '/3_JogoDaMemoria/img/lol_img/thresh.webp',
    ],
    residentevil: [
        '/3_JogoDaMemoria/img/re_img/ada.jpg',
        '/3_JogoDaMemoria/img/re_img/claire.jpg',
        '/3_JogoDaMemoria/img/re_img/leon.jpg',
        '/3_JogoDaMemoria/img/re_img/mrx.webp',
        '/3_JogoDaMemoria/img/re_img/wesker.jpg',
        '/3_JogoDaMemoria/img/re_img/ashley.jpg',
        '/3_JogoDaMemoria/img/re_img/carlos.jpg',
        '/3_JogoDaMemoria/img/re_img/chris.jpg',
        '/3_JogoDaMemoria/img/re_img/jill.jpg',
        '/3_JogoDaMemoria/img/re_img/sherry.jpg',
    ],
    honkaistarrail: [
        '/3_JogoDaMemoria/img/hsr_img/blade.jpg',
        '/3_JogoDaMemoria/img/hsr_img/danheng.jpg',
        '/3_JogoDaMemoria/img/hsr_img/himeko.jpg',
        '/3_JogoDaMemoria/img/hsr_img/jingyuan.jpg',
        '/3_JogoDaMemoria/img/hsr_img/kafka.jpg',
        '/3_JogoDaMemoria/img/hsr_img/march.jpg',
        '/3_JogoDaMemoria/img/hsr_img/screwllum.jpg',
        '/3_JogoDaMemoria/img/hsr_img/silverwolf.jpg',
        '/3_JogoDaMemoria/img/hsr_img/trailblazer.jpg',
        '/3_JogoDaMemoria/img/hsr_img/welt.jpg',
    ],
    jujutsukaisen: [
        '/3_JogoDaMemoria/img/jujutsu_img/geto.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/gojo.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/mahito.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/maki.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/megumi.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/nobara.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/sukuna.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/toji.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/yuta.jpg',
        '/3_JogoDaMemoria/img/jujutsu_img/yuuji.jpg',
    ],
    cyberpunk2077: [
        '/3_JogoDaMemoria/img/cyberpunk_img/jackie.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/johnny.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/judy.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/panam.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/reed.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/smasher.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/songbird.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/takemura.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/v.jpg',
        '/3_JogoDaMemoria/img/cyberpunk_img/viktor.jpg',
    ],
};

// iniciando o jogo

playBtn.addEventListener('click', startGame);

function startGame() {

    // transição de tela
    firstPage.classList.add('hidden');
    secondPage.classList.remove('hidden');

    // atualiza o nome do tema na interface
    const selectedThemeText = themeSelect.options[themeSelect.selectedIndex].text;
    themeNameDisplay.innerText = selectedThemeText;

    resetGameStats();
    buildBoard();
}

// construindo o tabuleiro

function buildBoard() {
    gameBoard.innerHTML = ''; // limpa cartas anteriores
    gameBoard.className = 'grid-container'; // adicionando o grid

    const selectedTheme = themeSelect.value;
    const cards = [...themeData[selectedTheme], ...themeData[selectedTheme]];

    // embaralhando as cartas
    cards.sort(() => Math.random() - 0.5);

    cards.forEach (item => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.name = item;

        cardElement.innerHTML = `
        <div class="card-inner">
            <div class="card-front">?</div>
            <div class="card-back">
            <img src="${item}" alt="Carta do Jogo">
            </div>
        </div>
        `;

        cardElement.addEventListener('click', flipCard);
        gameBoard.appendChild(cardElement);
    });
}

// lógica dos cliques nas cartas

function flipCard() {
    if(lockBoard) return;
    if(this === firstCard) return;

    this.classList.add('flipped');

    if(!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    checkForMatch();
}

// checagem de pares

function checkForMatch() {
    let isMatch = firstCard.dataset.name === secondCard.dataset.name;

    if(isMatch) {
        disableCards();
        updateScore(2);
        matchedPairs++;

        if(matchedPairs === themeData[themeSelect.value].length){
            setTimeout(() => {
                alert("Parabéns! Você venceu!");
                returnToMenu();
            }, 500);
        }
    } else {
        unflipCards();
        updateScore(-1);
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    resetBoardState();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoardState();
    }, 1000);
}

function resetBoardState() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

// sistema de pontuação e vidas

function updateScore(points) {
    score += points;
    scoreDisplay.innerText = score;

    if(score <= 0){
        loseLife();
    }
}

function loseLife() {
    lives--; // reduz uma vida

    // esconde um coração
    if(hearts[lives]) {
        hearts[lives].style.opacity = '0.2'; // coração fica apagado
    }

    if(lives <= 0) {
        setTimeout(() => {
            alert("Game Over! Suas idas acabaram.");
            returnToMenu();
        }, 300);
    } else {
        setTimeout(() => {
            alert("Score zerado! Reiniciando tabuleiro...");
            score = 3;
            scoreDisplay.innerText = score;
            matchedPairs = 0;
            buildBoard();
        }, 300);
    }
}

function resetGameStats() {
    score = 3;
    lives = 3;
    matchedPairs = 0;
    scoreDisplay.innerText = score;

    // corações
    hearts.forEach(heart => {
        heart.style.opacity = '1';
    });
}

function returnToMenu() {
    secondPage.classList.add('hidden');
    firstPage.classList.remove('hidden');
}

