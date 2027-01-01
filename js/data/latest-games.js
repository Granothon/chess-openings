/*
 * Turning points of the user's latest games, for the "My latest games" card: first the
 * batch of 31 December 2026 - 1 January 2027 (12 games on the user name ku***), then the batch of
 * 28-30 December 2026 (24 games on re*** and 11 games on ku***). Keep the two newest batches and
 * drop older ones.
 *
 *   game      end of the chess.com link; the game itself is in my-games.js
 *   moves     the game up to the position that is asked
 *   played    the move of the game; bad tells what was wrong with it
 *   best      the move to find; why explains it, also lists other moves that are accepted
 *   cost      what the move played cost, in hundredths of a pawn; 1000 or more also stands for a
 *             missed mate and for a won ending that became a draw
 *
 * The tip compares blitz with blitz and rapid with rapid: mistakes and ratings of different time
 * controls are not comparable.
 *
 * The moves were checked with Stockfish 19 on lichess.org/analysis (depth 13-30).
 */
window.MY_LATEST = {
  tip: "You played 12 games: 8 with 5 minutes (6 won, 2 lost), 3 with 10 minutes (1 won, 1 drawn, 1 lost) and 1 with 3 minutes (won). With 5 minutes you won 6 of 8; in the batch before it was 2 of 5. The opening was faultless: all 14 of your moves in book positions were book moves. The four games you did not win each turned on one move. You left your queen on a file that had just opened. You moved the knight that blocked the black queen, and were mated on the back rank. You took on b7 when two pieces protected it. And in one 5-minute game you had a winning attack, but two moves had taken 77 seconds and the clock ran out. You also missed a mate in one after 3 seconds, and traded rooks into a lost pawn ending after 2 seconds. So the advice is the same as before, with one addition. When you are ahead, stop for a few seconds before every move and ask what the opponent can do after it. But in a 5-minute game do not spend more than 20 seconds on one move.",
  positions: [
    // 31 December 2026 - 1 January 2027 (ku***)
    {
      game: "191502566544",
      opponent: 556,
      title: "You have an extra piece. Which of your pieces has not moved yet?",
      moves: "e4 e5 Nf3 d6 Bc4 Qe7 c3 Be6 Bxe6 Qxe6 d4 exd4 Nbd2 dxc3 bxc3 d5 Nd4 Qf6 O-O Bd6 Re1 Ne7 N2f3 O-O e5 Bxe5 Nxe5 Re8 Qa4 Nbc6 Nexc6 Nxc6 Rxe8+ Rxe8",
      played: "Nf3",
      best: "Be3",
      also: ["Bd2", "Bb2", "Ba3"],
      cost: 1030,
      why: "18. Be3 brings out the bishop and protects the knight on d4. The knight must stay there: it blocks the diagonal from Black's queen to your pawn on c3. 18. Bd2 is good too.",
      bad: "18. Nf3 opened that diagonal: 18... Qxc3 attacked the rook on a1 and the bishop on c1 at once. Three moves later Black's rook mated you on e1. You used 8 seconds."
    },
    {
      game: "191465243300",
      opponent: 587,
      title: "Your queen and rook attack b7. Count: how many pieces protect it?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 d5 exd5 Nxd5 Bxd5 Qxd5 Nc3 Qa5 O-O Bd6 Re1 Qb4 Nd5 Qa5 Nc3 Bd7 Bd2 O-O-O Ne4 Qd5 Nxd6+ cxd6 c4 Qc5 b4 Qb6 a4 Nxb4 Rb1 a5 Bxb4 axb4 Qb3 Rhe8 Qxb4 Qa6 Ng5 Re7 d4 Rde8",
      played: "Qxb7+",
      best: "Ne4",
      also: ["dxe5", "d5"],
      cost: 1090,
      why: "Black's queen and king both protect b7, so taking there loses material. 24. Ne4 is the strongest move: the knight joins the attack, and Black's queen is tied to the defence of b7. 24. dxe5 is good too.",
      bad: "24. Qxb7+ Qxb7 25. Rxb7 Kxb7: you took a pawn and a queen, Black took a queen and a rook. You were winning and came out a rook behind. Before you take on a protected square, count the attackers and the defenders."
    },
    {
      game: "191465243300",
      opponent: 587,
      title: "The black king went into the corner. Look at the squares around it.",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 d5 exd5 Nxd5 Bxd5 Qxd5 Nc3 Qa5 O-O Bd6 Re1 Qb4 Nd5 Qa5 Nc3 Bd7 Bd2 O-O-O Ne4 Qd5 Nxd6+ cxd6 c4 Qc5 b4 Qb6 a4 Nxb4 Rb1 a5 Bxb4 axb4 Qb3 Rhe8 Qxb4 Qa6 Ng5 Re7 d4 Rde8 Qxb7+ Qxb7 Rxb7 Kxb7 dxe5 dxe5 Ne4 Bxa4 Rb1+ Ka7 Ra1 f5 Rxa4+ Kb6 Rb4+ Ka5 Rb5+ Ka4 Nc3+ Ka3 Nb1+ Ka2 Nc3+ Ka1",
      played: "Ra5+",
      best: "Rb1#",
      cost: 1000,
      why: "36. Rb1 is checkmate: the rook gives check, and your knight on c3 guards both a2 and the rook.",
      bad: "36. Ra5+ let the king out again: 36... Kb2. You played it in 3 seconds. When the enemy king stands in a corner, look at every check first."
    },
    {
      game: "191465243300",
      opponent: 587,
      title: "Black's rook took your pawn on c7. Take the rook, or the pawn on f4?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 d5 exd5 Nxd5 Bxd5 Qxd5 Nc3 Qa5 O-O Bd6 Re1 Qb4 Nd5 Qa5 Nc3 Bd7 Bd2 O-O-O Ne4 Qd5 Nxd6+ cxd6 c4 Qc5 b4 Qb6 a4 Nxb4 Rb1 a5 Bxb4 axb4 Qb3 Rhe8 Qxb4 Qa6 Ng5 Re7 d4 Rde8 Qxb7+ Qxb7 Rxb7 Kxb7 dxe5 dxe5 Ne4 Bxa4 Rb1+ Ka7 Ra1 f5 Rxa4+ Kb6 Rb4+ Ka5 Rb5+ Ka4 Nc3+ Ka3 Nb1+ Ka2 Nc3+ Ka1 Ra5+ Kb2 Nd1+ Kc2 Ra1 Rd7 Ne3+ Kb2 Re1 Red8 Re2+ Kb3 Kf1 Rd1+ Nxd1 Rxd1+ Re1 Rd7 c5 e4 Rb1+ Kc4 Rc1+ Kd4 c6 Rc7 Ke2 f4 f3 e3 Rc2 g5 h3 h5 h4 gxh4 Rc1 Rc8 c7 Ke5 Rc5+ Kd6 Rc4 Rxc7",
      played: "Rxc7",
      best: "Rxf4",
      cost: 1270,
      why: "58. Rxf4 takes a free pawn and keeps the rooks on the board. Then Black has only one pawn more, and the game is level.",
      bad: "58. Rxc7 traded the rooks, and Black had two pawns more in a pawn ending. That is lost: with no pieces left, nothing stops the extra pawns. You got a draw only because Black stalemated you at the end. You used 2 seconds."
    },
    {
      game: "191385877878",
      opponent: 617,
      title: "Black took on e6, and the d-file is open. What does Black's queen attack?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bb4+ c3 Bc5 b4 Bd6 O-O O-O Re1 a5 b5 Ne7 a4 c6 d4 cxb5 Bxb5 Nc6 Bxc6 bxc6 dxe5 Nxe4 Rxe4 Bc7 e6 dxe6",
      played: "Ba3",
      best: "Qxd8",
      also: ["Nbd2", "Re1", "Qe1"],
      cost: 1250,
      why: "Black's queen attacks your queen down the open d-file, and nothing protects your queen. 17. Qxd8 trades the queens, and you keep your extra piece. 17. Nbd2, which protects the queen, is good too.",
      bad: "17. Ba3 attacked the rook on f8, but it was Black's move: 17... Qxd1+. You got only a rook for your queen. When a file opens, look along it before you go on with your own plan."
    },
    {
      game: "191385877878",
      opponent: 617,
      title: "You are far behind. Can your knights keep giving check?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bb4+ c3 Bc5 b4 Bd6 O-O O-O Re1 a5 b5 Ne7 a4 c6 d4 cxb5 Bxb5 Nc6 Bxc6 bxc6 dxe5 Nxe4 Rxe4 Bc7 e6 dxe6 Ba3 Qxd1+ Re1 Qd7 Bxf8 Bd6 Bxd6 Qxd6 Nbd2 Ba6 Ne4 Qd3 Rad1 Qc4 Ra1 f5 Nd6 Qxc3 Rxe6 Qxa1+ Re1 Qxa4 Nxf5 Rf8 Ne7+ Kf7 Ng5+ Kf6 Nxh7+ Kf7",
      played: "Nxf8",
      best: "Ng5+",
      cost: 830,
      why: "32. Ng5+ Kf6 33. Nh7+ Kf7 34. Ng5+: the knight checks again and again, and the king cannot get away. The same position three times is a draw.",
      bad: "32. Nxf8 won a rook but ended the checks. Black's queen and bishop were still too strong, and the a-pawn ran to a2. When you are losing and can give check for ever, take the draw."
    },
    // 28-30 December 2026 (re*** and ku***)
    {
      game: "191287598016",
      opponent: 624,
      title: "Black's queen took back on d7. What does it attack now?",
      moves: "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 c6 Nf3 Nf6 Bd3 Bg4 O-O e6 Re1 Bb4 Bd2 O-O a3 Bxc3 Bxc3 Qc7 h3 Bxf3 Qxf3 Nbd7 b4 b5 a4 bxa4 Rxa4 Rfe8 b5 cxb5 Bxb5 Rab8 Bxd7 Qxd7",
      played: "d5",
      best: "Ra5",
      also: ["Rc4", "Rea1", "Ra3", "Ra6", "Rb4", "Ra2", "Raa1"],
      cost: 450,
      why: "The queen on d7 attacks your rook on a4, and nothing protects the rook. 20. Ra5 moves it to a safe square. Another safe square is fine too, and so is 20. Rea1, which protects the rook.",
      bad: "20. d5 left the rook where it was: 20... Qxa4. You lost a whole rook for nothing. After every capture by the opponent, look at what the capturing piece attacks from its new square."
    },
    {
      game: "191287598016",
      opponent: 624,
      title: "You are winning. Before you give check: what can take your queen?",
      moves: "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 c6 Nf3 Nf6 Bd3 Bg4 O-O e6 Re1 Bb4 Bd2 O-O a3 Bxc3 Bxc3 Qc7 h3 Bxf3 Qxf3 Nbd7 b4 b5 a4 bxa4 Rxa4 Rfe8 b5 cxb5 Bxb5 Rab8 Bxd7 Qxd7 d5 Qxa4 Bxf6 gxf6 Qg3+ Kf8 dxe6 fxe6 Qd6+ Kf7 Qc7+ Qd7 Qxd7+ Re7 Qd6 Rbb7 Rc1 a5 Qf4 Ra7 Qh6 Ke8",
      played: "Qg6+",
      best: "Qxf6",
      also: ["Re1", "Rb1", "Qh5+"],
      cost: 2000,
      why: "31. Qxf6 takes a pawn, and nothing can take the queen there. You keep a queen and a rook against two rooks.",
      bad: "31. Qg6+ put the queen on a square the pawn on h7 attacks: 31... hxg6. You were winning easily, had more than 4 minutes left and used 4 seconds. A check is not safe just because it is a check."
    },
    {
      game: "191238562096",
      opponent: 512,
      title: "Black's king has lost its pawn cover. Is there a check?",
      moves: "e4 c6 Nf3 d5 e5 Nd7 d4 e6 Bg5 f6 exf6 Ngxf6 Ne5 h6 Bxf6 gxf6",
      played: "Ng6",
      best: "Qh5+",
      cost: 500,
      why: "9. Qh5+ is check, and the king must go to e7. Then 10. Ng6+ is a fork: the knight gives check and attacks the rook on h8. You win a rook.",
      bad: "9. Ng6 attacked the rook without check, so Black had time to move it: 9... Rg8. You only traded your knight for a bishop. Look for a check first: a check leaves the opponent no time."
    },
    {
      game: "191238562096",
      opponent: 512,
      title: "Black pushed a pawn to h5. Is it protected?",
      moves: "e4 c6 Nf3 d5 e5 Nd7 d4 e6 Bg5 f6 exf6 Ngxf6 Ne5 h6 Bxf6 gxf6 Ng6 Rg8 Nxf8 Nxf8 Bd3 Qd6 O-O e5 Re1 h5",
      played: "Nd2",
      best: "Qxh5+",
      also: ["dxe5"],
      cost: 440,
      why: "Nothing protects the pawn on h5, and your queen sees it from d1: 14. Qxh5+ takes it with check. 14. dxe5 first, and Qxh5+ after it, is even stronger.",
      bad: "14. Nd2 developed a piece and left the free pawn alone. One move later Black's bishop came to g4, and the chance was gone."
    },
    {
      game: "191238562096",
      opponent: 512,
      title: "Black's queen and rook both look at g2. How do you close the g-file?",
      moves: "e4 c6 Nf3 d5 e5 Nd7 d4 e6 Bg5 f6 exf6 Ngxf6 Ne5 h6 Bxf6 gxf6 Ng6 Rg8 Nxf8 Nxf8 Bd3 Qd6 O-O e5 Re1 h5 Nd2 Bg4 f3 Be6 dxe5 fxe5 Nf1 O-O-O Ng3 Rh8 Bf5 d4 Ne4 Qe7 Bxe6+ Qxe6 Nc5 Qe7 Ne4 h4 h3 Rg8 Nf2 Qg7",
      played: "Kf1",
      best: "Ng4",
      cost: 1140,
      why: "Black threatens 26... Qxg2 checkmate. 26. Ng4 puts the knight between the queen and g2, and two pawns protect it. The game is level again.",
      bad: "26. Kf1 did not stop the threat: 26... Qxg2+ came with check, and after 27. Ke2 the queen and the rook were inside your position. Three moves later you resigned."
    },
    {
      game: "191236798408",
      opponent: 540,
      title: "White blocked your check with the queen. Trade queens, or take a pawn?",
      moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 c5 Nc6 cxd6 cxd6 d5 Ne5 Nge2 O-O Nd4 Bg4 Be2 Bxe2 Qxe2 Qa5 O-O Rac8 Bf4 e6 Nb3 Qc7 dxe6 fxe6 Bxe5 dxe5 Rfd1 Rfd8 Rxd8+ Qxd8 Nb5 Qb6 Rc1 Rxc1+ Nxc1 Qc6 Nb3 Nxe4 Na5 Qc1+ Qf1",
      played: "Qxf1+",
      best: "Qxb2",
      also: ["Qc2"],
      cost: 540,
      why: "24... Qxb2 takes a second pawn and keeps the queens on the board. Your queen attacks the knight on b5, and ...a6 comes next: White's knights are far from home. 24... Qc2 is good too.",
      bad: "24... Qxf1+ traded the queens, and the attack was over. White's knights then took your pawns on a7 and b7, and your advantage was gone. When you are attacking and the opponent's pieces stand loose, keep the queens."
    },
    {
      game: "191207620948",
      opponent: 606,
      title: "White pushed the pawn from b2 to b4. What did that pawn protect?",
      moves: "e4 c6 Bc4 d5 exd5 cxd5 Bb5+ Bd7 Bxd7+ Nxd7 Nf3 Ngf6 O-O e5 d4 e4 Nfd2 Be7 Nc3 O-O f3 Rc8 fxe4 dxe4 Ncxe4 Nxe4 Nxe4 Nf6 Nxf6+ Bxf6 c3 Re8 Rf4 Bg5 Rg4 Bxc1 Qxc1 Qd7 Qg5 g6 Rh4 f5 b4",
      played: "Qg7",
      best: "Rxc3",
      cost: 220,
      why: "The pawn on b2 protected the pawn on c3. When it moved to b4, nothing protected c3 any more: 22... Rxc3 takes a pawn for nothing.",
      bad: "22... Qg7 lost nothing, but it left the free pawn on the board. You were a pawn behind, and this was the chance to win it back."
    },
    {
      game: "191207620948",
      opponent: 606,
      title: "One move later. Is there still something to take?",
      moves: "e4 c6 Bc4 d5 exd5 cxd5 Bb5+ Bd7 Bxd7+ Nxd7 Nf3 Ngf6 O-O e5 d4 e4 Nfd2 Be7 Nc3 O-O f3 Rc8 fxe4 dxe4 Ncxe4 Nxe4 Nxe4 Nf6 Nxf6+ Bxf6 c3 Re8 Rf4 Bg5 Rg4 Bxc1 Qxc1 Qd7 Qg5 g6 Rh4 f5 b4 Qg7 g4",
      played: "h6",
      best: "Rxc3",
      also: ["fxg4", "Qc7", "Rf8"],
      cost: 380,
      why: "The pawn on c3 is still unprotected: 23... Rxc3 takes it, and the game is level.",
      bad: "23... h6 put the pawn on a square that the queen and the rook both attack, and only your queen protects it. You lost the pawn: 24. Qxh6. Before you push a pawn, count who attacks its new square and who protects it."
    },
    {
      game: "191206523852",
      opponent: 603,
      title: "White's bishop left f8. What does the rook on f1 threaten?",
      moves: "e4 c6 Qh5 Nf6 Qf3 e5 c4 Bc5 Nc3 O-O b4 Bxb4 Na4 d5 cxd5 cxd5 exd5 Bg4 Qb3 Na6 h3 Bf5 Nf3 Qxd5 Qxd5 Nxd5 Nxe5 Rae8 f4 f6 Bc4 fxe5 O-O Rd8 fxe5 Kh8 d4 Nc3 Nxc3 Bxc3 Rb1 b6 Bg5 Rxd4 Be7 Bxb1 Bxf8 Bd3 Bc5",
      played: "Rxc4",
      best: "Bxf1",
      also: ["Bxc4", "Rd8", "h6", "h5"],
      cost: 2000,
      why: "The rook on f1 threatens 26. Rf8 checkmate: your king on h8 has no square to go to. 25... Bxf1 takes that rook, and you stay a piece ahead. 25... Bxc4 and 25... Rd8 stop the mate too.",
      bad: "25... Rxc4 took a bishop and left f8 open: 26. Rf8 was checkmate. You were a piece ahead, had more than 6 minutes left and used 5 seconds. Two moves earlier 23... Bxb1 had allowed the same kind of mate, 24. Rxf8, and White missed it."
    },
    {
      game: "191188889664",
      opponent: 528,
      title: "You are hunting the white king. Which check is safe?",
      moves: "e4 c6 d4 d5 e5 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 c5 Bg5 Be7 Qd2 cxd4 Bxe7 Qxe7 Nxd4 Nc6 c3 Nxe5 O-O Nf6 Re1 Nc4 Qg5 Nxb2 Qxg7 Rg8 Qh6 Nd3 Nxe6 Nxe1 Nc7+ Qxc7 Qxf6 Rxg2+ Kf1 Qxh2 Qh8+ Ke7 Qxa8 Qg1+ Ke2 Qxf2+ Kd1",
      played: "Qd2+",
      best: "Qe2+",
      also: ["Qc2+", "Qf3+"],
      cost: 2000,
      why: "24... Qe2+ 25. Kc1 Qc2 is checkmate: your knight on e1 protects the queen on c2. The checks on c2 and f3 also mate in two. Before you give a check, look at what can take the queen on her new square.",
      bad: "24... Qd2+ put the queen on a square the knight on b1 protects: 25. Nxd2. You were two moves from mate and lost the queen for nothing, and then the game. You had almost 3 minutes left and used 10 seconds."
    },
    {
      game: "191184063510",
      opponent: 282,
      title: "Your pawn attacks the knight on g4, and it did not move",
      moves: "e4 e5 Nf3 f6 Bc4 g6 c3 Ne7 d4 d5 exd5 c6 dxc6 Nexc6 O-O exd4 Re1+ Ne5 Nxd4 Qb6 b4 Be7 Bf4 Ng4 h3 Nc6",
      played: "Qb3",
      best: "hxg4",
      cost: 250,
      why: "Take it: 14. hxg4. The bishop on c8 takes the pawn back, and you have a knight for a pawn. When you attack a piece and it stays, look first if you can just take it.",
      bad: "14. Qb3 was still winning, but the knight stayed on the board. You thought for 20 seconds here and had 20 seconds left for the rest of the game. In a 3-minute game, take the free piece at once."
    },
    {
      game: "191184063510",
      opponent: 282,
      title: "Black's queen took your rook. Look at the black king first",
      moves: "e4 e5 Nf3 f6 Bc4 g6 c3 Ne7 d4 d5 exd5 c6 dxc6 Nexc6 O-O exd4 Re1+ Ne5 Nxd4 Qb6 b4 Be7 Bf4 Ng4 h3 Nc6 Qb3 Nxd4 cxd4 Qxd4 Bf7+ Kf8 hxg4 Qxa1",
      played: "Bd6",
      best: "Bh6#",
      cost: 1000,
      why: "18. Bh6 is checkmate. The bishop on f7 takes e8 and g8 from the king, the bishop on h6 takes g7, and your queen protects the bishop on f7. Before you answer a capture, look at every check you have.",
      bad: "18. Bd6 put the bishop on a square the bishop on e7 attacks, and it was taken: 18... Bxd6. You had 7 seconds left, and the game was lost on time two moves later. The time went earlier: moves 11 to 14 took more than 2 of your 3 minutes."
    },
    {
      game: "191182118686",
      opponent: 642,
      title: "White pushed a pawn to g4. Is it protected?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 d4 Nc6 Nc3 Nf6 Bb5 Bd7 g4",
      played: "e6",
      best: "Bxg4",
      cost: 200,
      why: "No. Your bishop and your knight both attack g4, and nothing protects it. Take it with the bishop: 7... Bxg4 also pins the knight on f3 to the queen. Not 7... Nxg4, because then the knight no longer protects d5, and White takes that pawn.",
      bad: "7... e6 was a normal move, but it left a free pawn on the board. When the opponent pushes a pawn towards your pieces, first count what attacks it and what protects it."
    },
    {
      game: "191182118686",
      opponent: 642,
      title: "White pushed a pawn to c4. What happens if you take it?",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 d4 Nc6 Nc3 Nf6 Bb5 Bd7 g4 e6 g5 Ne4 O-O Nxc3 bxc3 Be7 Bxc6 Bxc6 Qd3 O-O h4 f6 gxf6 Bxf6 c4",
      played: "Rc8",
      best: "dxc4",
      cost: 390,
      why: "15... dxc4 does three things: it takes a pawn, it attacks the queen, and it opens the line of your bishop on c6 to the knight on f3. The queen has to move, and then your bishop takes the knight: for example 16. Qxc4 Bxf3, and you are a knight ahead.",
      bad: "15... Rc8 was not bad, but it won nothing. Your pawn on d5 stood in front of your own bishop. When a pawn of yours can capture, look at what stands behind it."
    },
    {
      game: "191182118686",
      opponent: 642,
      title: "The knight attacks your queen and your rook",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 d4 Nc6 Nc3 Nf6 Bb5 Bd7 g4 e6 g5 Ne4 O-O Nxc3 bxc3 Be7 Bxc6 Bxc6 Qd3 O-O h4 f6 gxf6 Bxf6 c4 Rc8 Bg5 Bxg5 Nxg5 g6 Nxe6",
      played: "Rf3",
      best: "Qxh4",
      also: ["dxc4", "Qd7", "Qf6"],
      cost: 870,
      why: "Save the queen: she is worth much more than the rook. The best square is h4: 18... Qxh4 takes a pawn and stands next to the white king, and the game is still good for you.",
      bad: "18... Rf3 attacked the white queen, but your own queen was still attacked: 19. Nxd8 Rxd3 20. Nxc6. You got a queen for a queen, but the knight took your bishop as well, and a pawn attacked your rook on d3. You came out a rook behind. When two of your pieces are attacked, move the more valuable one."
    },
    {
      game: "191177018818",
      opponent: 614,
      title: "Two white knights have no protection. Which one do you take?",
      moves: "e4 c6 Bc4 d5 exd5 cxd5 Bb5+ Bd7 Bxd7+ Nxd7 Qf3 Ngf6 d4 e6 Bg5 Be7 Bxf6 Bxf6 c4 Bxd4 cxd5 Qa5+ Nd2 Qxd5 Qg4 O-O Ne4 Qa5+ Nd2 Bxb2 Rb1 Nf6 Qf3 Qe5+ Ne2 Rac8 Qxb7 Bc3 Rc1 Rfd8 O-O",
      played: "Bxd2",
      best: "Qxe2",
      also: ["Ng4", "Rb8"],
      cost: 990,
      why: "The one on e2, with the queen. Your bishop must stay on c3: it stands between the white rook on c1 and your rook on c8. After 21... Qxe2 you are a piece ahead, and the knight on d2 is still attacked.",
      bad: "21... Bxd2 also won a knight, but the bishop left the c-file: 22. Rxc8. You could not take back, because after 22... Rxc8 23. Qxc8+ your king has no escape square and is mated on the back rank. You were winning easily, lost a rook here and then the game."
    },
    {
      game: "191162604592",
      opponent: 563,
      title: "Your knight gave check and attacks a rook",
      moves: "e4 c6 Nf3 d5 exd5 cxd5 c4 dxc4 Qa4+ Nc6 Qxc4 Be6 Qe2 Nb4 d3 Qa5 Bd2 Qb6 Nc3 Nc2+ Kd1",
      played: "Qxb2",
      best: "Nxa1",
      cost: 990,
      why: "Finish what the knight started: it gave check on c2 and attacks the rook on a1 at the same time. After 11... Nxa1 you have won a rook.",
      bad: "11... Qxb2 took a pawn and left the rook. After that the knight could not get out any more, and White won it two moves later. A rook is worth five pawns: take the bigger piece first."
    },
    {
      game: "191174682840",
      opponent: 582,
      title: "White's bishop took a pawn on e5. What does it attack?",
      moves: "d4 Nf6 c4 g6 Nc3 Bg7 e3 O-O c5 Nc6 b3 Re8 Bb2 b6 Bb5 bxc5 dxc5 Bb7 Nf3 Rb8 O-O d6 cxd6 cxd6 Qd3 a6 Ba4 d5 Rad1 e5 Qd2 Re7 Nxd5 Nxd5 Qxd5 Qxd5 Rxd5 Nb4 Rd2 Nxa2 Bxe5",
      played: "Nb4",
      best: "Bxe5",
      cost: 730,
      why: "It attacks your rook on b8 and your bishop on g7. Take it: after 21... Bxe5 22. Nxe5 Rxe5 23. Rxa2 both sides have lost a bishop and a knight, and the game is level.",
      bad: "21... Nb4 saved the knight and forgot the rook: 22. Bxb8, and you resigned. When the opponent takes something, first see if you can take back."
    },
    {
      game: "191123467786",
      opponent: 569,
      title: "You are a queen ahead. What can you take for free?",
      moves: "e4 c6 Bc4 d5 exd5 cxd5 Bb3 Nc6 Nf3 d4 d3 Nf6 O-O Bg4 Qe2 e5 Bg5 Be7 Nbd2 O-O Ne4 h6 Bxf6 Bxf6 Nxf6+ Qxf6 Qe4 Bxf3 gxf3 Rac8 c3 Rfd8 Rfd1 Na5 Bd5 Nc6 Qxd4 Nxd4 cxd4",
      played: "Qe6",
      best: "Rxd5",
      also: ["Qg5+", "Qg6+"],
      cost: 1350,
      why: "Nothing protects the bishop on d5, so the rook takes it. After 20... Rxd5 you are a full queen ahead.",
      bad: "20... Qe6 put the queen on a square the bishop attacks: 21. Bxe6. You got only the bishop for it, and the game was level again. Before you let go of a piece, look at what attacks the square it lands on."
    },
    {
      game: "191123467786",
      opponent: 569,
      title: "King and queen against a lone king: mate in one",
      moves: "e4 c6 Bc4 d5 exd5 cxd5 Bb3 Nc6 Nf3 d4 d3 Nf6 O-O Bg4 Qe2 e5 Bg5 Be7 Nbd2 O-O Ne4 h6 Bxf6 Bxf6 Nxf6+ Qxf6 Qe4 Bxf3 gxf3 Rac8 c3 Rfd8 Rfd1 Na5 Bd5 Nc6 Qxd4 Nxd4 cxd4 Qe6 Bxe6 fxe6 dxe5 Rc7 f4 Rcd7 f5 exf5 e6 Re7 h4 Rxe6 h5 Kh7 Re1 Rxe1+ Rxe1 Rxd3 b3 a5 Re3 Rxe3 fxe3 Kg8 Kg2 Kf7 Kf3 Ke6 Kf4 b5 e4 fxe4 Kxe4 Kd6 Kd4 a4 Kc3 a3 Kb4 Ke6 Kxb5 Kf6 Kb4 g6 Kxa3 gxh5 b4 h4 b5 Ke7 b6 Kd7 Kb4 Kc6 a4 h3 Ka5 h2 Ka6 h1=Q b7 Qf1+ Ka7 Qf2+ Ka8 Qb6 b8=Q Qa6+ Qa7 Qxa7+ Kxa7 h5 Ka6 Kc7 Kb5 h4 a5 Kb8 Ka6 Ka8 Kb6 h3 a6 h2 a7 h1=Q Ka6 Qa1+ Kb6 Qxa7+ Kc6 Kb8 Kb5 Kb7 Kc4 Kc6 Kb4 Kd5 Kb5 Qb7+ Ka5 Kc5 Ka4",
      played: "Qb5+",
      best: "Qb4#",
      cost: 1000,
      why: "72... Qb4 is checkmate. Your king on c5 protects the queen, and the queen takes away every square the white king could go to. Look for the square next to the king that your own king protects.",
      bad: "72... Qb5+ was only a check, and the king walked out to a3. You played it in 1 second with more than 3 minutes left. A little later the same position came up three times, and the won game was a draw."
    },
    {
      game: "191163221968",
      opponent: 577,
      title: "Your knight can take a knight on g4 or on g6. Which one?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 O-O O-O d5 exd5 Ne7 a3 Bd6 Re1 Ng4 Ne5 Ng6",
      played: "Nxg6",
      best: "Nxg4",
      cost: 1100,
      why: "The one on g4. It has one defender, the bishop on c8, and two attackers: your knight and your queen. After 13. Nxg4 Bxg4 14. Qxg4 you are a piece ahead.",
      bad: "13. Nxg6 took the knight that was well protected, and the other knight stayed next to your king: 13... Bxh2+ 14. Kf1, and after 14... fxg6 Black attacks f2 and wins. Black took back with the other pawn, and you escaped."
    },
    {
      game: "191163221968",
      opponent: 577,
      title: "Trade the queens, or take a pawn?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 O-O O-O d5 exd5 Ne7 a3 Bd6 Re1 Ng4 Ne5 Ng6 Nxg6 Bxh2+ Kf1 hxg6 Be2 Nf6 Qd3 Nxd5 Nxd5 Qxd5 Bf3 Qd6 g4 Be6 Kg2 Rfe8 Bd2 Bf4 Bxf4 Qxf4 Re4 Qd6 Rd1 Bd5 Rxe8+ Rxe8 Bxd5 Qxd5+ f3 f5 gxf5 gxf5 Kg3 Rd8 Re1 Qd6+ f4 Kf8 Rh1 Qxd4 Rh8+ Ke7 Rxd8 Qxd8",
      played: "Qxd8+",
      best: "Qxf5",
      cost: 610,
      why: "Take the pawn: nothing protects f5. You are two pawns down, and after 35. Qxf5 only one. With queens on the board that game is close to level.",
      bad: "35. Qxd8+ traded the queens in 3 seconds. A pawn ending with two pawns less is simply lost. Trade pieces when you are ahead, not when you are behind. Black then misplayed the ending and gave you another chance."
    },
    {
      game: "191163221968",
      opponent: 577,
      title: "A black pawn stands next to your king",
      moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 O-O O-O d5 exd5 Ne7 a3 Bd6 Re1 Ng4 Ne5 Ng6 Nxg6 Bxh2+ Kf1 hxg6 Be2 Nf6 Qd3 Nxd5 Nxd5 Qxd5 Bf3 Qd6 g4 Be6 Kg2 Rfe8 Bd2 Bf4 Bxf4 Qxf4 Re4 Qd6 Rd1 Bd5 Rxe8+ Rxe8 Bxd5 Qxd5+ f3 f5 gxf5 gxf5 Kg3 Rd8 Re1 Qd6+ f4 Kf8 Rh1 Qxd4 Rh8+ Ke7 Rxd8 Qxd8 Qxd8+ Kxd8 Kh4 c5 Kg5 b5 Kxf5 a5 Ke4 b4 a4 b3 Kd3 c4+ Kxc4 Ke7",
      played: "Kd4",
      best: "Kxb3",
      also: ["Kb5", "Kc3"],
      cost: 1000,
      why: "Take it: the pawn on b3 is free. After 43. Kxb3 your king goes for the pawn on a5 next, and your pawns on the queenside win the game.",
      bad: "43. Kd4 walked past the pawn in 2 seconds, and the win was gone at once. In a pawn ending every pawn counts: take a free one before anything else."
    },
    {
      game: "191163221968",
      opponent: 577,
      title: "You are winning. What happens if the pawn gives check?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 O-O O-O d5 exd5 Ne7 a3 Bd6 Re1 Ng4 Ne5 Ng6 Nxg6 Bxh2+ Kf1 hxg6 Be2 Nf6 Qd3 Nxd5 Nxd5 Qxd5 Bf3 Qd6 g4 Be6 Kg2 Rfe8 Bd2 Bf4 Bxf4 Qxf4 Re4 Qd6 Rd1 Bd5 Rxe8+ Rxe8 Bxd5 Qxd5+ f3 f5 gxf5 gxf5 Kg3 Rd8 Re1 Qd6+ f4 Kf8 Rh1 Qxd4 Rh8+ Ke7 Rxd8 Qxd8 Qxd8+ Kxd8 Kh4 c5 Kg5 b5 Kxf5 a5 Ke4 b4 a4 b3 Kd3 c4+ Kxc4 Ke7 Kd4 Kf6 Ke4 g6 Kf3 Kf5 Kg3 Kf6 Kg4 Kg7 Kg5 Kf7 f5 gxf5 Kxf5 Ke7 Ke5 Kd7 Kd5 Kc7 Kc5 Kb7 Kb5 Ka7 Kxa5 Kb7 Kb5 Ka7 a5 Kb7 a6+ Ka7 Ka5 Ka8 Kb4 Ka7 Kb5 Ka8 Kb6 Kb8",
      played: "a7+",
      best: "Kb5",
      also: ["Ka5", "Kc6", "Kc5"],
      cost: 1000,
      why: "Black's king goes to a8 and then has no square left, and Black's only pawn is blocked: stalemate, a draw. Keep the pawn on a6 and walk the king back to take the pawn on b3 first.",
      bad: "63. a7+ Ka8 64. Ka6 left Black without a single move: stalemate. You had two and a half minutes left and played both moves in a few seconds. When the opponent has almost nothing left that can move, check before every move that he still has one."
    },
    {
      game: "191122827816",
      opponent: 575,
      title: "Two of your pieces attack the pawn on c3. How many defend it?",
      moves: "Nf3 d5 e4 dxe4 Ne5 Nf6 Bc4 Be6 Bxe6 fxe6 Nc4 Nc6 d3 g6 dxe4 Nxe4 Qe2 Qd5 Ne3 Qa5+ c3",
      played: "Nxc3",
      best: "Bg7",
      also: ["O-O-O", "Qh5"],
      cost: 470,
      why: "Two as well: the pawn on b2 and the knight on b1. So leave the pawn and bring out your bishop. You are a pawn ahead with a good position.",
      bad: "11... Nxc3 gave a knight for a pawn. With two attackers against two defenders, the side that takes first loses. You won this game anyway, because White later lost the queen to a knight check."
    },
    {
      game: "191179022138",
      opponent: 563,
      title: "The knight attacks your queen. Must the queen move?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bxd4 Nxd4 Nxd4 Qxd4 O-O O-O Re8 e5 Nh5 Qd5 Re7 Re1 Nf4",
      played: "Qf3",
      best: "Bxf4",
      cost: 310,
      why: "No: the knight on f4 has no protection, and your bishop on c1 takes it. After 13. Bxf4 you are two pieces ahead.",
      bad: "13. Qf3 moved the queen away in 10 seconds and let the knight go back. When a piece attacks you, first look if you can simply take it."
    },
    {
      game: "191179022138",
      opponent: 563,
      title: "You are a piece ahead. Where is your bishop safe?",
      moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bxd4 Nxd4 Nxd4 Qxd4 O-O O-O Re8 e5 Nh5 Qd5 Re7 Re1 Nf4 Qf3 Ne6",
      played: "Bg5",
      best: "Nc3",
      also: ["Be3", "Rd1", "Qg3"],
      cost: 690,
      why: "Bring out the last knight with 14. Nc3: you are a bishop ahead, and every piece that comes into play makes that count more. On e3 the bishop would be safe as well.",
      bad: "14. Bg5 put the bishop on a square the knight on e6 attacks, with nothing protecting it: 14... Nxg5. The extra piece was gone, and the game was level. You still won it in the endgame."
    },
    {
      game: "191178057004",
      opponent: 544,
      title: "Count the attackers and the defenders of your bishop on g5",
      moves: "e4 c5 Nf3 b6 Bc4 e6 c3 Nc6 d4 d5 exd5 exd5 Qe2+ Be7 Bb3 Nf6 O-O O-O Bg5 Ne4",
      played: "Nbd2",
      best: "Bxe7",
      also: ["Bf4", "Be3", "Bc1"],
      cost: 600,
      why: "The knight on e4 and the bishop on e7 both attack it, and only your knight on f3 defends it. Trade it with 11. Bxe7, or move it away.",
      bad: "11. Nbd2 left the bishop where it was: 11... Nxg5 12. Nxg5 Bxg5, and you were a piece down after 6 seconds of thought. You won this game anyway, because Black gave the piece back later."
    },
    {
      game: "191162047972",
      opponent: 593,
      title: "Count the attackers and the defenders of the knight on a7",
      moves: "e4 e5 Nf3 Nc6 Bc4 h6 c3 Nf6 d3 Bd6 O-O O-O Be3 a6 a4 Be7 Nbd2 d6 b4 Bg4 b5 axb5 axb5 Na7",
      played: "d4",
      best: "Bxa7",
      also: ["Rxa7", "h3", "Ra4"],
      cost: 120,
      why: "Two pieces attack it, your bishop on e3 and your rook on a1, and only the rook on a8 defends it. After 13. Bxa7 Black cannot take back: 13... Rxa7 14. Rxa7 costs him a rook as well.",
      bad: "13. d4 left the knight alone, and it stood on a7 for nine more moves. Then it took your pawn on b5. This was your chance to win a piece, and in the end you lost the game."
    }
  ]
};
