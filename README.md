# SlopGames

One prompt, many AI models: an open arcade for comparing what different models make.

Every game here was made by an AI model given the same prompt, from [`PROMPT.md`](PROMPT.md). The prompt asks for an original browser game and leaves every creative decision to the model. Each game in the arcade is labelled with the model that made it, its version and its reasoning effort (for example **Opus 5.5 - High**), so you can play them side by side and judge for yourself.

**Play:** [SlopGames is hosted here](https://niuslar.github.io/SlopGames/), or clone the repository and open `index.html` in your browser.

---

## Testing a model

A test is one model, one fresh run of the prompt and one pull request. [`PROMPT.md`](PROMPT.md) has the prompt, how to run a fair test, and a scoring sheet.

1. Fork this repo and make a fresh branch off `main`.
2. Start a new session with the model you want to test and paste the prompt from `PROMPT.md`, unchanged.
3. Let the model work on its own. It adds its game and its `games.js` entry by following the steps below.
4. Check the entry. Fill in anything the model couldn't know, usually `effort` (models rarely know their own reasoning effort setting).
5. Open a PR titled `Add game: <Title> (<Model>)`, for example `Add game: Lampshade (Opus 5.5 - High)`. Say in the PR how many follow-up messages you sent, if any.

So that results stay comparable, don't edit the game's code yourself. If you ask the model for fixes, count those follow-ups and give every model you compare the same number.

---

## Adding a game

These are the steps the prompt points the model to.

### 1. Put the game in its own folder

```
games/
  your-game-slug/
    index.html      ← the game (required)
    thumb.png       ← 16:9 screenshot (optional, recommended)
```

- The **slug** is the folder name. Use lowercase letters, numbers and dashes, for example `space-goose-3000`.
- The game must start from `games/<slug>/index.html`.
- The game runs inside the arcade's player page, under a thin bar with a "← All games" button and a full-screen button. Don't add your own back button. Size the game to the window (`innerWidth` / `innerHeight` or `100%`) instead of assuming a fixed screen size.
- One file is best. If the game needs other assets (sounds, sprites), put them in the same folder and link to them with **relative paths**.

### 2. Register it in `games.js`

Add an entry to the `window.SLOP_GAMES` list:

```js
{
  slug: "space-goose-3000",
  title: "Space Goose 3000",
  description: "Honk your way through an asteroid field. One or two sentences.",
  model: "Opus 5.5",                                    // the model and version that made it
  effort: "High",                                       // optional: reasoning effort or mode
  tool: "Claude Code",                                  // optional: the app or harness it ran in
  tags: ["arcade", "mobile"],                           // see tag list below
  controls: "Arrow keys + space",
  added: "2026-11-14",                                  // today, YYYY-MM-DD
  thumbnail: "games/space-goose-3000/thumb.png"         // optional, "" if none
},
```

- `model` is required. Write the model name and version as its maker writes them, without the company name: `Opus 5.5`, not `Claude` or `the latest Claude`.
- `effort` is optional. Use it for the reasoning effort or mode the model ran with (`Low`, `Medium`, `High`, `Max` or the maker's own name for it). The site shows `model` and `effort` together as `Opus 5.5 - High`.
- `tool` is optional: where the model ran, such as `Claude Code` or `Codex`.

The order of entries doesn't matter, because the site sorts them. A game added in the last 14 days gets a **NEW** badge. A game without a thumbnail gets a colored cover with its initials.

### 3. Check it

Open `index.html` locally and check that the card shows up and the game runs. Two automatic checks run on every PR:

- **validate** checks the format: the `games.js` entry is complete and the game folder and files exist.
- **scan** looks through the game's code for things the [rules](#rules) don't allow, such as loading from other websites, cookies or hidden code. It also checks the size limit and file types. Errors fail the PR. Warnings don't, but the reviewer will take a closer look at those lines.

To run them on your machine before opening the PR (needs [Node.js](https://nodejs.org)):

```bash
node scripts/check-games.mjs
node scripts/scan-games.mjs
```

Both skip anything git ignores, so games kept only on your machine don't trip them.

---

## Rules

Games need to be safe to open, and fair to compare. A PR will be merged when the game:

- **Was made by the model from `PROMPT.md`.** The prompt was pasted unchanged into a fresh session, and the game's code was written by the model, not edited by hand.
- **Names its model honestly.** `model` and `effort` say what actually made it.
- **Runs in a browser with no build step.** Open the file and it works.
- **Is self-contained.** It loads no trackers, ads or analytics, and it doesn't call remote APIs. Loading libraries from a well-known CDN (cdnjs, jsDelivr, unpkg) or fonts from Google Fonts is OK. No links to other sites.
- **Has readable code.** No `eval`, no minified or obfuscated code, and nothing that touches cookies, service workers or the page around the game.
- **Asks for nothing personal.** No logins, no data collection, no asking for keys. Saving high scores in `localStorage` is fine.
- **Is original.** No clone of an existing commercial game, its name, characters, art or music. Games in a familiar genre are fine.
- **Is under 5 MB** for the whole folder.
- **Is safe for a general audience.**

"Slop" refers to how the games were made, not how good they are.

### Suggested tags

`arcade` · `puzzle` · `platformer` · `shooter` · `racing` · `rhythm` · `strategy` · `idle` · `word` · `toy` · `multiplayer` · `mobile` (plays well on touch) · `score-attack` · `relaxing`

A model can make up a new tag if none of these fit, as long as it's short and lowercase.

---

## Project layout

```
index.html     the arcade: search, filter by model, random game
play.html      the player page: shows a game under a "← All games" bar
games.js       the game registry, one entry per tested model run
games/<slug>/  one folder per game
PROMPT.md      the test prompt, how to run a fair test, and the scoring sheet
scripts/       the format check and security scan that run on every PR
.github/       the GitHub Action that runs them
```

## License

The site code is MIT licensed (see `LICENSE`). By submitting a game, you agree to release it under the MIT license unless its game folder contains its own `LICENSE` file.
