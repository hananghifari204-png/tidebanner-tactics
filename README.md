[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/hananghifari204-png/tidebanner-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/hananghifari204-png/tidebanner-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

# Tidebanner Tactics — a turn-based tactics game

**Five banner-heroes. Three drowned maps. One Tide Crystal.** Tidebanner Tactics is a
complete turn-based tactics game in a single offline file: a **3-chapter campaign**
(Shattered Shoals → Sunken Causeway → Crown of Tides) with deployment, blessings between
maps, and a boss, the **Drowned Captain**. Every unit acts in a visible **initiative turn
order**; movement and attack ranges are painted on the grid; a **damage forecast** shows
exact damage, hit chance and counterattack before you commit; and every foe **telegraphs
its intent** above its head, so each round is a readable puzzle of positioning, cover and
timing. At the heart of every arena stands the **Tide Crystal** — end a hero's turn beside
it to gain **Banner Charge** and unleash hero abilities.

Built fresh on 14 Dec 2026 for the make.fun bounty
`best-turn-based-tactics-game-20261213-1600`. All code, art (CSS/emoji), names and sounds
(WebAudio) are original. No external assets, no network requests: `game/index.html` is a
single self-contained file that plays offline in desktop Chrome.

## Play

```sh
node serve.ts          # serves game/ at http://localhost:8080
# or simply open game/index.html in Chrome
```

- **Mouse:** click a hero, click a blue tile to move, click a red foe to see the forecast,
  click it again to strike. Click any foe to inspect its full threat range and intent.
- **Keyboard:** arrows/WASD move the cursor, `Enter` selects, `Space` waits/ends the turn,
  `Esc` cancels, `Tab` cycles foe inspection, `H` opens help.
- `?seed=<n>` starts a deterministic campaign.

## What's inside

- **5 heroes**, each with a Banner-Charge ability: Bryn the Banner Knight (Banner Slam —
  damage + shove), Moss the Reef Warden (Aegis Tide — party shield), Wren the Gale Archer
  (Gale Volley — area arrows, range 2–3), Sela the Tidecaller (Mending Tide — heal +
  cleanse), Pico the Mist Rogue (Miststep — teleport strike).
- **5 foe types**: Husk Brutes, fast Skitters, poison Spitters, hex-bolt Drowned Acolytes,
  and the Drowned Captain, whose aura strengthens adjacent foes.
- **Readable tactics**: initiative turn order bar, blue move ranges, red attack/threat
  ranges, exact damage forecasts with counterattacks, telegraphed enemy intent
  ("⚔️ 6 → Wren"), and a battle log.
- **Terrain that matters**: reef-grass and coral cover, shallows that cost 2 to cross,
  high stone (+1 damage), impassable rocks, bridges — plus **+2 flanking** damage when an
  ally stands beside your target.
- **Campaign structure**: deployment in the gold zone before each map, 5/6/6 foes across
  the three chapters, a choice of 1 of 3 blessings (from a pool of 5) after each victory,
  heroes recovering 35% HP between maps, win/lose screens with stats and restart.
- Generated sound effects with a mute toggle, floating damage numbers, help overlay.

## Balance verification

Headless-Chrome simulation of full maps with the game's own rules (greedy hero AI using
forecasts, cover, crystal charge and abilities vs the telegraphed enemy AI), 60 runs per
chapter with fresh, un-blessed heroes:

- Chapter 1, Shattered Shoals: **100% wins**, average 7.1 rounds.
- Chapter 2, Sunken Causeway: **76.7% wins**, average 15.1 rounds.
- Chapter 3, Crown of Tides: **20% wins** with fresh heroes (campaign heroes arrive with
  two blessings and recovered HP), average 15.5 rounds.

A real click-through test (title → deployment swap → battle, playing hero turns with tile
clicks through forecasts and attacks) clears Chapter 1 with zero console errors.

## Bundle layout (make.fun kit)

```
main.ts                  Node 22 entry: copies game/ + screenshots/ to /output,
                         writes /output/dossier.json via the vendored kit library
vendor/makefun-game.ts   copied unchanged from the official kit
game/index.html          the whole game (inline CSS/JS, offline)
screenshots/             4 gameplay renders (01-battle.jpg is the cover)
LICENSE                  MIT
serve.ts                 local static server for game/ (dev convenience)
```

Local check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
