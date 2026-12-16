# Twin Lanterns — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/1556316187/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/1556316187/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An entry in the make.fun [best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) bounty.

Two near-identical pictures side by side, a handful of quiet changes, and a
lantern-lit countdown. Twin Lanterns is a spot-the-difference game with five
hand-built procedural SVG scenes — a night market, a harbor at dusk, a tea
garden, an old station platform and an autumn festival hill. Click a
difference on either picture to ring it in gold; quick finds build a combo,
wrong clicks cost five seconds, and hints circle a region for a price.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

The game is plain static files under `game/` and runs offline in a desktop
browser. Mouse and keyboard both work: arrows move the ring, Enter marks,
H asks for a hint, P pauses, M mutes.

## Layout

- `game/` — the game itself (`index.html`, `styles.css`, `src/` modules:
  scene builders, planted differences, rendering, state, HUD, input, audio)
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json`
- `screenshots/` — real screenshots of the game in a browser
- `vendor/makefun-game.ts` — the make.fun dossier library from the kit

Licensed under the MIT License; see `LICENSE`.
