[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/uzytry/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/uzytry/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# LEXICON HEIST

Crack the vault with words. A 90-second word heist for desktop Chrome:
build words from 9 letter tiles, flip the vault's secret letters face-up
one word at a time, chain combos, and guess the secret word before the
clock runs out.

## How to play

- Build words of 4+ letters from the 9 tiles — click tiles or just type.
- Every real word scores (letters² × combo) and reveals one letter of the
  vault's secret word.
- Chain words without a miss to raise the combo multiplier, up to ×5.
  A wrong word breaks the combo.
- Guess the secret word to crack the vault: a bonus of 500 + 10 per
  second left, then a harder vault (8-letter secret, 75 seconds).
- A wrong guess costs 5 seconds. When the clock runs out, the heist ends
  and the results screen totals your score, words, accuracy and best combo.

Controls: click or type letters · Enter plays a word · Backspace undoes ·
Esc clears.

## Run it

The game is static files under `game/` — serve that folder with any static
HTTP server and open `index.html`. With Node:

```
node serve.ts
```

then open http://localhost:8080.

## Hand-in

`node main.ts` copies `game/` and `screenshots/` to the output folder
(`/output`, or `$MAKEFUN_OUTPUT_DIR` locally) and writes `dossier.json`
with the vendored make.fun library in `vendor/makefun-game.ts`.

## Source layout

- `game/src/wordlist.js` — the dictionary: common English words plus
  regular inflections, built at load.
- `game/src/secrets.js` — the vault words and the round ladder.
- `game/src/rack.js` — builds each round's 9 letter tiles.
- `game/src/game.js` — rules and state: rounds, scoring, combo, timer.
- `game/src/ui.js` — everything drawn on screen.
- `game/src/main.js` — input wiring and screenshot staging flags.
