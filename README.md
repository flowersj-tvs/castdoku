# Castdoku

A logic puzzle for theatre classrooms. The grid is a stage seen from above. Use the clues to work out where every actor was standing, then name the scene-stealer.

Castdoku is built to teach stage directions. Every clue is written from the actor's point of view, so solving a puzzle means reading stage left and stage right, upstage and downstage, and the layout of a set the way a performer would.

## Credit

Castdoku is inspired by [Murdoku](https://murdoku.com/), the murder mystery logic puzzle created by Manuel Garand. The core idea belongs to Murdoku: one person in every row and every column, areas on a floor plan, one clue per character, and a final deduction about who was alone with whom.

This project is not affiliated with or endorsed by Murdoku. It is not meant to replace or compete with it. It borrows the idea to make a version for theatre education, with its own puzzles and code. If you enjoy this kind of puzzle, go play the original and buy the books.

## How it works

- One actor stands in every row and every column.
- The stage is divided into scenes, such as the Saloon or the Castle. Each coloured block is one scene.
- Actors can sit on seats and stand on open floor. Other scenery is in the way.
- Each actor has one clue. The Lead's clue is always the same: she was alone with the scene-stealer.
- Place everyone, check the blocking, then name the scene-stealer.

The words the clues use:

| Word | Meaning |
|---|---|
| stage left / stage right | The actor's left and right while facing the audience. Stage left is on the right side of the screen. |
| upstage / downstage | Upstage is toward the back wall. Downstage is toward the audience. |
| beside | Sharing a side, not just a corner, and in the same scene. |
| alone | Nobody else is in that scene. |
| alone with | Only those two actors are in the scene. |

The same list is in the game under How to play.

## Playing

Play it in your browser: https://flowersj-tvs.github.io/castdoku/

To run it yourself, open `index.html` in a browser. There is nothing to install and nothing to build.

- Click an actor card, then click a square to pencil in a possibility.
- Double-click a square, or press and hold it, to place the actor there.
- Use the ✕ tool to mark squares where nobody can be. Drag to mark several at once.
- The Eraser clears a square. Hold the Eraser button to clear the whole stage.
- Undo takes back the last move.

## Puzzles

| # | Title | Genre | Size | Level |
|---|---|---|---|---|
| 1 | High Noon | Western | 5×5 | Easy |
| 2 | Once Upon a Stage | Fairy tale | 7×7 | Medium |

## Checking a puzzle

Every puzzle should have exactly one solution. With [Node.js](https://nodejs.org/) installed, run:

```
node verify.js
```

The script reads the puzzle data and the rules straight out of `index.html`, tries every legal arrangement, and reports how many satisfy all the clues. It exits with an error if any puzzle has zero solutions or more than one.

## Adding a puzzle

Puzzles live in the `PUZZLES` list near the top of the script in `index.html`, between the `CORE-START` and `CORE-END` markers. A puzzle is a scene map, a list of scenery, and a list of actors. Each clue has two parts: the sentence the player reads, and a short list of tests the game uses to check it. Keep the two in step, then run `node verify.js`.

## Generating puzzles

`generate.js` makes new puzzles for a stage that already exists. It keeps the scenes, scenery, and cast, then invents where everyone stands and writes one clue per actor.

```
node generate.js high-noon 10 1
```

The three values are the stage, how many puzzles to make, and a seed number. The same seed gives the same puzzles. The results go into `puzzles-generated.js`, which the game loads after its hand-built puzzles.

Every generated puzzle has exactly one solution. Each is also graded by solvers that work the way a person would:

- **Easy:** actors can be placed one at a time, each from their own clue and whoever is already on the stage.
- **Medium:** needs pencil marks and cross-checking several clues, but no guessing.
- **Hard:** needs at least one "suppose she stood here" step.

The generator builds a large pool, then picks a set that mentions as much of the scenery as it can. The grading is a rough guide and is still being tuned against real players.

## License

The code and puzzles in this repository are released under the [MIT License](LICENSE). Murdoku and its puzzles, artwork, and name belong to their creator and are not covered by this license.

## Status

Early prototype. The scenery is emoji for now. Planned: more puzzles and genres, difficulty levels, more clue types, and a printable version.
