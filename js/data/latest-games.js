/*
 * Turning points of the user's latest games, for the "My latest games" card: first the evening
 * batch of 27 December 2026, then the one before it. Keep the two newest batches and drop older ones.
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
  tip: "Big mistakes per game in blitz: 2.7 two batches ago, 1.2 since then. In rapid: 1.0, about the same as before. Five of the six in your newest rapid games were played in under 10 seconds, with more than 4 minutes left on the clock. You have time: before every move, ask what the opponent threatens.",
  positions: [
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
    },
    // 26-27 December 2026
    {
      game: "190880755334",
      opponent: 151,
      title: "The bishop went back. What is free?",
      moves: "e4 c6 Bc4 d5 Bb3",
      played: "Nf6",
      best: "dxe4",
      cost: 152,
      why: "With 3. Bb3 White did not take on d5 and did not protect e4. Just take the pawn: that is one reason why 2. Bc4 does not work well against the Caro-Kann.",
      bad: "3... Nf6 is a normal developing move, but 4. e5 attacks the knight and the free pawn is gone. You played the same move again in the next batch of games."
    },
    {
      game: "190908286470",
      opponent: 487,
      title: "Two pieces to take - which one?",
      moves: "e4 e5 Nf3 Nc6 Bc4 d5 exd5 Nd4 Nxe5 Bf5 Nc3 Qg5 O-O Bd6 f4 Qh5 Bb5+ Nxb5",
      played: "Nxb5",
      best: "Qxh5",
      cost: 640,
      why: "Black's knight has just taken your bishop, but Black's queen on h5 stands unprotected in front of your own queen. Always look for the biggest piece you can take first.",
      bad: "10. Nxb5 took the knight and let the queen go: 10... Qxd1 exchanged the queens. The queen was free on the move before as well."
    },
    {
      game: "190867299906",
      opponent: 469,
      title: "Look along the long diagonal",
      moves: "d4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Bd3 d6 c4 Bg4 a4 Nc6 Bc2 Qd7 Nc3 Nb4 Be4 d5 Ne5 Bxd1 Nxd7 Nxd7 Nxd5 Bg4 Nxb4 f5 Bxb7 Rab8 Bd5+ Kh8 Nc6 Rxb2 Nxe7 Re2+ Kf1 Nb6 Bxc7 Nxd5 cxd5 f4 Bxf4 Bxd4 Nc6",
      played: "Bxe3",
      best: "Bxa1",
      cost: 929,
      why: "The bishop on d4 sees all the way to the rook on a1, and nothing protects it. Before you take a pawn, check what else the piece can take.",
      bad: "23... Bxe3 took a pawn, and after 24. Bxe3 Rxe3 White kept the rook."
    },
    {
      game: "190909097432",
      opponent: 548,
      title: "The queen attacks your knight",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 c3 a6 d4 b5 Nbd2 Bb7 b4 Nf6 Bd3 a5 a3 axb4 cxb4 Nc6 O-O e6 h3 Bd6 Re1 O-O Nb3 Nh5 Bg5 Qc7 g4 Bf4 gxh5 Bxg5 Nxg5 h6 Nf3 Qf4 Nc5 Nxd4 Nxd4 Qh4 Nxb7 Qxh3 Qf3 Qh4 Bxb5 Qxd4 Bc6 Rac8 Rec1 Rc7 Nc5 Rfc8 Nb3 Qe5 Re1 Qg5+ Kf1 Rxc6 Nd4 Rc1 Raxc1 Rxc1 Rxc1 Qxc1+ Kg2 Qg5+ Kf1 Qd2",
      played: "Qe2",
      best: "Ne2",
      also: ["Nb3", "Nb5", "Qg4"],
      cost: 494,
      why: "The black queen attacks the knight on d4, and nothing protects it. Move it to a safe square and you stay far ahead.",
      bad: "36. Qe2 attacked the queen, but Black just moved it with a capture: 36... Qxd4. You were winning, and now it was equal."
    },
    {
      game: "190909097432",
      opponent: 548,
      title: "Check! Which move does two things?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 c3 a6 d4 b5 Nbd2 Bb7 b4 Nf6 Bd3 a5 a3 axb4 cxb4 Nc6 O-O e6 h3 Bd6 Re1 O-O Nb3 Nh5 Bg5 Qc7 g4 Bf4 gxh5 Bxg5 Nxg5 h6 Nf3 Qf4 Nc5 Nxd4 Nxd4 Qh4 Nxb7 Qxh3 Qf3 Qh4 Bxb5 Qxd4 Bc6 Rac8 Rec1 Rc7 Nc5 Rfc8 Nb3 Qe5 Re1 Qg5+ Kf1 Rxc6 Nd4 Rc1 Raxc1 Rxc1 Rxc1 Qxc1+ Kg2 Qg5+ Kf1 Qd2 Qe2 Qxd4 b5 Qa1+ Kg2 Qxa3 b6 Qa8 Qb2 d4+",
      played: "Kg1",
      best: "b7",
      cost: 424,
      why: "Do not look only at king moves. The pawn steps into the diagonal, stops the check and attacks the queen, one square away from becoming a queen itself.",
      bad: "41. Kg1 got out of the check, but it gave Black time for 41... Qe4 and checks that do not end. Black missed that too, but you were already short of time."
    },
    {
      game: "190908286470",
      opponent: 487,
      title: "A free pawn on e5?",
      moves: "e4 e5 Nf3 Nc6 Bc4 d5 exd5 Nd4",
      played: "Nxe5",
      best: "Nxd4",
      cost: 379,
      why: "Exchange the knight first: after 5... exd4 you are a pawn ahead and can castle. When a pawn looks free, ask what the opponent plays after you take it.",
      bad: "5. Nxe5 is an old trap: 5... Qg5 attacks the knight on e5 and the pawn on g2 at the same time. Black missed it, but played it one move later."
    },
    {
      game: "190878932202",
      opponent: 594,
      title: "The king attacks your knight",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 h3 d6 O-O Be6 Bxe6 fxe6 Bg5 Qe7 c3 d5 Bxf6 Qxf6 Re1 dxe4 Rxe4 Rf8 d4 exd4 cxd4 Nxd4 Qa4+ c6 Rxd4 Bxd4 Qxd4 e5 Qxe5+ Qxe5 Nxe5 Rd8 Nc3 Rd2 Re1 Kd8 Nc4 Rdxf2 Rd1+ Kc7 Ne3 Rxb2 a4 Rff2 Rf1 Rfe2 Rf7+ Kb6 Nc4+ Kc5 Nxb2 Rxb2 Rf5+ Kc4 Nd1 Ra2 Rf4+ Kc5 Nc3 Ra1+ Rf1 Ra3 Rf5+ Kc4",
      played: "Rf3",
      best: "Ne4",
      cost: 617,
      why: "Black's king and rook both attack the knight, so move it. With a rook and a knight against a rook you can still play for a win.",
      bad: "36. Rf3 protected the knight only once: 36... Rxc3 37. Rxc3+ Kxc3 took all the pieces off, and Black's king was much closer to the pawns."
    },
    {
      game: "190960842628",
      opponent: 528,
      title: "What does the knight on d7 hold back?",
      moves: "d4 g6 Nf3 Nf6 Nc3 Bg7 Bg5 O-O e4 d6 e5 dxe5 dxe5 Qxd1+ Rxd1 Nfd7 Bxe7 Re8 Nd5 c6 Nc7 Rxe7 Nxa8",
      played: "Nxe5",
      best: "Re8",
      also: ["Kf8", "Nf8", "Na6"],
      cost: 393,
      why: "The knight blocks the d-file, where White's rook is waiting. First guard your last rank. If 13. Nc7, then 13... Re7, and the knight has nothing better than to go back to the corner.",
      bad: "12... Nxe5 won a pawn but opened the d-file: after 13. Rd8+ Bf8 White's rook pinned one of your bishops and attacked the other."
    },
    {
      game: "190867299906",
      opponent: 469,
      title: "The knight stands on the edge",
      moves: "d4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Bd3 d6 c4 Bg4 a4 Nc6 Bc2 Qd7 Nc3 Nb4 Be4 d5 Ne5 Bxd1 Nxd7 Nxd7 Nxd5 Bg4 Nxb4 f5 Bxb7 Rab8 Bd5+ Kh8 Nc6 Rxb2 Nxe7 Re2+ Kf1 Nb6 Bxc7 Nxd5 cxd5 f4 Bxf4 Bxd4 Nc6 Bxe3 Bxe3 Rxe3 h3 Bd7 Nxa7 Re5 Re1 Rxe1+ Kxe1 Re8+ Kf1 Bxa4 Kg1 Re1+ Kh2 Rxh1+ Kxh1 Bd7 d6 Kg7 g4 Kf7 f4 Ke6 f5+ gxf5 gxf5+ Kxf5 h4 Ke6 Kh2 Kxd6 Kg3",
      played: "Ke7",
      best: "Kc7",
      also: ["Kc5", "Ke5"],
      cost: 649,
      why: "The knight on a7 has no safe square: your bishop covers b5, c6 and c8. The king walks to b6 and takes it.",
      bad: "40... Ke7 let the knight live, and most of your advantage was gone. You won this game because White ran out of time."
    },
    {
      game: "190867299906",
      opponent: 469,
      title: "Two of your pieces are attacked",
      moves: "d4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Bd3 d6 c4 Bg4 a4 Nc6 Bc2 Qd7 Nc3 Nb4 Be4 d5 Ne5 Bxd1 Nxd7 Nxd7 Nxd5",
      played: "Bg4",
      best: "Nxd5",
      also: ["Nc2+"],
      cost: 480,
      why: "White attacks the bishop on d1 and the knight on b4, so save one of them with a capture. After 14. Bxd5 c6 you attack the bishop, and you stay a piece ahead.",
      bad: "13... Bg4 saved the bishop, but 14. Nxb4 took the knight."
    },
    {
      game: "190878932202",
      opponent: 594,
      title: "A check or a pawn?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 h3 d6 O-O Be6 Bxe6 fxe6 Bg5 Qe7 c3 d5 Bxf6 Qxf6 Re1 dxe4 Rxe4 Rf8 d4 exd4 cxd4 Nxd4 Qa4+ c6 Rxd4 Bxd4 Qxd4 e5 Qxe5+ Qxe5 Nxe5 Rd8 Nc3 Rd2 Re1 Kd8 Nc4 Rdxf2 Rd1+ Kc7 Ne3 Rxb2 a4 Rff2 Rf1 Rfe2 Rf7+ Kb6 Nc4+ Kc5 Nxb2 Rxb2",
      played: "Rf5+",
      best: "Rxg7",
      cost: 314,
      why: "The pawn on g7 is free, and h7 is next. A check is useful only if it makes something better for you.",
      bad: "30. Rf5+ drove the king to c4, where it attacked your knight. Black's king became the strongest piece on the board."
    },
    {
      game: "190878932202",
      opponent: 594,
      title: "Exchange the queens or keep them?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 h3 d6 O-O Be6 Bxe6 fxe6 Bg5 Qe7 c3 d5 Bxf6 Qxf6 Re1 dxe4 Rxe4 Rf8 d4 exd4 cxd4 Nxd4 Qa4+ c6 Rxd4 Bxd4 Qxd4 e5",
      played: "Qxe5+",
      best: "Qc4",
      also: ["Qd3", "Qe4", "Qe3", "Qb4"],
      cost: 326,
      why: "The queen is attacked, but you do not have to exchange it. You have two knights for a rook and a pawn, and Black's king is still in the centre. Bring out the knight on b1 next.",
      bad: "18. Qxe5+ won a pawn, but after 18... Qxe5 19. Nxe5 Rd8 Black's rooks took the open file and came to your second rank."
    },
    {
      game: "190878932202",
      opponent: 594,
      title: "Open the centre or develop first?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 h3 d6 O-O Be6 Bxe6 fxe6 Bg5 Qe7 c3 d5 Bxf6 Qxf6 Re1 dxe4 Rxe4 Rf8",
      played: "d4",
      best: "Nbd2",
      also: ["Qe2", "Qf1", "b4", "a4"],
      cost: 267,
      why: "The rook on a1 and the knight on b1 still stand at home. Bring them out first: Black's doubled pawns on e6 and e5 do not run away.",
      bad: "13. d4 opened the centre for Black's pieces: the bishop on c5, the queen on f6 and the rook on f8 all point towards your king."
    },
    {
      game: "190909097432",
      opponent: 548,
      title: "Why is the pawn on b4 weak?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 c3 a6 d4 b5 Nbd2 Bb7 b4 Nf6 Bd3 a5 a3 axb4 cxb4 Nc6 O-O e6 h3 Bd6",
      played: "Re1",
      best: "Nb3",
      also: ["Bxb5", "Bb2"],
      cost: 262,
      why: "The a3-pawn cannot recapture on b4, because the rook on a1 would be lost. From b3 the knight protects that rook, and b4 is safe again.",
      bad: "13. Re1 left it as it was: 13... Nxb4 14. axb4 Rxa1. Black did not see it."
    },
    {
      game: "190909097432",
      opponent: 548,
      title: "Is something free here?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 c3 a6 d4 b5 Nbd2 Bb7 b4 Nf6 Bd3 a5",
      played: "a3",
      best: "Bxb5+",
      also: ["Ne5"],
      cost: 132,
      why: "Black moved the a-pawn from a6 to a5, and now nothing protects the pawn on b5. After every move, ask what it stopped protecting.",
      bad: "9. a3 was a careful move, but it left a whole pawn on the board."
    },
    {
      game: "190906899132",
      opponent: 497,
      title: "How do you get your pawn back?",
      moves: "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 c6 Bd3 O-O O-O Re8 Nc3 d6 Re1 Bg4 a4 Nbd7 h3 Bxf3 Qxf3 e5 dxe5 dxe5 Bg3 e4 Nxe4 Nxe4 Bxe4",
      played: "f5",
      best: "Nc5",
      also: ["Qe7", "Bxb2"],
      cost: 160,
      why: "The knight attacks the bishop on e4, and next your own bishop takes on b2. Then the game is equal.",
      bad: "15... f5 also attacked the bishop, but it opened the diagonal to your king: a few moves later White had a bishop on e6 with check."
    }
  ]
};
