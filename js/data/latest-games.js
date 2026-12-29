/*
 * Turning points of the user's latest games, for the "My latest games" card: first the
 * batch of 28-29 December 2026 (19 games on the user name re*** and 3 five-minute games on ku***), then the
 * evening batch of 28 December 2026 (4 games on ku***). Keep the two newest batches and drop
 * older ones.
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
  tip: "You played 22 games: 16 with 10 minutes (9 won, 2 drawn, 5 lost), 3 with 5 minutes (2 won, 1 lost) and 3 with 3 minutes (2 won, 1 lost on time). The opening went well again: 36 of your 43 moves were book moves, and the other 7 were sound. In 8 of the 9 games you did not win, you were clearly better at some point. Four of them were as good as won: twice you missed mate in one, once you gave away the queen two moves from mate, and once you pushed a pawn into stalemate. Three of those four moves you played in 1 to 10 seconds with more than 2 minutes left. The fourth came with 7 seconds left, after four moves had used more than 2 of your 3 minutes. So when you are winning and have time, slow down: before every move, also before a check, ask what the opponent can do after it. A 3-minute game has no time for that question, so learn it in the long games first. Then practise one thing until it is automatic: checkmate with king and queen against a lone king.",
  positions: [
    // 28-29 December 2026 (re***, the newest game on ku***)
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
    },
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
    }
  ]
};
