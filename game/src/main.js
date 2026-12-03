// main.js — wires LEXICON HEIST together.
//
// Creates the game from game.js, hands its state to ui.js to draw, and
// routes the player's mouse and keyboard into the game: clicking tiles,
// typing letters, Enter to play a word, Backspace to undo, Escape to
// clear, and the Crack the Vault button for secret-word guesses. It also
// reads the ?shot= / ?demo= address flags that stage the three
// screenshots (start screen, a round in progress, the results).

import { createGame } from './game.js';
import { roundConfig } from './secrets.js';
import { shuffleLetters } from './rack.js';
import {
  initUI, showScreen, renderState, renderTimerOnly, showMessage,
  floatPoints, shakeCurrentWord, celebrateTiles,
  showCrackedPanel, hideCrackedPanel, renderResults,
} from './ui.js';

initUI();

let lastRevealed = -1;

function onTileClick(index) {
  if (game.state.selected.includes(index)) game.deselectTile(index);
  else game.selectTile(index);
}

const game = createGame({
  onStateChange(state) {
    renderState(state, onTileClick, lastRevealed);
    lastRevealed = -1;
  },
  onTick(state) {
    renderTimerOnly(state);
  },
  onWordAccepted(word, points, revealedIndex, allRevealed) {
    lastRevealed = revealedIndex;
    floatPoints(points);
    celebrateTiles();
    if (allRevealed) {
      showMessage('Every letter is face-up — crack the vault!', 'good');
    } else {
      showMessage(word + '! +' + points + ' — a vault letter flips open.', 'good');
    }
  },
  onWordRejected(reason, word) {
    if (reason === 'too-short') {
      showMessage('Words need at least 4 letters.', 'warn');
    } else if (reason === 'duplicate') {
      showMessage(word + ' is already in your loot list.', 'warn');
    } else {
      showMessage(word + ' is not a word — combo broken.', 'bad');
      shakeCurrentWord();
    }
  },
  onCrackFailed() {
    showMessage('Wrong code — 5 seconds lost.', 'bad');
    shakeCurrentWord();
  },
  onCracked(bonus) {
    const next = roundConfig(game.state.round + 1);
    showMessage('VAULT CRACKED! The loot is yours.', 'good');
    showCrackedPanel(bonus, game.state.round + 1, next.seconds, next.secretLength);
  },
  onGameOver(stats) {
    renderResults(stats);
    showScreen('results');
  },
});

function startHeist() {
  hideCrackedPanel();
  game.startGame();
  showScreen('play');
  showMessage('Build a word of 4+ letters from the tiles.', 'info');
  document.getElementById('crack-input').value = '';
}

function attemptCrack() {
  const input = document.getElementById('crack-input');
  game.crackVault(input.value);
  input.value = '';
  input.blur();
}

document.getElementById('btn-start').addEventListener('click', startHeist);
document.getElementById('btn-again').addEventListener('click', startHeist);
document.getElementById('btn-enter').addEventListener('click', () => game.submitWord());
document.getElementById('btn-clear').addEventListener('click', () => game.clearSelection());
document.getElementById('btn-shuffle').addEventListener('click', () => {
  game.state.rack = shuffleLetters(game.state.rack);
  game.clearSelection();
});
document.getElementById('btn-crack').addEventListener('click', attemptCrack);
document.getElementById('btn-next-round').addEventListener('click', () => {
  hideCrackedPanel();
  game.nextRound();
  showMessage('New vault, new secret. Build a word!', 'info');
});
document.getElementById('btn-help').addEventListener('click', () => {
  game.pauseTimer();
  showScreen('howto');
  document.getElementById('btn-start').textContent = 'BACK TO THE HEIST';
});
document.getElementById('crack-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    attemptCrack();
  }
  event.stopPropagation();
});

document.addEventListener('keydown', (event) => {
  const onHowto = !document.getElementById('screen-howto').classList.contains('hidden');
  const onResults = !document.getElementById('screen-results').classList.contains('hidden');
  if (onHowto && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    if (game.state.phase === 'playing' || game.state.phase === 'cracked') {
      game.resumeTimer();
      showScreen('play');
    } else {
      startHeist();
    }
    return;
  }
  if (onResults && event.key === 'Enter') {
    startHeist();
    return;
  }
  if (game.state.phase === 'cracked' && event.key === 'Enter') {
    hideCrackedPanel();
    game.nextRound();
    showMessage('New vault, new secret. Build a word!', 'info');
    return;
  }
  if (game.state.phase !== 'playing') return;
  if (event.key === 'Enter') {
    event.preventDefault();
    game.submitWord();
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    game.backspace();
  } else if (event.key === 'Escape') {
    game.clearSelection();
  } else if (/^[a-zA-Z]$/.test(event.key)) {
    game.typeLetter(event.key);
  }
});

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot') || params.get('demo');
if (shot === 'play' || shot === '1') {
  game.loadDemoRound();
  showScreen('play');
  showMessage('GREAT! +75 — a vault letter flips open.', 'good');
} else if (shot === 'end' || shot === 'results') {
  game.loadDemoResults();
} else {
  showScreen('howto');
}
