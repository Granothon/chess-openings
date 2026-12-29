/*
 * Turning points of the user's latest games, for the "My latest games" card: first the
 * evening batch of 28 December 2026 (4 games), then the afternoon batch of that day. Keep the two
 * newest batches and drop older ones.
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
  tip: "In these 4 games you played the book move every time, 8 out of 8. So the opening is no longer where the points go: every game was decided later, by one move or by the clock. Since 25 December, 11 of your 30 losses came on time, and in 3-minute games 5 of 7. In 10-minute games you won as many as you lost (10 and 10) and never lost on time. Play 10 minutes or longer while you learn, and before every move ask two things: what does the opponent's last move attack, and which of my pieces has no protection?",
  positions: [
    // 28 December 2026, evening
    {
      game: "191129003732",
      opponent: 531,
      title: "A white rook has come to d1. What stands on the same file?",
      moves: "d4 Nf6 Nf3 g6 e3 Bg7 Be2 d6 O-O O-O Nbd2 Bg4 b3 Nc6 Ne1 Bxe2 Qxe2 Qd7 Nef3 Rae8 Bb2 e5 dxe5 dxe5 Rad1",
      played: "e4",
      best: "Qc8",
      also: ["Qg4", "Qf5", "Qe6"],
      cost: 210,
      why: "Your queen stands on the d-file, and only the knight on d2 is between it and the rook. Move the queen away before that knight jumps.",
      bad: "13... e4 gave the knight its jump: 14. Nxe4 takes a pawn and opens the file, and the rook on d1 attacks your queen. You played it in 7 seconds."
    },
    {
      game: "191129003732",
      opponent: 531,
      title: "The knight took a pawn. What else happened?",
      moves: "d4 Nf6 Nf3 g6 e3 Bg7 Be2 d6 O-O O-O Nbd2 Bg4 b3 Nc6 Ne1 Bxe2 Qxe2 Qd7 Nef3 Rae8 Bb2 e5 dxe5 dxe5 Rad1 e4 Nxe4",
      played: "Nxe4",
      best: "Qe7",
      also: ["Qf5"],
      cost: 330,
      why: "The knight left d2, so the rook on d1 now attacks your queen. Save the queen first: you lose a pawn, but the game goes on.",
      bad: "14... Nxe4 took the knight and left the queen where it was: 15. Rxd7. You played it in 4 seconds. When a piece moves, look at what stands behind it."
    },
    {
      game: "191073876592",
      opponent: 575,
      title: "Black's queen and bishop stand close together",
      moves: "e4 d5 exd5 Qxd5 Nc3 Qe5+ Nge2 Bg4 f3 Bf5 d4 Qe6 Be3 Nf6 Qd2 Nc6 O-O-O O-O-O",
      played: "d5",
      best: "g4",
      also: ["Nf4"],
      cost: 470,
      why: "The pawn attacks the bishop. After 10... Bg6 11. Nf4 the knight attacks the queen and the bishop, and your pieces come forward while Black's run away.",
      bad: "10. d5 gave up a pawn, because three black pieces attacked that square. Your big advantage was gone. You won this game, but only after Black gave a bishop away later."
    },
    {
      game: "191073876592",
      opponent: 575,
      title: "The rook on d5 attacks your queen. Can you take it?",
      moves: "e4 d5 exd5 Qxd5 Nc3 Qe5+ Nge2 Bg4 f3 Bf5 d4 Qe6 Be3 Nf6 Qd2 Nc6 O-O-O O-O-O d5 Nxd5 Nxd5 Rxd5",
      played: "Nd4",
      best: "Qxd5",
      cost: 410,
      why: "Yes: your rook on d1 stands behind the queen, so after 12... Qxd5 13. Rxd5 you are a rook ahead. Black has to play 12... Qxe3+ instead, and you still win a rook for a bishop.",
      bad: "12. Nd4 blocked the file, but the knight had too few defenders: 12... Rxd4 13. Bxd4 Qxa2 gives Black a winning attack. Black chose another way and was still winning, until a blunder on move 20 gave the game back to you."
    },
    {
      game: "191116284132",
      opponent: 578,
      title: "The pawn on e4 has an attacker. Does it have a defender?",
      moves: "e4 c6 Bc4 d5 exd5 cxd5 Bb5+ Bd7 Qe2 Bxb5 Qxb5+ Qd7 a4 Qxb5 axb5 e6 d4 Nf6 Nf3 Nbd7 O-O Bd6 b3 O-O c4 e5 cxd5 e4 Ng5 Nxd5 g3",
      played: "a6",
      best: "N7f6",
      also: ["Rfe8", "f5"],
      cost: 200,
      why: "The knight on g5 attacks e4, and nothing protects the pawn. The knight from d7 defends it, and your strong pawn stays on the board.",
      bad: "16... a6 left the pawn alone: 17. Nxe4 wins it. White took it three moves later."
    },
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
    }
  ]
};
