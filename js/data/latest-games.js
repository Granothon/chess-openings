/*
 * Turning points of the user's latest games, for the "My latest games" card: first the batch
 * of 28 December 2026, then the evening batch of 27 December. Keep the two newest batches and drop
 * older ones.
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
  tip: "Your blitz has improved: one big mistake in the 4 newest games together. It was 2.7 per game on 26 December and 1.2 on 27 December. Now the clock costs you more than the moves: you lost one game on time, and another was only a draw because your time ran out with a queen against a bare king. Play the opening moves you know at once, and when you are ahead, choose a simple safe move quickly.",
  positions: [
    // 28 December 2026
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
    },
    // 27 December 2026, evening
    {
      game: "190992426406",
      opponent: 595,
      title: "White's queen came alone. Can it get out?",
      moves: "e4 c6 Nf3 d5 Nc3 Bg4 Be2 e6 O-O dxe4 Nxe4 Nf6 Nxf6+ Qxf6 d4 Be7 Bg5 Qf5 Bxe7 Kxe7 Nh4 Qg5 h3 Bxe2 Qxe2 Qxh4 Qe5 Nd7 Qxg7",
      played: "Qxd4",
      best: "Rhg8",
      also: ["Rag8"],
      cost: 1628,
      why: "The queen on g7 has no safe square left: every way out is covered by your pieces. Attack it with a rook and you win it.",
      bad: "15... Qxd4 took a pawn, but the queen on g7 protected it along the long diagonal: 16. Qxd4 won your queen."
    },
    {
      game: "190992008908",
      opponent: 607,
      title: "The bishop is attacked. Can you attack it once more?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 Nc3 Nf6 d4 Nc6 Bb5 Bd7 Ne5 Nxe5 Bxd7+ Qxd7 dxe5 Ne4 Nxe4 dxe4 Qxd7+ Kxd7 O-O Rd8 Be3 e6 Rad1+ Ke8 Rxd8+ Kxd8 Rd1+ Ke8 Bxa7 Be7 a3 f6 exf6 Bxf6 b4 Bb2 a4 Kf7 Bd4",
      played: "Ra8",
      best: "Rd8",
      cost: 1114,
      why: "The bishop on d4 cannot leave the d-file: after 23. Bxb2 Rxd1 it is checkmate on the last rank. So you win the bishop.",
      bad: "22... Ra8 looked at the a-pawn and left your own bishop on b2 without protection: 23. Bxb2."
    },
    {
      game: "190962744914",
      opponent: 612,
      title: "What does White threaten?",
      moves: "e4 c6 Bc4 d5 Bb3 Nf6 Nc3 dxe4 Qe2 Bg4 f3 exf3 gxf3 Bh5 d3 Nbd7 Bf4 e6 O-O-O Bb4 Bd2 O-O Qg2 Re8 Nge2 Ne5 Rhg1",
      played: "Nxf3",
      best: "Bf8",
      also: ["Ng6", "Bg6"],
      cost: 9999,
      why: "White's queen and rook stand on the g-file and threaten mate on g7. The bishop protects the pawn from f8.",
      bad: "14... Nxf3 won a pawn and allowed 15. Qxg7, checkmate. Count the attackers near your own king before you take something."
    },
    {
      game: "190966998098",
      opponent: 585,
      title: "Two queens up - finish the game",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 Nc3 Nc6 Bb5 Bg4 O-O Bxf3 gxf3 e5 d3 d4 Ne4 Be7 f4 exf4 Bxf4 Nf6 Nxf6+ Bxf6 Re1+ Be7 c3 O-O Bxc6 Qb6 Bf3 Qxb2 Qc1 dxc3 Be5 Rac8 Bg4 Rc7 Bxc7 Qxc1 Rexc1 Ba3 Rxc3 Bb2 Bd6 Bxa1 Rc8 Rxc8 Bxc8 a5 Bxb7 Bb2 f4 f5 Be5 Kf7 Bxb2 g6 Bd5+ Ke7 Kg2 Kd6 Ba8 Kc5 d4+ Kc4 d5 Kc5 h4 a4 a3 Kd6 Kf3 Kc5 Ke3 Kd6 Bd4 Ke7 Bc5+ Kf6 d6 Ke6 Kd4 Kd7 Kd5 h6 Bc6+ Kd8 Bxa4 g5 fxg5 f4 Bd1 f3 Bxf3 h5 Bxh5 Kd7 g6 Ke8 a4 Kd7 a5 Kc8 g7 Kb7 d7 Ka6 d8=Q Kb7 g8=Q Ka6 Qe6+ Kb5 Qeb6+ Ka4",
      played: "Qdb8",
      best: "Bd1#",
      also: ["Be8#", "Qd7#", "Qe8#", "Qb4#"],
      cost: 9999,
      why: "Check and mate: the king has no square and nothing can stand in between. When you are far ahead, look at every check first.",
      bad: "59. Qdb8 gave no check, and Black had no legal move left. That is stalemate, a draw. If the king cannot move, your move has to be a check."
    },
    {
      game: "190993192662",
      opponent: 577,
      title: "What if Black's knight moves with check?",
      moves: "e4 e5 Nf3 Nf6 Nxe5 Bc5 Bc4 Qe7 Bxf7+ Kd8 d4 Bb4+ c3 Ba5 Bb3 Nxe4 Nf7+ Ke8",
      played: "Nxh8",
      best: "O-O",
      also: ["Ne5", "Qe2", "Be3"],
      cost: 1263,
      why: "Black's queen on e7 looks at your king through the knight on e4. Castle and the danger is gone, while the rook on h8 is still attacked.",
      bad: "10. Nxh8 took the rook but allowed 10... Nxc3+, a check from the queen, and the knight takes your queen next. Black did not see it."
    },
    {
      game: "190992008908",
      opponent: 607,
      title: "Which piece takes back on d7?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 Nc3 Nf6 d4 Nc6 Bb5 Bd7 Ne5 Nxe5 Bxd7+",
      played: "Qxd7",
      best: "Nexd7",
      cost: 646,
      why: "The knight on e5 is attacked by a pawn, so let that knight take the bishop. It leaves the danger at the same time, and you are a whole piece ahead.",
      bad: "8... Qxd7 left the knight on e5: 9. dxe5, and the extra piece was gone."
    },
    {
      game: "190994921038",
      opponent: 506,
      title: "The black king stands on f7",
      moves: "e4 e5 Nf3 Nc6 Bc4 Qf6 c3 Bc5 d4 exd4 cxd4 Bb4+ Nc3 d6 O-O Bxc3 bxc3 Na5 e5 dxe5 dxe5 Qc6 Bxf7+ Kxf7 Bd2 Nh6",
      played: "h3",
      best: "e6+",
      cost: 491,
      why: "Every capture on e6 runs into a knight fork: 14... Qxe6 15. Ng5+, or 14... Bxe6 15. Ne5+, or 14... Kxe6 15. Nd4+. Each time you win the queen.",
      bad: "14. h3 gave Black a free move. When the enemy king is out in the open, look at every check first."
    },
    {
      game: "190991418182",
      opponent: 579,
      title: "Which piece has no way out?",
      moves: "e4 c6 d4 d5 exd5 cxd5 Nc3 Nf6 Nf3 Bg4 Bb5+ Nc6 Bxc6+ bxc6 O-O e6 Bg5 Be7 Bxf6 Bxf6 Qd3 Bf5 Qd2 O-O h3 Rb8 b3 Re8 Na4 g6 c4 dxc4 bxc4 e5 dxe5 Qxd2 Nxd2 Bxe5 Rae1",
      played: "Bd6",
      best: "Bd3",
      cost: 321,
      why: "The rook on f1 cannot move: its own king, rook and pawn stand around it. You win a rook for a bishop.",
      bad: "20... Bd6 was safe, but the chance was gone. You won this game anyway."
    },
    {
      game: "190994921038",
      opponent: 506,
      title: "A check that attacks something else too",
      moves: "e4 e5 Nf3 Nc6 Bc4 Qf6 c3 Bc5 d4 exd4 cxd4 Bb4+ Nc3 d6 O-O Bxc3 bxc3 Na5",
      played: "e5",
      best: "Qa4+",
      cost: 158,
      why: "The queen gives check and attacks the knight on a5. After 10... Nc6 11. d5 the knight is lost anyway.",
      bad: "10. e5 was not bad, but it left the knight on a5 alone. The same check was there on the next move as well."
    },
    {
      game: "190966998098",
      opponent: 585,
      title: "Queen or pawn: what takes back on f3?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 Nc3 Nc6 Bb5 Bg4 O-O Bxf3",
      played: "gxf3",
      best: "Qxf3",
      also: ["Bxc6+"],
      cost: 150,
      why: "The queen comes into the game with a threat to the pawn on d5, and the pawns in front of your king stay together.",
      bad: "7. gxf3 opened your own king and left two weak pawns on the f-file."
    }
  ]
};
