// SlopGames registry: one entry per game, each made by an AI model from the prompt in PROMPT.md.
// To add a result: copy an entry, change the fields, and put the game at games/<slug>/index.html.
// See README.md for the full guide.
window.SLOP_GAMES = [
  {
    slug: "puffskip",
    title: "Puffskip",
    description: "Bank a little pufferfish through a trail of pearls. Puff up mid-swim to grab a whole cluster, dodge prickly urchins and chase a perfect streak.",
    model: "GPT-6.3 Astra",
    effort: "High",
    tool: "Codex",
    tags: ["arcade", "puzzle", "score-attack", "mobile"],
    controls: "Drag to aim and release to swim. Tap mid-swim to puff up and stop. Or turn with the arrows and press Space to swim or puff. P pauses, M mutes.",
    added: "2026-12-14",
    thumbnail: "games/puffskip/thumb.png"
  },
  {
    slug: "lampshade",                 // folder name under games/ (lowercase, dashes)
    title: "Lampshade",
    description: "Smudge is a shadow puppet who can only stand on shadows. You don't steer him: you move the lamp, and every shadow on the theatre wall slides with it. Line up the next step, fling him over gaps and keep him out of the footlights.",
    model: "Opus 5.5",                 // the model and version that made it
    effort: "High",                    // optional: reasoning effort or mode, if the model has one
    tool: "Claude Code",               // optional: where the model ran
    tags: ["arcade", "platformer", "score-attack", "mobile"],
    controls: "Move the mouse, drag on touch, or arrow keys / WASD to move the lamp. P pauses, M mutes.",
    added: "2026-12-14",               // YYYY-MM-DD
    thumbnail: "games/lampshade/thumb.png"  // optional: 16:9 image inside the game's folder
  },
];
