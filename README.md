# Opening Trainer

A small web app for learning chess openings and their variations. Pick an opening, choose
whether you play White or Black, and play through the theory on a board: the "opening book"
answers with the textbook reply and every move is explained under the board.

## Running it

Double-click `index.html`. That is all - there is nothing to install and no build step.

(If you prefer a local server: `python -m http.server 5173` in this folder, then open
<http://localhost:5173>.)

## What is in it

| Opening | For | Variations |
| --- | --- | --- |
| Italian Game | White | Giuoco Piano main line, Giuoco Pianissimo, Evans Gambit, Two Knights main line, Fried Liver Attack, Two Knights 4.d3, Hungarian Defence, Blackburne Shilling trap |
| London System | White | Main line (...c5/...Bd6), the ...Qb6 challenge, early ...Bf5, exchange with ...cxd4, King's Indian set-up, Queen's Indian set-up |
| Queen's Gambit | White | Declined (Orthodox, Tartakower, Exchange, Cambridge Springs), Tarrasch, Slav, Semi-Slav Meran, Accepted main line, Accepted with ...b5 (trap), Marshall Defence, Albin Countergambit, Chigorin |
| Caro-Kann Defence | Black | Advance (Short, Tal, 3...c5), Classical, Karpov, Tartakower, Exchange, Panov-Botvinnik, Fantasy, Two Knights |
| King's Indian Defence | Black | Mar del Plata, Exchange, Petrosian, Gligoric, Sämisch, Four Pawns, Averbakh, Fianchetto |

On top of these, the Italian Game, the Caro-Kann and the King's Indian have a group called
**What club players play**: 26 variations for the replies that 500-700 rated opponents really
choose, such as the Scandinavian, the Philidor, the Petrov, 2...f6, 1...Nc6, 2.Nf3 and 2.Bc4
against the Caro-Kann, and the London System against the King's Indian.

Every opening can be played from either side, so you can also practise *meeting* it.

## My mistakes

The **My mistakes** card asks about positions from your own chess.com games where you left the
book with a weaker move. A round has up to 10 positions, the most expensive habits first.

- Find the book move from memory. A wrong move is explained and you try again.
- A position you miss, or use a hint on, comes back later in the same round.
- Right on the first try in three rounds (three gold dots) means mastered. A miss starts again
  from zero.
- Moves that cost less than 0.4 pawns count as sound alternatives and are not asked.

To fetch your newest games (needs Python 3 and an internet connection):

```
python tools/update_games.py your-user-name 500 700
```

The arguments are your chess.com user name (several names of the same player are joined with
commas) and the lowest and highest opponent rating. The script remembers the names in
`my-games/users.txt`, so after the first time `python tools/update_games.py` is enough. The rating
limits apply to the older games only: from 26 December 2026 on every game is kept (`ALL_FROM` in
the script). The script does not evaluate moves. New mistakes that are missing from
`js/data/my-evals.js` are still asked, but without a cost, even if the move was in fact sound.

## My latest games

The **My latest games** card looks only at the newest batch of games:

- the results, and how many games were lost on time
- openings that are **fixed** since the older games, **new** mistakes, and habits that are **still
  the old way**. This part is worked out in the browser every time the page opens.
- a drill of turning points from the whole game, not only the opening: you get the position before
  your mistake and look for the better move. The dots and rounds work as in My mistakes. The two
  newest batches are kept, the newest first.

`tools/update_games.py` marks the games it had not seen before as the new batch. The turning points
do not update by themselves: they are picked with a chess engine and written by hand in
`js/data/latest-games.js`, where the comment at the top describes the format.

## How it works

- **Learn** mode shows the next move with an arrow and explains it before you play it.
- **Practice** mode hides the answer: you play from memory, wrong moves are taken back and
  the Hint button helps when you are stuck.
- In Learn mode, playing a move that belongs to another variation of the same opening simply
  switches to that variation. In Practice mode you stay in the variation you chose: the move is
  taken back without counting as a mistake.
- Different move orders that reach the same position are recognised.
- **Next variation** follows the order of the list. A variation you have not played before
  starts in Learn mode, and the text tells where it differs from the previous one.
- "Surprise me" lets the book choose the variation at random.
- Drag pieces or click them; right-drag draws arrows, right-click marks a square.
- Left/right arrow keys step back and forth through the moves played.
- Progress (grey tick = learned, green tick = played from memory, gold star = from memory
  without mistakes) is stored in the browser's local storage.

## On a phone

Narrow screens get their own layout: the board fills the width and a bar at the bottom switches
between **Play**, **Openings**, **My mistakes** and **Moves**. Choosing a variation or a drill
position takes you straight to the board. Tap a piece and then its square, or drag it. Turn the
phone sideways to get the explanations next to the board.

The trainer is a static site, so it can be published as it is, for example with GitHub Pages:
push the folder to a repository and choose *Settings > Pages > Deploy from a branch > main*.
Progress is stored separately on each device.

`js/data/my-games.js` is part of the site: anyone who opens it can see the opening moves, results
and links of the games, and the first two letters of the chess.com user name. A link opens the game
on chess.com, where both players are named. `js/data/latest-games.js` shows some games
further, up to the position that is asked, and the ratings of the opponents. The full PGN in `my-games/` is not
published (see `.gitignore`).

## Adding or editing openings

The opening data lives in `js/data/` - one file per opening. A variation is a list of
`[move, explanation]` pairs in standard algebraic notation:

```js
moves: start.concat([
  ['Bc5', "The Giuoco Piano. Black copies White ..."],
  ['c3',  "The key move of the opening ..."]
])
```

Variations that begin with the same moves are merged into one tree automatically. An optional
third element explains a specific tempting mistake:

```js
['h5', "The most reliable answer.", { alt: { 'e6': "A classic blunder: 5.g4! traps the bishop." } }]
```

A variation with `group: 'club'` is listed under "What club players play".

To add a new opening, copy one of the data files, change its contents and add a `<script>`
tag for it in `index.html` (before `js/book.js`). Illegal or ambiguous moves are reported in a
red bar at the top of the page.

## Files

- `index.html`, `css/style.css` - page and styling
- `js/engine.js` - chess rules (legal moves, SAN, FEN); no dependencies
- `js/board.js` - the interactive board
- `js/pieces.js` - piece graphics (the "cburnett" set by Colin M.L. Burnett, CC BY-SA 3.0)
- `js/book.js` - builds the move trees from the data files
- `js/mistakes.js` - finds the places where your own games left the book
- `js/app.js` - trainer logic and user interface
- `js/data/club-replies.js` - the "What club players play" variations
- `js/data/my-games.js` - your games, written by `tools/update_games.py`
- `js/data/latest-games.js` - turning points of your latest games, for the My latest games card
- `js/data/my-evals.js` - what your non-book moves cost (Lichess cloud evaluations and chessdb.cn)
- `my-games/` - the full games as a PGN file for other chess programs (only on your computer)
