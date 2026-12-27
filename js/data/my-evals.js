/*
 * What the user's own non-book moves cost compared with the best move, in hundredths of a pawn.
 * Each row: [moves leading to the position, { move played: cost }].
 * Source: Lichess cloud evaluations, with chessdb.cn where Lichess had none (25-27 December 2026).
 * Moves that are missing here are treated as "not evaluated" and stay in the drill.
 */
window.MY_EVALS = [
  ['e4 d5', { e5: 52, Nc3: 74, d3: 60 }],
  ['e4 e5', { Bc4: 9, d4: 24, Qh5: 46 }],
  ['e4 e5 Nf3 f6', { Bc4: 29 }],
  ['e4 e5 Nf3 Qf6', { Bc4: 18, d4: 9 }],
  ['e4 e5 Nf3 Nf6', { Nc3: 14, Ng5: 101, Bc4: 81 }],
  ['e4 e5 Nf3 Nf6 Nxe5 Nxe4', { Nc3: 52 }],
  ['e4 e5 Nf3 d6', { Nc3: 26, d4: 0, c3: 45 }],
  ['e4 e5 Nf3 d6 Bc4 Nf6', { d3: 23 }],
  ['e4 e5 Nf3 d6 Bc4 Bg4', { c3: 34 }],
  ['e4 e5 Nf3 Nc6', { d4: 15, c3: 40 }],
  ['e4 e5 Nf3 Nc6 Bc4 h6', { c3: 34, 'O-O': 17 }],
  ['e4 e5 Nf3 Nc6 Bc4 Nf6', { d4: 10, Nc3: 10 }],
  ['e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5', { Nc3: 0, Ng5: 63, h3: 0 }],
  ['e4 e5 Nf3 Nc6 Bc4 d6 c3 Nf6', { d4: 80, Qe2: 68 }],
  ['e4 e5 Nf3 Nc6 Bc4 d6 c3 Bg4', { d4: 11, b4: 61 }],
  ['e4 e5 Nf3 Nc6 Bc4 d6 c3 Nf6 d3 Be6', { b4: 190 }],
  ['e4 e5 Nf3 Nc6 Bc4 d6 c3 Nf6 d3 Be6 Bxe6 fxe6', { b4: 1 }],
  ['e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6', { b4: 21 }],
  ['e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', { Nc3: 14 }],
  ['d4 d5', { Nc3: 27, f4: 85 }],
  ['e4 c6 d4', { f6: 141, Nf6: 64 }],
  ['e4 c6 d4 d5 Nc3', { Nf6: 69, Nd7: 88, Na6: 101, e6: 44, e5: 101, b5: 55 }],
  ['e4 c6 d4 d5 e5', { e6: 29, Na6: 69, f6: 63, b6: 68, Nd7: 82 }],
  ['e4 c6 d4 d5 e5 Bf5 Nf3', { Qd7: 42, 'Qa5+': 71 }],
  ['e4 c6 d4 d5 exd5 cxd5 c4', { Nc6: 25 }],
  ['e4 c6 Nf3 d5 e5', { d4: 23, Nd7: 80 }],
  ['e4 c6 Nf3 d5 exd5 cxd5 Nc3', { d4: 69, Nf6: 12 }],
  ['e4 c6 Nf3 d5 exd5 cxd5 d4', { f6: 105, Nf6: 9 }],
  ['e4 c6 Nf3 d5 exd5 cxd5 Bb5+', { Nc6: 15 }],
  ['e4 c6 Nc3 d5 Nf3', { d4: 45 }],
  ['e4 c6 Bc4 d5 exd5 cxd5 Bb3', { e5: 42, Nf6: 0 }],
  ['e4 c6 Bc4 d5 Bb3', { Nf6: 152 }],
  ['e4 c6 Bc4 d5 Bb3 dxe4 Nc3 Nf6 Qe2', { Bg4: 60 }],
  ['e4 c6 e5', { d6: 0 }],
  ['e4 c6 Qf3 d5 exd5 cxd5 c4', { Nf6: 54 }],
  ['d4 g6 e4', { Nf6: 71 }],
  ['d4 Nf6 Nf3 g6 e3', { Ne4: 43 }],
  ['d4 Nf6 Bf4 g6 e3 Bg7 Nf3', { c6: 14 }],
  ['d4 Nf6 c4 g6 Nf3', { d6: 20 }]
];
