// rack.js — builds the 9 letter tiles a round is played with.
//
// The rack always contains every letter of the vault's secret word, so the
// secret can in principle be spelled from the tiles, plus filler letters
// chosen to keep at least three vowels on the rack. makeLetterRack retries
// the fillers until the rack can form a healthy number of dictionary words,
// so no round starts starved of playable words.

import { DICTIONARY } from './wordlist.js';

const VOWELS = 'AEIOU';
const FILLER_VOWELS = 'EEEAAIIOOU';
const FILLER_CONSONANTS = 'RSTNLCDPMGHBFYWKV';

export function shuffleLetters(letters) {
  const shuffled = [...letters];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function pickFrom(pool) {
  return pool[Math.floor(Math.random() * pool.length)];
}

function countVowels(letters) {
  return letters.filter((letter) => VOWELS.includes(letter)).length;
}

export function countFormableWords(rackLetters) {
  const available = {};
  for (const letter of rackLetters) {
    available[letter] = (available[letter] || 0) + 1;
  }
  let count = 0;
  for (const word of DICTIONARY) {
    if (word.length < 4 || word.length > rackLetters.length) continue;
    const needed = {};
    let fits = true;
    for (const ch of word.toUpperCase()) {
      needed[ch] = (needed[ch] || 0) + 1;
      if (needed[ch] > (available[ch] || 0)) { fits = false; break; }
    }
    if (fits) count++;
  }
  return count;
}

export function makeLetterRack(secretWord) {
  let best = null;
  for (let attempt = 0; attempt < 24; attempt++) {
    const letters = [...secretWord];
    while (countVowels(letters) < 3 && letters.length < 9) {
      letters.push(pickFrom(FILLER_VOWELS));
    }
    while (letters.length < 9) {
      letters.push(Math.random() < 0.3 ? pickFrom(FILLER_VOWELS) : pickFrom(FILLER_CONSONANTS));
    }
    const formable = countFormableWords(letters);
    if (!best || formable > best.formable) best = { letters, formable };
    if (formable >= 30) break;
  }
  return shuffleLetters(best.letters);
}

export function demoLetterRack() {
  return ['G', 'R', 'E', 'A', 'T', 'S', 'U', 'R', 'E'];
}
