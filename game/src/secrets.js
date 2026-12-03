// secrets.js — the vault words and the round ladder for LEXICON HEIST.
//
// Every round hides one secret word inside the vault. Round 1 hides a
// 7-letter word with 90 seconds on the clock; cracking it opens round 2
// with an 8-letter word and 75 seconds, and later rounds keep the longer
// word while the clock tightens. pickSecretWord(round) chooses the word,
// roundConfig(round) says how long the round lasts.

const SEVEN_LETTER_SECRETS = [
  'DIAMOND', 'EMERALD', 'JACKPOT', 'FORTUNE', 'MYSTERY', 'CAPTURE',
  'PHANTOM', 'SMUGGLE', 'CRIMSON', 'LANTERN', 'SILENCE', 'JEWELRY',
  'BANDITS', 'HARBORS', 'CASTLES', 'KINGDOM', 'PIRATES', 'OUTLAWS',
];

const EIGHT_LETTER_SECRETS = [
  'TREASURE', 'SAPPHIRE', 'MIDNIGHT', 'ESCAPADE', 'FORTRESS', 'PLATINUM',
  'SPARKLES', 'TREASURY', 'DIAMONDS', 'EMERALDS', 'FORTUNES', 'GLITTERY',
  'VAULTING', 'RICHNESS', 'CAPTIVES', 'PHANTOMS', 'SMUGGLER', 'LANTERNS',
];

const usedSecrets = new Set();

export function roundConfig(round) {
  if (round <= 1) return { secretLength: 7, seconds: 90 };
  if (round === 2) return { secretLength: 8, seconds: 75 };
  return { secretLength: 8, seconds: Math.max(45, 75 - (round - 2) * 10) };
}

export function pickSecretWord(round) {
  const pool = roundConfig(round).secretLength === 7
    ? SEVEN_LETTER_SECRETS
    : EIGHT_LETTER_SECRETS;
  const fresh = pool.filter((word) => !usedSecrets.has(word));
  const choices = fresh.length > 0 ? fresh : pool;
  const word = choices[Math.floor(Math.random() * choices.length)];
  usedSecrets.add(word);
  return word;
}

export function resetSecretPool() {
  usedSecrets.clear();
}

export function demoSecretWord() {
  return 'TREASURE';
}
