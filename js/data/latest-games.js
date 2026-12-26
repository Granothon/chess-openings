/*
 * Turning points of the user's latest games (26 December 2026), for the "My latest games" card.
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
  tip: "In 7 of these positions something of yours was already under attack, and your move did not deal with it. Before every move, ask: what does the last move attack?",
  positions: [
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
