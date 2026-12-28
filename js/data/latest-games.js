/*
 * Turning points of the user's latest games, for the "My latest games" card: first the
 * afternoon batch of 28 December 2026, then the earlier batch of that day. Keep the two newest
 * batches and drop older ones.
 *
 *   game      end of the chess.com link; the game itself is in my-games.js
 *   moves     the game up to the position that is asked
 *   played    the move of the game; bad tells what was wrong with it
 *   best      the move to find; why explains it, also lists other moves that are accepted
 *   cost      what the move played cost, in hundredths of a pawn
 *
 * The tip compares blitz with blitz and rapid with rapid: mistakes and ratings of different time
 * controls are not comparable.
 *
 * The moves were checked with Stockfish 19 on lichess.org/analysis (depth 13-30).
 */
window.MY_LATEST = {
  tip: "You know the openings better: before the trainer you found the book move in 66% of the known positions, now in 86%. The points are lost later. In the 39 games since then you were clearly ahead in 21, but you won only 11 of those. And in 5-minute games your time now runs out in one game out of four. When you are ahead: look at checks and unprotected pieces before every move, exchange pieces, and play the opening moves quickly to save time for the end.",
  positions: [
    // 28 December 2026, afternoon
    {
      game: "191066551552",
      opponent: 603,
      title: "One white rook has no protection",
      moves: "e4 c6 Nc3 d5 exd5 cxd5 d4 Nc6 Nf3 Nf6 Be3 Bg4 Be2 e6 O-O Bd6 b3 O-O g3 a6 Qd3 Bf5 Qd2 Re8 a4 Bb4 Ne5 Ne4 Qc1 Bxc3 Nxc6 bxc6 Rb1 Rb8 g4 Bg6 f3 Ng5 h4 Nh3+ Kg2 Qxh4 Rh1 e5 Rxh3 Qd8 Qd1 f6 b4 Bxb4 dxe5 Rxe5 Bf2 f5 gxf5 Bxf5 Rh5 g6 Rh4 Be7 Rhb4 Rxb4 Rxb4",
      played: "Bh4",
      best: "Bxb4",
      cost: 1125,
      why: "The bishop on e7 simply takes the rook. Then you have an extra rook and an extra bishop, and the game is almost over.",
      bad: "32... Bh4 offered to exchange bishops and left the free rook on b4. You played it in 4 seconds, with almost 3 minutes on the clock."
    },
    {
      game: "191066551552",
      opponent: 603,
      title: "The king is the only defender of e2",
      moves: "e4 c6 Nc3 d5 exd5 cxd5 d4 Nc6 Nf3 Nf6 Be3 Bg4 Be2 e6 O-O Bd6 b3 O-O g3 a6 Qd3 Bf5 Qd2 Re8 a4 Bb4 Ne5 Ne4 Qc1 Bxc3 Nxc6 bxc6 Rb1 Rb8 g4 Bg6 f3 Ng5 h4 Nh3+ Kg2 Qxh4 Rh1 e5 Rxh3 Qd8 Qd1 f6 b4 Bxb4 dxe5 Rxe5 Bf2 f5 gxf5 Bxf5 Rh5 g6 Rh4 Be7 Rhb4 Rxb4 Rxb4 Bh4 Bxh4 Qxh4 Qh1 Qg5+ Kf2 Bxc2 f4 Qf5 Rb8+ Kg7 Rb7+ Kf6 Rb4",
      played: "c5",
      best: "Rxe2+",
      cost: 1443,
      why: "After 40. Kxe2 Qd3+ your queen gives one check after another, and the rook on b4 falls next.",
      bad: "39... c5 attacked the rook, but 40. Qh4+ would have given White a strong attack. Look at your own checks first."
    },
    {
      game: "191066551552",
      opponent: 603,
      title: "Your king and queen stand on one line",
      moves: "e4 c6 Nc3 d5 exd5 cxd5 d4 Nc6 Nf3 Nf6 Be3 Bg4 Be2 e6 O-O Bd6 b3 O-O g3 a6 Qd3 Bf5 Qd2 Re8 a4 Bb4 Ne5 Ne4 Qc1 Bxc3 Nxc6 bxc6 Rb1 Rb8 g4 Bg6 f3 Ng5 h4 Nh3+ Kg2 Qxh4 Rh1 e5 Rxh3 Qd8 Qd1 f6 b4 Bxb4 dxe5 Rxe5 Bf2 f5 gxf5 Bxf5 Rh5 g6 Rh4 Be7 Rhb4 Rxb4 Rxb4 Bh4 Bxh4 Qxh4 Qh1 Qg5+ Kf2 Bxc2 f4 Qf5 Rb8+ Kg7 Rb7+ Kf6 Rb4 c5 Rb6+ Re6 Rxe6+ Kxe6 Qf3 Be4 Qe3 d4 Qg3",
      played: "g5",
      best: "Qd5",
      also: ["Ke7", "h5", "Kf7", "Kd6"],
      cost: 1071,
      why: "White wants to play Bg4. The queen goes to a safe square in the centre, and the bishop has nothing to pin.",
      bad: "44... g5 allowed 45. Bg4: the bishop pins the queen to the king, and the queen is lost."
    },
    {
      game: "191071883272",
      opponent: 529,
      title: "Which piece takes on c6?",
      moves: "e4 c6 d4 d5 Nc3 c5 dxc5 dxe4 Nxe4 Nf6 Ng5 e6 Bb5+ Bd7 c6",
      played: "Bxc6",
      best: "Nxc6",
      also: ["Qa5"],
      cost: 634,
      why: "The knight takes back, and your bishop stays on d7. It closes the d-file, so White cannot exchange queens and pull your king to d8.",
      bad: "8... Bxc6 allowed 9. Qxd8+ Kxd8 10. Nxf7+: the knight attacks the king and the rook on h8."
    },
    {
      game: "191071883272",
      opponent: 529,
      title: "White wants to exchange queens. Why?",
      moves: "e4 c6 d4 d5 Nc3 c5 dxc5 dxe4 Nxe4 Nf6 Ng5",
      played: "e6",
      best: "Qxd1+",
      also: ["Qc7", "Qa5"],
      cost: 676,
      why: "Exchange first, while White's king has to take back. If White starts, your king lands on d8, and the knight on g5 can give a fork on f7.",
      bad: "6... e6 allowed 7. Qxd8+ Kxd8 8. Nxf7+, which attacks the king and the rook. White missed it, but two moves later the same fork came."
    },
    {
      game: "191071883272",
      opponent: 529,
      title: "Which king move keeps the knight?",
      moves: "e4 c6 d4 d5 Nc3 c5 dxc5 dxe4 Nxe4 Nf6 Ng5 e6 Bb5+ Bd7 c6 Bxc6 Qxd8+ Kxd8 Nxf7+ Kc7 Nxh8 Bxg2 Bf4+ Bd6 Bxd6+ Kxd6 Nf7+ Ke7 Ne5 Bxh1 Ne2 a6 Ba4 b5 Bb3 Nbd7 O-O-O Nxe5 Nf4 Bd5 Bxd5 exd5 Nxd5+ Nxd5 Rxd5 Nd7 f4 Rd8 f5 Nf6 Re5+ Kf7 Re6 Re8 Rxa6 Re1+ Kd2 Rf1 Ra7+ Kf8 Ra8+ Ne8 Ra3 Rf2+ Ke3 Rxc2 b3 Rxh2 Ke4 b4 Ra4 Rh4+ Ke5 g6 f6 Kf7 Ra7+ Kf8 Ke6 Rf4 Rf7+ Kg8 Re7 Rxf6+ Ke5 Kf8 Rxh7 g5 Rh8+",
      played: "Kg7",
      best: "Kf7",
      also: ["Ke7"],
      cost: 540,
      why: "The king protects the knight on e8, and White's rook has to leave. You are a knight and a pawn ahead.",
      bad: "45... Kg7 attacked the rook but left the knight alone: 46. Rxe8. When you are in check, look at what the king protects."
    },
    {
      game: "191071883272",
      opponent: 529,
      title: "The pawn wants to run. What must you stop first?",
      moves: "e4 c6 d4 d5 Nc3 c5 dxc5 dxe4 Nxe4 Nf6 Ng5 e6 Bb5+ Bd7 c6 Bxc6 Qxd8+ Kxd8 Nxf7+ Kc7 Nxh8 Bxg2 Bf4+ Bd6 Bxd6+ Kxd6 Nf7+ Ke7 Ne5 Bxh1 Ne2 a6 Ba4 b5 Bb3 Nbd7 O-O-O Nxe5 Nf4 Bd5 Bxd5 exd5 Nxd5+ Nxd5 Rxd5 Nd7 f4 Rd8 f5 Nf6 Re5+ Kf7 Re6 Re8 Rxa6 Re1+ Kd2 Rf1 Ra7+ Kf8 Ra8+ Ne8 Ra3 Rf2+ Ke3 Rxc2 b3 Rxh2 Ke4 b4 Ra4 Rh4+ Ke5 g6 f6 Kf7 Ra7+ Kf8 Ke6 Rf4 Rf7+ Kg8 Re7 Rxf6+ Ke5 Kf8 Rxh7 g5 Rh8+ Kg7 Rxe8 g4 Re7+ Kg6 Re8",
      played: "g3",
      best: "Kf7",
      also: ["Kg7"],
      cost: 600,
      why: "The king attacks the rook and guards g8, so White cannot give a check there. The pawn runs on the next move.",
      bad: "48... g3 came one move too early: 49. Rg8+ gave check and won the pawn."
    },
    {
      game: "191070906406",
      opponent: 517,
      title: "Take back - or is there something better?",
      moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 Bg4 N1f3 e6 Nxf7",
      played: "Kxf7",
      best: "Bxf3",
      cost: 475,
      why: "Take the other knight first. It cannot go to e5 any more, and your bishop now attacks White's queen.",
      bad: "7... Kxf7 allowed 8. Ne5+: the knight gives check and takes your bishop on g4 next."
    },
    {
      game: "191068853458",
      opponent: 485,
      title: "What does White threaten after Bg5?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 d4 Nc6 c4 dxc4 Bxc4 Na5 Bxf7+ Kxf7 Ne5+ Ke8 O-O Nf6 Re1 Nd5 Bg5",
      played: "Nf6",
      best: "g6",
      also: ["Bf5", "Rg8", "Nc6", "Qd6"],
      cost: 562,
      why: "The pawn stops the check on h5. Your king is in the middle, so the open line to it has to be closed.",
      bad: "11... Nf6 allowed 12. Bxf6, and if you take back with 12... gxf6, 13. Qh5 is checkmate. White missed it."
    },
    {
      game: "191068853458",
      opponent: 485,
      title: "Two free pawns. Which one is safe to take?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 d4 Nc6 c4 dxc4 Bxc4 Na5 Bxf7+ Kxf7 Ne5+ Ke8 O-O Nf6 Re1 Nd5 Bg5 Nf6 Qa4+ Nc6 Nc3 Bd7 Rad1 Nxe5 dxe5 Bxa4 Rxd8+ Rxd8 Nxa4 h6 Bf4 g5 Be3 Nd5 Bd4 Nb4 Bxa7 Nxa2 h3 e6 Nc5 Bxc5 Bxc5 Rh7 Bb6 Rc8 Ra1 Nb4 Ra7 Rc1+ Kh2 h5 Ra8+ Kf7 Rb8 Nd5 Rxb7+ Kg6 Rb8 Nxb6 Rxb6 Rc2 Rxe6+ Kf5 Rd6",
      played: "Rxf2",
      best: "Rxb2",
      also: ["Rb7", "Ke5", "Rf7", "Rhc7"],
      cost: 530,
      why: "On b2 the rook is not on the same line as your king, so no check can win it.",
      bad: "35... Rxf2 put the rook and your king on the f-file: 36. Rf6+ gives check, and the rook on f2 is lost. White missed it."
    },
    {
      game: "191070725812",
      opponent: 604,
      title: "The knight on d4 has two attackers",
      moves: "e4 e5 Nf3 Nf6 d3 Bc5 d4 exd4 Nxd4 Nxe4 Bc4 Qf6",
      played: "O-O",
      best: "Be3",
      cost: 348,
      why: "Two black pieces attack d4: the bishop and the queen. The bishop on e3 gives the knight a second defender.",
      bad: "7. O-O left the knight with one defender against two attackers: 7... Bxd4 won it."
    },
    // 28 December 2026, midday
    {
      game: "191064238288",
      opponent: 544,
      title: "Attack the rook - but with which piece?",
      moves: "e4 Nc6 Nf3 Nf6 e5 Ne4 d3 Nc5 d4 Ne6 Bc4 d5 Bb3 g6 c3 Bg7 O-O O-O Nbd2 f6 Re1 fxe5 dxe5 Nxe5 Nxe5 Nf4 Ndf3 Bg4 Bxf4 Bxf3 Qxf3 e6 Rad1 g5 Bxg5 Qxg5 Qg4 Qh6 Nd7 Rf4 Qxe6+ Qxe6 Rxe6 Rd8 Nc5 b6 Nb7 Rdf8 Rf1 d4 Re8+ Kh8 Rxf8+ Bxf8 cxd4 Rxd4 Rd1 Re4 f3 Re5 f4 Re4 g3 a5 Kg2 c6",
      played: "Bc2",
      best: "Kf3",
      also: ["Nd8", "Bf7", "Kh3", "Rd8"],
      cost: 552,
      why: "The king attacks the rook and guards the square e2 at the same time. You are a whole piece ahead, so a simple safe move is enough.",
      bad: "34. Bc2 attacked the rook too, but it allowed a check that hits two pieces: 34... Re2+ attacks the king and the bishop. Black found it one move later and took the bishop."
    },
    {
      game: "191064238288",
      opponent: 544,
      title: "Where is the knight safe?",
      moves: "e4 Nc6 Nf3 Nf6 e5 Ne4 d3 Nc5 d4 Ne6 Bc4 d5 Bb3 g6 c3 Bg7 O-O O-O Nbd2 f6 Re1 fxe5 dxe5 Nxe5 Nxe5 Nf4 Ndf3 Bg4 Bxf4 Bxf3 Qxf3 e6 Rad1 g5 Bxg5 Qxg5 Qg4 Qh6 Nd7 Rf4 Qxe6+ Qxe6 Rxe6 Rd8 Nc5 b6 Nb7 Rdf8 Rf1 d4 Re8+ Kh8 Rxf8+ Bxf8 cxd4 Rxd4 Rd1 Re4 f3 Re5 f4 Re4 g3 a5 Kg2 c6 Bc2 Re7 f5 Re2+ Kh3 Rxc2 Rf1 Rxb2",
      played: "Nd6",
      best: "Nd8",
      also: ["f6", "Rc1", "Re1", "a4"],
      cost: 538,
      why: "Nothing attacks the knight on d8, and from there it can go to e6, or to f7 with check. The game is still even.",
      bad: "38. Nd6 put the knight where the bishop on f8 could take it. You had 7 seconds left: this mistake came from the clock."
    },
    {
      game: "191064238288",
      opponent: 544,
      title: "One pawn, two knights",
      moves: "e4 Nc6 Nf3 Nf6 e5 Ne4 d3 Nc5 d4 Ne6",
      played: "Bc4",
      best: "d5",
      cost: 210,
      why: "The pawn attacks both knights at once, and only one of them can get away. You win a knight for a pawn.",
      bad: "6. Bc4 is a normal developing move, but it gave Black time to stop the threat with 6... d5. Before you develop, look for a pawn move that attacks something."
    },
    {
      game: "191063323096",
      opponent: 492,
      title: "Can you take the pawn on d4?",
      moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 e5 Bc4 Nh6 Qe2",
      played: "Qxd4",
      best: "Be7",
      also: ["b5", "f6", "Nd7", "Bd6"],
      cost: 301,
      why: "Not yet. White's queen looks down the e-file at your king. The bishop closes the file, and you can castle next.",
      bad: "7... Qxd4 took a pawn while your king was still in the middle: 8. N1f3 attacks the queen, and White takes on e5 next. White missed it and gave away a bishop with 8. Bf4."
    },
    {
      game: "191060195826",
      opponent: 518,
      title: "The queen is attacked. Where should it go?",
      moves: "e4 c6 d4 d5 e5 Bf5 f4 e6 Nf3 Nd7 Nc3 Bb4 Bd2 f6 Na4 Bxd2+ Qxd2 fxe5 Nxe5 Ngf6 Nxd7 Qxd7 Nc5 Qc7 Bd3 Bxd3 Qxd3 O-O Nxe6 Rfe8 f5 Qf4 Rf1",
      played: "Qe4+",
      best: "Qh6",
      also: ["Qxh2", "Qh4", "Qg5"],
      cost: 266,
      why: "The knight on e6 cannot move, because the king stands behind it on the e-file. Keep the queens on the board and attack the knight again with ...Re7 and ...Rae8.",
      bad: "17... Qe4+ exchanged the queens and put your own knight on the e-file. White's knight was free again, and 19. Nc7 attacks both rooks. White did not see it."
    },
    {
      game: "191064238288",
      opponent: 544,
      title: "The pawn on d5 has one defender",
      moves: "e4 Nc6 Nf3 Nf6 e5 Ne4 d3 Nc5 d4 Ne6 Bc4 d5 Bb3 g6",
      played: "c3",
      best: "Nc3",
      cost: 215,
      why: "The knight develops and attacks d5 together with the bishop on b3: two attackers against the queen alone.",
      bad: "8. c3 took the best square away from your own knight, and Black had time to castle."
    },
    {
      game: "191061127856",
      opponent: 506,
      title: "Black wants to castle. Can you stop it?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d5 exd5 Nf6 Re1+ Be7",
      played: "c3",
      best: "Qe2",
      cost: 188,
      why: "The queen joins the rook on the e-file. If Black castles, the king no longer protects the bishop on e7, and you win it.",
      bad: "8. c3 let Black castle, and the attack on the e-file was over. You thought about this move for 31 seconds."
    },
    {
      game: "191061127856",
      opponent: 506,
      title: "Black's last move was ...a6. Is the pawn protected?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d5 exd5 Nf6 Re1+ Be7 c3 dxc3 dxc3 O-O Bg5 b6 Bxf6 Bxf6 d6 Qxd6 Qxd6 cxd6 Nd2 Bb7 Ne4 Bxe4 Rxe4 Rad8 Rd1 Be5 b4 Bxc3 Re3 Bxb4 Red3 a6",
      played: "g3",
      best: "Bxa6",
      cost: 146,
      why: "No piece protects a6, so the bishop simply takes the pawn.",
      bad: "21. g3 gave Black time for 21... b5, which protects the pawn and attacks your bishop."
    },
    {
      game: "191063323096",
      opponent: 492,
      title: "The knight on g5 looks at f7",
      moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5",
      played: "e5",
      best: "e6",
      also: ["h6", "Nf6", "Nd7", "Bg6"],
      cost: 105,
      why: "The pawn closes the diagonal from c4 to f7 before White's bishop gets there, and your own bishop on f5 is already outside.",
      bad: "5... e5 opened that diagonal: after 6. Bc4 both the bishop and the knight attack f7."
    }
  ]
};
