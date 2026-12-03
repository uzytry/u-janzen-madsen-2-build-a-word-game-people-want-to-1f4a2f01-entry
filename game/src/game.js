// game.js — the rules and state of LEXICON HEIST.
//
// A round hides a secret word in the vault and deals 9 letter tiles that
// contain the secret's letters. The player builds words of 4+ letters from
// the tiles: a real word scores length-squared times the combo multiplier
// and flips one hidden letter of the secret face-up; a wrong word breaks
// the combo. Guessing the secret cracks the vault for a time bonus and
// starts a harder round; a wrong guess costs 5 seconds. When the clock
// runs out the heist ends and the results screen totals everything up.
// This file owns the state and the rules; ui.js only draws what it says.

import { isDictionaryWord } from './wordlist.js';
import { pickSecretWord, resetSecretPool, roundConfig, demoSecretWord } from './secrets.js';
import { makeLetterRack, demoLetterRack } from './rack.js';

export const MIN_WORD_LENGTH = 4;
export const WRONG_CRACK_PENALTY_SECONDS = 5;

export function comboMultiplier(streak) {
  return Math.min(5, 1 + Math.floor(Math.max(0, streak - 1) / 2));
}

export function wordPoints(word, streak) {
  return word.length * word.length * comboMultiplier(streak);
}

export function createGame(callbacks) {
  const state = {
    phase: 'idle',
    round: 1,
    score: 0,
    secret: '',
    revealed: [],
    rack: [],
    selected: [],
    foundWords: [],
    streak: 0,
    bestCombo: 1,
    attempts: 0,
    validAttempts: 0,
    roundsCracked: 0,
    longestWord: '',
    timeLeft: 0,
    roundSeconds: 0,
    demo: false,
  };
  let timerId = null;

  function emit() {
    callbacks.onStateChange(state);
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    if (state.demo) return;
    timerId = setInterval(() => {
      state.timeLeft = Math.max(0, state.timeLeft - 0.1);
      callbacks.onTick(state);
      if (state.timeLeft <= 0) endHeist();
    }, 100);
  }

  function startRound(round) {
    const config = roundConfig(round);
    state.round = round;
    state.secret = pickSecretWord(round);
    state.rack = makeLetterRack(state.secret);
    state.revealed = state.secret.split('').map(() => false);
    state.selected = [];
    state.foundWords = [];
    state.streak = 0;
    state.roundSeconds = config.seconds;
    state.timeLeft = config.seconds;
    state.phase = 'playing';
    startTimer();
    emit();
  }

  function startGame() {
    resetSecretPool();
    state.score = 0;
    state.attempts = 0;
    state.validAttempts = 0;
    state.roundsCracked = 0;
    state.longestWord = '';
    state.bestCombo = 1;
    state.demo = false;
    startRound(1);
  }

  function currentWord() {
    return state.selected.map((index) => state.rack[index]).join('');
  }

  function selectTile(index) {
    if (state.phase !== 'playing') return;
    if (state.selected.includes(index)) return;
    state.selected.push(index);
    emit();
  }

  function deselectTile(index) {
    if (state.phase !== 'playing') return;
    state.selected = state.selected.filter((i) => i !== index);
    emit();
  }

  function clearSelection() {
    state.selected = [];
    emit();
  }

  function typeLetter(letter) {
    if (state.phase !== 'playing') return;
    const wanted = letter.toUpperCase();
    const index = state.rack.findIndex(
      (tile, i) => tile === wanted && !state.selected.includes(i),
    );
    if (index !== -1) selectTile(index);
  }

  function backspace() {
    if (state.phase !== 'playing') return;
    state.selected.pop();
    emit();
  }

  function revealRandomLetter() {
    const hidden = state.revealed
      .map((shown, i) => (shown ? -1 : i))
      .filter((i) => i !== -1);
    if (hidden.length === 0) return -1;
    const index = hidden[Math.floor(Math.random() * hidden.length)];
    state.revealed[index] = true;
    return index;
  }

  function submitWord() {
    if (state.phase !== 'playing') return;
    const word = currentWord();
    if (word.length < MIN_WORD_LENGTH) {
      callbacks.onWordRejected('too-short', word);
      return;
    }
    if (word === state.secret) {
      crackVault(word);
      return;
    }
    state.attempts++;
    if (state.foundWords.some((entry) => entry.word === word)) {
      callbacks.onWordRejected('duplicate', word);
      state.selected = [];
      emit();
      return;
    }
    if (!isDictionaryWord(word)) {
      state.streak = 0;
      callbacks.onWordRejected('not-a-word', word);
      state.selected = [];
      emit();
      return;
    }
    state.validAttempts++;
    state.streak++;
    state.bestCombo = Math.max(state.bestCombo, comboMultiplier(state.streak));
    const points = wordPoints(word, state.streak);
    state.score += points;
    if (word.length > state.longestWord.length) state.longestWord = word;
    state.foundWords.unshift({ word, points });
    const revealedIndex = revealRandomLetter();
    const allRevealed = state.revealed.every(Boolean);
    state.selected = [];
    callbacks.onWordAccepted(word, points, revealedIndex, allRevealed);
    emit();
  }

  function crackVault(guess) {
    if (state.phase !== 'playing') return;
    const attempt = (guess || '').trim().toUpperCase();
    if (attempt.length === 0) return;
    if (attempt === state.secret) {
      const bonus = 500 + Math.round(state.timeLeft) * 10;
      state.score += bonus;
      state.roundsCracked++;
      state.revealed = state.revealed.map(() => true);
      state.phase = 'cracked';
      stopTimer();
      callbacks.onCracked(bonus);
      emit();
      return;
    }
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_CRACK_PENALTY_SECONDS);
    callbacks.onCrackFailed();
    emit();
    if (state.timeLeft <= 0) endHeist();
  }

  function nextRound() {
    if (state.phase !== 'cracked') return;
    startRound(state.round + 1);
  }

  function pauseTimer() {
    stopTimer();
  }

  function resumeTimer() {
    if (state.phase === 'playing') startTimer();
  }

  function endHeist() {
    stopTimer();
    state.phase = 'over';
    callbacks.onGameOver(heistStats());
    emit();
  }

  function heistStats() {
    return {
      score: state.score,
      roundsCracked: state.roundsCracked,
      roundReached: state.round,
      wordsFound: state.validAttempts,
      longestWord: state.longestWord || '—',
      accuracy: state.attempts === 0 ? 100 : Math.round((state.validAttempts / state.attempts) * 100),
      bestCombo: state.bestCombo,
      secret: state.secret,
    };
  }

  function loadDemoRound() {
    state.demo = true;
    state.phase = 'playing';
    state.round = 2;
    state.score = 1840;
    state.secret = demoSecretWord();
    state.rack = demoLetterRack();
    state.revealed = [false, false, true, false, false, true, false, true];
    state.selected = [0, 1, 2];
    state.foundWords = [
      { word: 'GREAT', points: 75 },
      { word: 'TRUE', points: 64 },
      { word: 'GATE', points: 48 },
      { word: 'RATE', points: 48 },
      { word: 'SURE', points: 32 },
    ];
    state.streak = 5;
    state.bestCombo = 3;
    state.attempts = 6;
    state.validAttempts = 5;
    state.roundsCracked = 1;
    state.longestWord = 'GREAT';
    state.roundSeconds = 75;
    state.timeLeft = 47;
    emit();
  }

  function loadDemoResults() {
    loadDemoRound();
    state.phase = 'over';
    state.score = 3265;
    state.roundsCracked = 2;
    state.round = 3;
    state.attempts = 23;
    state.validAttempts = 19;
    state.longestWord = 'TREASURE';
    state.bestCombo = 4;
    callbacks.onGameOver(heistStats());
    emit();
  }

  return {
    state,
    startGame,
    startRound,
    nextRound,
    selectTile,
    deselectTile,
    clearSelection,
    typeLetter,
    backspace,
    currentWord,
    submitWord,
    crackVault,
    pauseTimer,
    resumeTimer,
    heistStats,
    loadDemoRound,
    loadDemoResults,
  };
}
