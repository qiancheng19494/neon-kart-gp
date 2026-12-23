# 🏎️ Neon Kart GP — 霓虹卡丁大奖赛

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/qiancheng19494/neon-kart-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/qiancheng19494/neon-kart-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A neon kart racer in a single offline HTML file. Three laps against
**five AI rivals** on a floodlit oval: drift the corners, grab the
**star pickups** for a boost, stay off the grass (it drags you down),
and cross the finish first.

## How to play

Open `game/index.html` in any browser. No network, no build step.

- **↑ / W** throttle, **↓ / S** brake & reverse, **← → / A D** steer
- **Space** drift — faster through corners, with tyre smoke
- **P** pause, **R** restart, **M** mute; touch buttons on mobile
- 3/2/1 countdown (jump the start and you are held), lap counter,
  live position, race clock, best lap saved locally, finish order

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, one file).
- `screenshots/` — title, countdown and mid-race renders.
- `main.ts` — packages `game/` + `screenshots/` into `MAKEFUN_OUTPUT_DIR`
  (or `/output`) and writes `dossier.json` via `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — make.fun's dossier library, vendored as-is.

## Packaging

```sh
MAKEFUN_OUTPUT_DIR=/tmp/neon-kart-out node main.ts
```
