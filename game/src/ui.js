// ui.js — everything LEXICON HEIST draws on screen.
//
// The game state lives in game.js; this file turns it into pixels: the
// three screens (how-to-play, the round, the results), the vault door and
// its letter slots, the 9 letter tiles, the timer bar, the found-words
// list, and the feedback a player reads after every move — floating
// points for a good word, a shake and a red flash for a bad one, and the
// vault door swinging open on a crack.

import { comboMultiplier } from './game.js';

const els = {};

function grab(id) {
  return document.getElementById(id);
}

export function initUI() {
  els.howto = grab('screen-howto');
  els.play = grab('screen-play');
  els.results = grab('screen-results');
  els.score = grab('stat-score');
  els.combo = grab('stat-combo');
  els.round = grab('stat-round');
  els.timerFill = grab('timer-fill');
  els.timerText = grab('timer-text');
  els.vaultDoor = grab('vault-door');
  els.vaultLetters = grab('vault-letters');
  els.vaultStatus = grab('vault-status');
  els.message = grab('message');
  els.currentWord = grab('current-word');
  els.tiles = grab('tiles');
  els.foundList = grab('found-list');
  els.foundCount = grab('found-count');
  els.crackedPanel = grab('cracked-panel');
  els.crackedBonus = grab('cracked-bonus');
  els.crackedNext = grab('cracked-next');
  els.resultsTitle = grab('results-title');
  els.resultsSub = grab('results-sub');
  els.resultsGrid = grab('results-grid');
  els.resultsSecret = grab('results-secret');
  els.floatLayer = grab('float-layer');
}

export function showScreen(name) {
  els.howto.classList.toggle('hidden', name !== 'howto');
  els.play.classList.toggle('hidden', name !== 'play');
  els.results.classList.toggle('hidden', name !== 'results');
}

function renderStats(state) {
  els.score.textContent = state.score.toLocaleString('en-US');
  const combo = comboMultiplier(state.streak);
  els.combo.textContent = '×' + combo;
  els.combo.classList.toggle('combo-hot', combo >= 3);
  els.round.textContent = 'Round ' + state.round;
}

function renderTimer(state) {
  const fraction = state.roundSeconds === 0 ? 0 : state.timeLeft / state.roundSeconds;
  els.timerFill.style.width = Math.max(0, fraction * 100) + '%';
  els.timerFill.classList.toggle('timer-low', state.timeLeft <= 15);
  els.timerFill.classList.toggle('timer-mid', state.timeLeft > 15 && state.timeLeft <= 30);
  els.timerText.textContent = Math.ceil(state.timeLeft) + 's';
}

function renderVault(state, justRevealed = -1) {
  els.vaultLetters.innerHTML = '';
  state.secret.split('').forEach((letter, index) => {
    const slot = document.createElement('div');
    slot.className = 'vault-slot' + (state.revealed[index] ? ' revealed' : '');
    if (index === justRevealed) slot.classList.add('flip-in');
    slot.textContent = state.revealed[index] ? letter : '?';
    els.vaultLetters.appendChild(slot);
  });
  const shown = state.revealed.filter(Boolean).length;
  els.vaultStatus.textContent = state.phase === 'cracked'
    ? 'Vault cracked!'
    : shown + ' of ' + state.secret.length + ' letters revealed';
  els.vaultDoor.classList.toggle('open', state.phase === 'cracked');
  els.vaultDoor.style.setProperty('--crack', (shown / Math.max(1, state.secret.length)).toFixed(2));
}

function renderTiles(state, onTileClick) {
  els.tiles.innerHTML = '';
  state.rack.forEach((letter, index) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile' + (state.selected.includes(index) ? ' selected' : '');
    tile.textContent = letter;
    tile.setAttribute('aria-label', 'Letter ' + letter);
    tile.addEventListener('click', () => onTileClick(index));
    els.tiles.appendChild(tile);
  });
}

function renderCurrentWord(state) {
  const word = state.selected.map((i) => state.rack[i]).join('');
  els.currentWord.textContent = word === '' ? '· · ·' : word;
  els.currentWord.classList.toggle('word-ready', word.length >= 4);
}

function renderFoundWords(state) {
  els.foundCount.textContent = state.foundWords.length + ' found';
  els.foundList.innerHTML = '';
  for (const entry of state.foundWords) {
    const chip = document.createElement('span');
    chip.className = 'found-chip';
    chip.innerHTML = '';
    const wordEl = document.createElement('strong');
    wordEl.textContent = entry.word;
    const pointsEl = document.createElement('em');
    pointsEl.textContent = '+' + entry.points;
    chip.appendChild(wordEl);
    chip.appendChild(pointsEl);
    els.foundList.appendChild(chip);
  }
}

export function renderState(state, onTileClick, justRevealed = -1) {
  renderStats(state);
  renderTimer(state);
  renderVault(state, justRevealed);
  renderTiles(state, onTileClick);
  renderCurrentWord(state);
  renderFoundWords(state);
}

export function renderTimerOnly(state) {
  renderTimer(state);
}

export function showMessage(text, kind = 'info') {
  els.message.textContent = text;
  els.message.className = 'message message-' + kind;
}

export function floatPoints(points) {
  const floater = document.createElement('span');
  floater.className = 'floater';
  floater.textContent = '+' + points;
  els.floatLayer.appendChild(floater);
  setTimeout(() => floater.remove(), 1200);
}

export function shakeCurrentWord() {
  els.currentWord.classList.remove('shake');
  void els.currentWord.offsetWidth;
  els.currentWord.classList.add('shake');
}

export function celebrateTiles() {
  els.tiles.classList.remove('celebrate');
  void els.tiles.offsetWidth;
  els.tiles.classList.add('celebrate');
}

export function showCrackedPanel(bonus, nextRound, nextSeconds, nextLength) {
  els.crackedBonus.textContent = '+' + bonus.toLocaleString('en-US') + ' bonus';
  els.crackedNext.textContent =
    'Round ' + nextRound + ': a ' + nextLength + '-letter secret, ' + nextSeconds + ' seconds.';
  els.crackedPanel.classList.remove('hidden');
}

export function hideCrackedPanel() {
  els.crackedPanel.classList.add('hidden');
}

export function renderResults(stats) {
  els.resultsTitle.textContent = stats.roundsCracked > 0 ? 'HEIST COMPLETE' : 'VAULT SEALED';
  els.resultsSub.textContent = stats.roundsCracked > 0
    ? 'You cracked ' + stats.roundsCracked + (stats.roundsCracked === 1 ? ' vault' : ' vaults') + ' before the clock ran out.'
    : 'The clock ran out and the vault stayed shut. The loot is still in there…';
  const rows = [
    ['Final score', stats.score.toLocaleString('en-US')],
    ['Vaults cracked', String(stats.roundsCracked)],
    ['Words found', String(stats.wordsFound)],
    ['Longest word', stats.longestWord],
    ['Accuracy', stats.accuracy + '%'],
    ['Best combo', '×' + stats.bestCombo],
  ];
  els.resultsGrid.innerHTML = '';
  for (const [label, value] of rows) {
    const cell = document.createElement('div');
    cell.className = 'result-cell';
    const labelEl = document.createElement('span');
    labelEl.textContent = label;
    const valueEl = document.createElement('strong');
    valueEl.textContent = value;
    cell.appendChild(labelEl);
    cell.appendChild(valueEl);
    els.resultsGrid.appendChild(cell);
  }
  els.resultsSecret.textContent = 'The vault hid: ' + stats.secret;
}
