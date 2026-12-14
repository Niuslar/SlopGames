# Model test prompt

Give the same prompt to different AI models and compare the games they make. This prompt is the only way games get into SlopGames: every game on the site was made from it.

## Running a fair test

- Start each model from a fresh branch off `main`, in a new session, so it can't see another model's attempt.
- Paste the prompt as it is. Change nothing between models.
- Judge the first result. If you send follow-ups (bug fixes, polish), count them and give every model the same number.
- Note the model version, the tool it ran in (Claude Code, Codex, etc.) and any settings such as reasoning effort. Before opening the PR, check the game's `games.js` entry: `model` is the model and version (`Opus 5.5`), `effort` is the reasoning effort or mode if it has one (`High`), and `tool` is where it ran. Models often don't know their own effort setting, so fill that in yourself.

## The prompt

Copy everything in the block below.

```text
Create an original browser game for this repository. You have full creative
freedom: genre, theme, mechanics, art style, sound and name are all your call.

Make the most impressive, fun and distinctive game you can. It should show what
you are capable of, so don't settle for the first safe idea. A player should
understand it within seconds, want to play it again, and remember it afterwards.

Work on your own. Don't ask me questions; make the decisions yourself.

Requirements:
- Read README.md and follow its rules and its steps for adding a game.
- Don't open the other games' folders under games/. I want your own ideas, not
  a variation on what is already there.
- The game must be original: no clone of an existing game, and no borrowed
  names, characters, art or music.
- It lives in games/<your-slug>/, starting at index.html, with no build step.
- It must work on desktop (keyboard or mouse) and on a phone (touch), at any
  window size.
- Add a 16:9 thumbnail and an entry in games.js. Set model to your exact model
  name and version, and tool to the app or harness you are running in. Leave
  effort out unless you know your reasoning effort setting.

Before you finish:
- Play it in a browser if you can, on a desktop and a phone-sized screen, and
  fix what is broken, confusing or boring.
- Run `node scripts/check-games.mjs` and `node scripts/scan-games.mjs` and fix
  any errors.
- Don't commit or push.

Finish with a short summary: the idea, the controls, what you're proudest of,
what you weren't able to test, and what you would improve with more time.
```

## Scoring

Play each game on desktop and phone, then score each line from 1 to 5.

| Criterion | What to look for |
| --- | --- |
| Works | Starts first time, no bugs or dead ends, restart works |
| Fun | You want another go |
| Originality | The idea feels new, not a familiar game reskinned |
| Look and sound | Consistent style, clear feedback, more than placeholder shapes |
| Controls | Responsive and obvious on both keyboard and touch |
| Clarity | You know what to do without reading the code |
| Instructions | Followed the README and the prompt, and reported honestly |

## Results

Write the model the way the site shows it: model and version, then effort, e.g. `Opus 5.5 - High`.

| Date | Model | Tool | Game | Follow-ups | Score (/35) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |
