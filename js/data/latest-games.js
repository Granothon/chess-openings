/*
 * Turning points of the user's latest games, for the "My latest games" card: first the batch of
 * 27 December 2026, then the one of 26 December. Keep the two newest batches and drop older ones.
 *
 *   game      end of the chess.com link; the game itself is in my-games.js
 *   moves     the game up to the position that is asked
 *   played    the move of the game; bad tells what was wrong with it
 *   best      the move to find; why explains it, also lists other moves that are accepted
 *   cost      what the move played cost, in hundredths of a pawn
 *
 * The moves were checked with Stockfish 19 on lichess.org/analysis (depth 13-30).
 */
window.MY_LATEST = {
  tip: "Big mistakes went down from 2.4 to 1.1 per game, and you leave fewer pieces under attack. Next step: in 6 of the 16 new positions something was free to take, and you played another move. Before every move, ask: what is not protected?",
  positions: [
    // 27 December 2026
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
    },
    {
      game: "190880755334",
      opponent: 151,
      title: "The bishop went back. What is free?",
      moves: "e4 c6 Bc4 d5 Bb3",
      played: "Nf6",
      best: "dxe4",
      cost: 152,
      why: "With 3. Bb3 White did not take on d5 and did not protect e4. Just take the pawn: that is one reason why 2. Bc4 does not work well against the Caro-Kann.",
      bad: "3... Nf6 is a normal developing move, but 4. e5 attacks the knight and the free pawn is gone."
    },
    // 26 December 2026
    {
      game: "190851750456",
      opponent: 512,
      title: "Your bishop is attacked - and so is something bigger",
      moves: "e4 c6 Nf3 d5 Bd3 Bg4 O-O e6 Nc3 Be7 exd5 cxd5 Bb5+ Nc6 Ne5",
      played: "a6",
      best: "Bxd1",
      cost: 1334,
      why: "White moved the pinned knight, and nothing stands between your bishop and the queen on d1 any more. White gets some material back with 9. Nxc6 bxc6 10. Bxc6+ and 11. Bxa8, but you stay far ahead.",
      bad: "8... a6 attacked one bishop and left your own on g4 to the queen: 9. Qxg4."
    },
    {
      game: "190807344316",
      opponent: 541,
      title: "Two bishops face each other",
      moves: "e4 e5 Nf3 d6 Bc4 f5 d3 fxe4 dxe4 Bg4 c3 Nf6 Nbd2 a6 Qb3 b5 h3 Bh5 g4 Bf7",
      played: "g5",
      best: "Bxf7+",
      cost: 1222,
      why: "Your bishop was attacked by the b-pawn, and Black has just put a bishop on f7, where you can take it with check. The king cannot recapture because your queen on b3 protects f7. You are a piece up.",
      bad: "11. g5 left the bishop to be taken: 11... bxc4, and your queen is attacked as well."
    },
    {
      game: "190843014098",
      opponent: 525,
      title: "The queen is attacked by a pawn",
      moves: "e4 e6 Nf3 b6 Bc4 Bb7 c3 Bxe4 d3 Bb7 O-O h6 Re1 d6 d4 a6 a4 Bxf3 Qxf3 d5 Nd2 Ne7 a5 b5 Bb3 Nbc6 h3 Nf5 Qf4 Qd7 Nf3 g5",
      played: "Ne5",
      best: "Qxf5",
      cost: 1123,
      why: "The queen is attacked, but it can simply take the knight. The e6-pawn is pinned to the king by your rook on e1, so 17... exf5 is not a legal move.",
      bad: "17. Ne5 looks active, but 17... gxf4 just took the queen."
    },
    {
      game: "190808431324",
      opponent: 522,
      title: "What does the e4-pawn hold back?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 Bb5+ Bd7 Bxd7+ Nxd7 Nd4 e6 d3 Bc5 Be3 Ngf6 Nc3 O-O O-O a6 a3 Rb8 b4 Bxd4 Bxd4 e5 Be3 d4 Bg5 dxc3 Qf3 Qe8 Rfe1 h6 Bxh6 gxh6 Re3 e4 Qf4",
      played: "exd3",
      best: "Kh7",
      also: ["Kg7", "Qe6", "Nh5", "h5"],
      cost: 617,
      why: "The pawn on e4 blocks the e-file, where White's rook is aiming at your queen, so it must stay for now. The king guards the h6-pawn and you are still two knights ahead.",
      bad: "20... exd3 opened the e-file: 21. Rxe8 won your queen for a rook."
    },
    {
      game: "190849255516",
      opponent: 530,
      title: "Which piece protects the rook on e1?",
      moves: "e4 d5 exd5 Qxd5 Nc3 Qe6+ Nge2 Qd7 d4 Qd8 Ng3 Nc6 Be3 Nf6 Bb5 Bd7 O-O a6 Bxc6 Bxc6 h3 e6 Qd2 Bd6 Bf4 Bxf4 Qxf4 O-O Rfe1 Bd7 Rad1 Re8 d5 exd5 Nxd5 Nxd5",
      played: "Rxd5",
      best: "Rxe8+",
      cost: 477,
      why: "Exchange the rooks first. After 19... Bxe8 20. Qe4 you attack the knight on d5 twice and win the piece back.",
      bad: "19. Rxd5 took away the only defender of the rook on e1, and 19... Rxe1+ won it."
    },
    {
      game: "190843407762",
      opponent: 508,
      title: "The queen is attacked by a pawn",
      moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 e6 N1f3 Be7 Nxf7 Kxf7 Ne5+ Ke8 Qh5+ g6 Qf3 Qxd4 Qc3 Qe4+ Be3 Nf6 f3",
      played: "Nd5",
      best: "Qxc2",
      also: ["Qb4", "Qh4+", "Qa4"],
      cost: 467,
      why: "The f-pawn attacks your queen. Taking on c2 also offers a queen exchange, and that is what you want when you are a piece ahead.",
      bad: "13... Nd5 left the queen where it was: 14. fxe4. You won this game in the end, but here the whole advantage was gone."
    },
    {
      game: "190808431324",
      opponent: 522,
      title: "A pawn fork in two steps",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 Bb5+ Bd7 Bxd7+ Nxd7 Nd4 e6 d3 Bc5 Be3 Ngf6 Nc3",
      played: "O-O",
      best: "Bxd4",
      cost: 500,
      why: "First take the knight, then use the pawns: 10. Bxd4 e5, and if the bishop goes back to e3, 11... d4 attacks the bishop and the knight on c3 at the same time.",
      bad: "9... O-O is a normal move, but the fork was there. You missed it for three moves and then found it yourself with 12... Bxd4."
    },
    {
      game: "190807344316",
      opponent: 541,
      title: "Black's f-pawn is gone. What is weak?",
      moves: "e4 e5 Nf3 d6 Bc4 f5 d3 fxe4 dxe4 Bg4",
      played: "c3",
      best: "Qd5",
      also: ["Bxf7+"],
      cost: 266,
      why: "The queen steps out of the pin and threatens mate on f7. The pawn on b7 is loose too, so Black cannot defend everything.",
      bad: "6. c3 is your usual Italian move, but with Black's f-pawn gone you could strike at f7 at once."
    },
    {
      game: "190860573734",
      opponent: 632,
      title: "Black's queen can suddenly see your knight",
      moves: "e4 g6 Nf3 Bg7 Bc4 Nc6 c3 d6 d4 Nf6 d5 Na5 Qa4+ Bd7 Qxa5 O-O Bg5 b6 Qa3 Nxe4 b4 Nxg5 Nxg5 e5",
      played: "O-O",
      best: "h4",
      also: ["Ne4", "Nf3"],
      cost: 468,
      why: "The move 12... e5 opened the line from d8 to your knight on g5. The pawn protects the knight, and it can also start an attack against the king.",
      bad: "13. O-O did not answer the threat: after 13... Qxg5 your extra piece was gone."
    },
    {
      game: "190843014098",
      opponent: 525,
      title: "What does the bishop on b7 attack?",
      moves: "e4 e6 Nf3 b6 Bc4 Bb7",
      played: "c3",
      best: "Nc3",
      also: ["d3", "Qe2"],
      cost: 119,
      why: "The bishop on b7 looks straight at your e4-pawn, so protect it first. The knight does that and develops at the same time.",
      bad: "4. c3 takes this square from the knight and leaves the pawn without protection: 4... Bxe4."
    },
    {
      game: "190843014098",
      opponent: 525,
      title: "The e6-pawn cannot move. Why not?",
      moves: "e4 e6 Nf3 b6 Bc4 Bb7 c3 Bxe4 d3 Bb7 O-O h6 Re1 d6 d4 a6 a4 Bxf3 Qxf3 d5 Nd2 Ne7 a5 b5 Bb3 Nbc6 h3 Nf5",
      played: "Qf4",
      best: "Bxd5",
      also: ["Qxf5"],
      cost: 781,
      why: "The e6-pawn is pinned: the king stands behind it and your rook is on e1. So it cannot recapture, and the bishop on d5 attacks the knight on c6 as well.",
      bad: "15. Qf4 let the chance go, and on f4 the queen could be attacked by the g-pawn. That happened on the next move."
    },
    {
      game: "190860573734",
      opponent: 632,
      title: "A whole piece ahead - what is attacked?",
      moves: "e4 g6 Nf3 Bg7 Bc4 Nc6 c3 d6 d4 Nf6 d5 Na5 Qa4+ Bd7 Qxa5 O-O Bg5 b6 Qa3 Nxe4",
      played: "b4",
      best: "Be3",
      also: ["Bc1", "Bd2", "Bf4", "h4"],
      cost: 354,
      why: "The knight on e4 attacks your bishop, so bring it to safety. You are a piece ahead and need nothing special: just do not lose anything.",
      bad: "11. b4 ignored the threat. After 11... Nxg5 12. Nxg5 a move with the e-pawn opens the way for Black's queen to your knight, and the advantage was gone."
    },
    {
      game: "190807737246",
      opponent: 510,
      title: "Is f7 really weak?",
      moves: "e4 e5 Nf3 d6 Bc4 Bg4 c3 c6 Qb3 Qc7 O-O Bxf3 gxf3 a5 d4 b5",
      played: "Bxf7+",
      best: "Be2",
      also: ["Bd3"],
      cost: 497,
      why: "The b-pawn attacks your bishop, and a calm retreat is enough: you keep both bishops and the stronger centre.",
      bad: "9. Bxf7+ gave a bishop for one pawn: f7 was protected by the king and also by the queen along the seventh rank. Count the defenders before you sacrifice."
    },
    {
      game: "190851750456",
      opponent: 512,
      title: "Far behind - is there a way to save the game?",
      moves: "e4 c6 Nf3 d5 Bd3 Bg4 O-O e6 Nc3 Be7 exd5 cxd5 Bb5+ Nc6 Ne5 a6 Qxg4 axb5 Qxg7 Nxe5 Qxh8 Kd7 Nxb5 Nf6 Qg7 Qg8 Qh6 Nf3+ Kh1 Ng4 Qf4 Nge5 gxf3 Bg5 Qxe5 Qg6 Qc7+ Ke8 Nd6+ Kf8 Qxb7 Rd8 Qc7 Kg7 d4 Qf6 Bxg5",
      played: "Qxg5",
      best: "Qxf3+",
      cost: 9993,
      why: "This is a draw by perpetual check: 25. Kg1 Qg4+ 26. Kh1 Qf3+ and so on. When you are losing, look for checks that never end.",
      bad: "24... Qxg5 took a bishop, but it gave White time to attack your king with 25. Qxf7+."
    },
    {
      game: "190803567854",
      opponent: 544,
      title: "The rook gives check and attacks a pawn",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 d4 Nf6 Nc3 Nc6 Bb5 Bd7 Bxc6 Bxc6 Bf4 Nh5 g3 Nxf4 gxf4 e6 Qd3 Be7 Ne5 f5 Nxc6 bxc6 O-O-O O-O Rhe1 Rb8 b3 Ba3+ Kd2 Bb4 Qe3 Re8 Rg1 g6 Rge1 Bxc3+ Qxc3 e5 fxe5 Rc8 Qe3 Qa5+ Ke2 Qxa2 e6 Qxc2+ Rd2 Qe4 Qxe4 dxe4 Kf1 Rxe6 Red1 f4 d5 Rd6 dxc6 Rxd2 Rxd2 e3 fxe3 fxe3 Re2 Rf8+ Ke1 Rc8 Rxe3 Rxc6 Re8+ Kf7 Rb8 Re6+ Kd2 a5 Kc3 Re3+ Kd2 Rh3 Rb5 Rxh2+ Kc3 Rh3+ Kd4 Rh4+ Ke3 a4 bxa4 Rxa4 Rb7+",
      played: "Kf6",
      best: "Kg8",
      cost: 522,
      why: "White's rook attacks your king and the h7-pawn at the same time. From g8 the king protects the pawn, and two extra pawns win the endgame.",
      bad: "47... Kf6 48. Rxh7 lost a pawn, and with only one pawn left the position was a draw."
    },
    {
      game: "190803567854",
      opponent: 544,
      title: "Attack or clean up first?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 d4 Nf6 Nc3 Nc6 Bb5 Bd7 Bxc6 Bxc6 Bf4 Nh5 g3 Nxf4 gxf4 e6 Qd3 Be7 Ne5 f5 Nxc6 bxc6 O-O-O O-O Rhe1 Rb8 b3 Ba3+ Kd2 Bb4 Qe3 Re8 Rg1 g6 Rge1 Bxc3+ Qxc3 e5 fxe5 Rc8 Qe3 Qa5+ Ke2 Qxa2 e6 Qxc2+ Rd2 Qe4 Qxe4 dxe4 Kf1 Rxe6 Red1 f4 d5 Rd6 dxc6 Rxd2 Rxd2",
      played: "e3",
      best: "Rxc6",
      cost: 261,
      why: "First take the dangerous passed pawn. Your own pawns on e4 and f4 are not going anywhere, and you are two pawns ahead.",
      bad: "32... e3 33. fxe3 fxe3 exchanged your strong pawns while White's c-pawn was still on the board."
    }
  ]
};
