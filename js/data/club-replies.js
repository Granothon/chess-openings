/*
 * What club players really play: extra variations for the openings defined in the other files.
 * They were picked from the user's own games against 500-700 rated opponents.
 * Moves shared with an existing variation need no explanation here - the first one found is used.
 */
(function () {
  'use strict';

  function add(openingId, lines) {
    (window.OPENINGS || []).forEach(function (o) {
      if (o.id !== openingId) return;
      lines.forEach(function (l) { l.group = 'club'; o.lines.push(l); });
    });
  }
  /** Moves without explanations, for the part shared with earlier variations. */
  function plain(text) {
    return text.split(' ').map(function (san) { return [san]; });
  }

  /* ================= Italian Game (White) ================= */

  var philidor = plain('e4 e5 Nf3').concat([
    ['d6', "The Philidor Defence - very common at club level. Solid, but the pawn shuts in the f8-bishop."],
    ['Bc4', "Stay with the Italian set-up. (3.d4 is the sharpest move, but this keeps you on familiar ground.)",
      { alt: { 'c3': "Too slow before the bishop is out. Develop first with 3.Bc4 - or open the centre with 3.d4." } }]
  ]);

  var petrov = plain('e4 e5 Nf3').concat([
    ['Nf6', "The Petrov Defence. Instead of defending e5, Black attacks e4."],
    ['Nxe5', "Take it! White wins the pawn for now, and Black has to know the right reply.",
      { alt: {
        'Nc3': "Solid and playable, but you let Black off without a problem. The e5-pawn is free to take: 3.Nxe5!",
        'Bc4': "This leaves your own e4-pawn hanging: 3...Nxe4. Take first with 3.Nxe5.",
        'Ng5': "The knight attacks nothing that matters and is chased away by 3...h6. The e5-pawn is there for the taking: 3.Nxe5." } }]
  ]);

  var quietD6 = plain('e4 e5 Nf3 Nc6 Bc4').concat([
    ['d6', "A modest move you will meet often. Black protects e5 but shuts in the f8-bishop."],
    ['c3', "The usual Italian plan: prepare d2-d4 and open a path for the queen to b3."]
  ]);

  var knights = plain('e4').concat([
    ['Nc6', "The Nimzowitsch Defence. Black develops a knight and does not fight for the centre with a pawn yet."],
    ['Nf3', "Develop as usual. If Black now plays 2...e5, you are in the Italian Game.",
      { alt: { 'd4': "Also very good. We play 2.Nf3 because 2...e5 then leads to the Italian Game that you know." } }],
    ['Nf6', "Black attacks e4 with the second knight."],
    ['e5', "The pawn moves forward and attacks the knight.",
      { alt: {
        'Nc3': "Solid, but the knight on f6 can be chased at once: 3.e5.",
        'd3': "It protects e4, but it is too modest. 3.e5 attacks the knight and wins time."
      } }]
  ]);

  add('italian', [
    {
      id: 'club-scandinavian',
      name: 'Scandinavian Defence',
      key: '1...d5 2.exd5 Qxd5 3.Nc3',
      eco: 'B01',
      summary: "The most common reply to 1.e4 after 1...e5. Black attacks the e-pawn at once, but after the exchange the queen comes out too early. White develops with gain of time and gets an easy, active game.",
      plans: [
        "White: take on d5, hit the queen with Nc3 and develop naturally: d4, Nf3, Bc4, Bd2.",
        "Remember the trick Bd2 followed by Nd5: it uncovers an attack on the queen on a5.",
        "If Black retreats 3...Qd8 instead, just play d4, Nf3 and Bc4 - you are two moves ahead in development."
      ],
      moves: plain('e4').concat([
        ['d5', "The Scandinavian Defence. Black attacks e4 on move one."],
        ['exd5', "The right answer: exchange, and the black queen has to come out early.",
          { alt: { 'e5': "Playable, but it lets Black off easily: Black gets a comfortable position with ...c5 or ...Bf5, and the c8-bishop is not shut in. With 2.exd5 you win time against the queen instead.",
            'Nc3': "Black can push 2...d4 and chase the knight. Exchange first - then Nc3 comes with gain of time against the queen.",
            'd3': "Too passive: 2...dxe4 3.dxe4 Qxd1+ and your king can no longer castle. Take on d5." } }],
        ['Qxd5', "The queen recaptures - and becomes a target."],
        ['Nc3', "Development with gain of time: the queen has to move again."],
        ['Qa5', "The main square. The queen stays active and can pin the c3-knight."],
        ['d4', "White takes the centre."],
        ['Nf6', "Black develops and covers e4 and d5."],
        ['Nf3', "Simple development."],
        ['c6', "Giving the queen a way back to c7 or d8."],
        ['Bc4', "The bishop goes to its active Italian square, looking at f7."],
        ['Bf5', "Black's bishop comes out before ...e6 closes the door."],
        ['Bd2', "A sly move: when the c3-knight moves, the bishop will attack the queen on a5."],
        ['e6', "Black covers d5 and opens the f8-bishop."],
        ['Nd5', "The point! The queen is attacked by the bishop, and 8...cxd5 9.Bxa5 loses the queen."],
        ['Qd8', "The queen has to go all the way home."],
        ['Nxf6+', "Exchanging the best defender."],
        ['Qxf6', "Black recaptures with the queen."],
        ['Qe2', "White is ready to castle and has d4-d5 in mind. More space, better development - a clear plus."]
      ])
    },
    {
      id: 'club-philidor',
      name: 'Philidor: 3...Nf6',
      key: '2...d6 3.Bc4 Nf6 4.Nc3',
      eco: 'C41',
      summary: "Black sets up solidly but passively. White develops both knights, opens the centre with d4 and gets a freer game with more space. No tricks needed - just healthy moves.",
      plans: [
        "White: Nc3, d4 and castle. After ...exd4 Nxd4 your pieces have more room than Black's.",
        "Next come Re1, Bf4 and Qd2 or Qf3; the knight on d4 can go to f5.",
        "Black will look for ...c6 and ...d5. Keep an eye on the d5 square."
      ],
      moves: philidor.concat([
        ['Nf6', "Natural development with an attack on e4."],
        ['Nc3', "Protecting e4 with a developing move and covering d5. (4.d3 is fine too, just slower.)"],
        ['Be7', "Black prepares to castle."],
        ['d4', "Now White opens the centre."],
        ['exd4', "Black releases the tension."],
        ['Nxd4', "The knight is beautifully placed in the centre."],
        ['O-O', "Black castles."],
        ['O-O', "White has more space and freer pieces. Continue with Re1 and Bf4."]
      ])
    },
    {
      id: 'club-legal-mate',
      name: "Philidor: Legal's Mate",
      key: '2...d6 3.Bc4 Bg4 4.Nc3 h6? 5.Nxe5!',
      eco: 'C41',
      summary: "One of the oldest traps in chess, and it really happens at club level. Black pins the knight on f3, but the pin is not real: White moves the knight anyway, gives up the queen and mates with three minor pieces.",
      plans: [
        "The pattern: bishop on c4, knight on c3, Black's bishop on g4 and no black knight on c6.",
        "Check before you jump: if Black has played ...Nc6, then 5.Nxe5? simply loses a piece to 5...Nxe5. In that case play h3.",
        "If Black sees it and plays 5...dxe5, take the bishop with 6.Qxg4 - you are a pawn up with a great position."
      ],
      moves: philidor.concat([
        ['Bg4', "Pinning the knight to the queen - it seems."],
        ['Nc3', "Development, and the trap is set."],
        ['h6', "A wasted move. Black should develop with ...Nc6 or ...Nf6."],
        ['Nxe5', "The famous sacrifice! The knight ignores the pin."],
        ['Bxd1', "Taking the queen loses at once. (5...dxe5 6.Qxg4 only costs a pawn.)"],
        ['Bxf7+', "Check - the king has a single square."],
        ['Ke7', "Forced."],
        ['Nd5#', "Checkmate with three minor pieces."]
      ])
    },
    {
      id: 'club-damiano',
      name: 'Damiano Defence (2...f6?)',
      key: '2...f6 3.Nxe5!',
      eco: 'C40',
      summary: "Protecting e5 with the f-pawn looks logical but is a serious mistake: it weakens the king and takes f6 from the knight. White can sacrifice the knight on e5, and if Black takes it the king is hunted across the board.",
      plans: [
        "White: 3.Nxe5! fxe5? 4.Qh5+ - and either the rook on h8 falls or the king has to run.",
        "If Black avoids it with 3...Qe7, retreat 4.Nf3. After 4...Qxe4+ 5.Be2 you win time by chasing the queen.",
        "3.Bc4 is also good for White - but 3.Nxe5 is even stronger."
      ],
      moves: plain('e4 e5 Nf3').concat([
        ['f6', "The Damiano Defence - a mistake with a name. The king's diagonal is opened."],
        ['Nxe5', "The refutation. The knight cannot safely be taken.",
          { alt: { 'Bc4': "A good developing move, and White is better. But 3.Nxe5! is even stronger: if 3...fxe5 4.Qh5+ the black king is in deep trouble." } }],
        ['fxe5', "Accepting loses. (3...Qe7 is the least bad.)"],
        ['Qh5+', "This diagonal is the problem with 2...f6."],
        ['Ke7', "4...g6 5.Qxe5+ would fork the king and the rook on h8."],
        ['Qxe5+', "The queen keeps chasing."],
        ['Kf7', "The only square."],
        ['Bc4+', "Another piece joins with check."],
        ['d5', "Giving back a pawn to open the bishop's diagonal."],
        ['Bxd5+', "White already has three pawns for the knight, and the attack goes on."],
        ['Kg6', "The king is out in the open."],
        ['h4', "Threatening h5+ - a quiet pawn move that decides the game."],
        ['h5', "Stopping the pawn."],
        ['Bxb7', "A beautiful blow: 9...Bxb7 10.Qf5+ Kh6 11.d4+ gives a mating attack, and otherwise the rook on a8 falls. White is winning."]
      ])
    },
    {
      id: 'club-qf6',
      name: 'Early Queen (2...Qf6)',
      key: '2...Qf6 3.Nc3 c6 4.d4',
      eco: 'C40',
      summary: "Black protects e5 with the queen and dreams of a quick mate on f2. The queen is badly placed there: it takes f6 from the knight and will be chased around while White develops.",
      plans: [
        "White: Nc3 threatens Nd5, then d4 and Bg5 win more time against the queen.",
        "Develop, open the centre and castle queenside - the lead in development decides.",
        "Always check f2 and f7 when queens come out early: the mate threat is real, but easy to stop."
      ],
      moves: plain('e4 e5 Nf3').concat([
        ['Qf6', "The queen protects e5, but comes out much too early."],
        ['Nc3', "Threatening Nd5, which would hit the queen and c7 at the same time."],
        ['c6', "Covering d5 - and taking the c6 square from Black's own knight."],
        ['d4', "Open the centre while Black's pieces sleep."],
        ['exd4', "Black takes."],
        ['Bg5', "Another developing move that attacks the queen."],
        ['Qg6', "The queen runs."],
        ['Qxd4', "White has regained the pawn and has almost every piece in play. Black has only the queen."],
        ['d6', "Black finally opens a bishop."],
        ['O-O-O', "White is fully mobilised and the d6-pawn is already a target. A winning advantage in practice."]
      ])
    },
    {
      id: 'club-petrov',
      name: 'Petrov Defence: Main Plan',
      key: '2...Nf6 3.Nxe5 d6 4.Nf3 Nxe4 5.Nc3',
      eco: 'C42',
      summary: "Black counter-attacks e4 instead of defending e5. The simplest plan for White is modern and easy to remember: allow doubled c-pawns, castle queenside and start a kingside attack.",
      plans: [
        "White: Be3, Qd2, O-O-O and then h4-h5 with a pawn storm.",
        "The doubled c-pawns are harmless: they protect d4 and b4 and open the d-file for your rook.",
        "Black will usually castle kingside - straight into your attack."
      ],
      moves: petrov.concat([
        ['d6', "The correct order: first chase the knight, then take on e4."],
        ['Nf3', "The knight goes back."],
        ['Nxe4', "Now Black regains the pawn safely."],
        ['Nc3', "Challenging the strong knight at once."],
        ['Nxc3', "Black exchanges."],
        ['dxc3', "Towards the d-file! The c1-bishop and the queen are now free to move."],
        ['Be7', "Black prepares to castle."],
        ['Be3', "Development, making room for queenside castling."],
        ['O-O', "Black's king is where White wants it."],
        ['Qd2', "Clearing the way for O-O-O."],
        ['Nd7', "Black develops towards f6 or e5."],
        ['O-O-O', "Kings on opposite sides. White continues with h4 and an attack."]
      ])
    },
    {
      id: 'club-petrov-trap',
      name: 'Petrov: Copycat Trap',
      key: '2...Nf6 3.Nxe5 Nxe4? 4.Qe2!',
      eco: 'C42',
      summary: "What happens if Black simply copies White's moves. One queen move wins material by force, and the natural retreat even loses the queen to a discovered check.",
      plans: [
        "Remember 4.Qe2: it attacks the knight and lines up against the king on the e-file.",
        "If Black defends with 4...Qe7, play 5.Qxe4 d6 6.d4 - after 6...dxe5 7.dxe5 you are a healthy pawn up.",
        "Discovered checks are the strongest weapon in chess: the moving piece can go anywhere."
      ],
      moves: petrov.concat([
        ['Nxe4', "Copying is a mistake here. Black had to play 3...d6 first."],
        ['Qe2', "Attacks the knight - and the king behind it on the e-file.", { alt: {
          'Nc3': "A normal developing move, but Black just exchanges knights with 4...Nxc3 and is level. 4.Qe2! wins at least a pawn." } }],
        ['Nf6', "The natural retreat, and a blunder. (4...Qe7 loses only a pawn.)"],
        ['Nc6+', "Discovered check from the queen, and the knight attacks the queen on d8."],
        ['Be7', "Whatever Black does, the queen is lost."],
        ['Nxd8', "White has won the queen."]
      ])
    },
    {
      id: 'club-italian-d6-bg4',
      name: 'Italian: 3...d6 and ...Bg4',
      key: '3...d6 4.c3 Bg4 5.Qb3!',
      eco: 'C50',
      summary: "Black pins the knight too early. The bishop has left b7 unprotected and f7 is weak: one queen move attacks both. This is the reward for the modest move 4.c3.",
      plans: [
        "White: as soon as the c8-bishop leaves home, look at Qb3 - it hits b7 and f7 together.",
        "Take the pawn on b7 and bring the queen back to a6. Don't get greedier than that.",
        "The doubled f-pawns after ...Bxf3 don't matter: you have an extra pawn and the bishop pair."
      ],
      moves: quietD6.concat([
        ['Bg4', "A natural pin, but it leaves b7 unprotected."],
        ['Qb3', "A double attack on f7 and b7. Black cannot cover both comfortably.",
          { alt: { 'b4': "You miss a big chance: the bishop has just left b7 unprotected. 5.Qb3! attacks b7 and f7 at once." } }],
        ['Qd7', "Protecting f7."],
        ['Qxb7', "So the other pawn falls."],
        ['Rb8', "Black gains time against the queen."],
        ['Qa6', "Back to safety. The queen keeps an eye on the c6-knight."],
        ['Bxf3', "Black damages White's pawns."],
        ['gxf3', "White is a pawn up with the two bishops. A clear advantage."]
      ])
    },
    {
      id: 'club-italian-d6-be6',
      name: 'Italian: ...d6 and ...Be6',
      key: '3...d6 4.c3 Nf6 5.d3 Be6',
      eco: 'C50, C55',
      summary: "Black offers to trade your best piece, the Italian bishop. Accept: after ...fxe6 Black has doubled pawns, and Qb3 attacks b7 and e6 straight away. The same position arises from the Two Knights after 4.d3 d6 5.c3 Be6.",
      plans: [
        "White: take on e6, play Qb3, castle and bring the knight from b1 to d2 and c4.",
        "The doubled e-pawns control the centre but can become weak. Don't rush - build up with Re1 and a4 or d4.",
        "Don't ignore the attacked bishop: 6.b4? Bxc4 7.dxc4 Nxe4 costs a pawn."
      ],
      moves: quietD6.concat([
        ['Nf6', "Development with an attack on e4."],
        ['d3', "Protecting e4 quietly. (5.d4 looks natural, but this keeps everything under control.)",
          { alt: { 'd4': "Too early, because e4 is not protected: after 5...exd4 or 5...Nxe4 Black gets rid of your centre. Protect e4 with 5.d3 first.",
            'Qe2': "The queen protects e4, but a pawn can do that job, and the queen is needed on b3. Play 5.d3." } }],
        ['Be6', "Black offers to trade the strong Italian bishop."],
        ['Bxe6', "Accept: Black's pawn structure is damaged for good.",
          { alt: { 'b4': "This overlooks the threat: the bishop on c4 is attacked, and 6...Bxc4 7.dxc4 Nxe4 costs you a pawn and the initiative. Deal with the bishop first." } }],
        ['fxe6', "Doubled pawns, but also a half-open f-file for Black."],
        ['Qb3', "The point: b7 and e6 are both attacked."],
        ['Qc8', "Protecting both pawns, but the queen is passive."],
        ['O-O', "White castles; there is no hurry."],
        ['Be7', "Black develops."],
        ['Nbd2', "The knight heads for c4. White has the better structure and an easy game."]
      ])
    },
    {
      id: 'club-italian-h6',
      name: 'Italian: 3...h6',
      key: '3...h6 4.d4',
      eco: 'C50',
      summary: "Black is afraid of Ng5 and spends a move on preventing it. That gives White time to open the centre immediately. Whenever the opponent wastes a move in the opening, opening the position is the right reaction.",
      plans: [
        "White: d4 at once, recapture with the knight, Nc3 and castle.",
        "Your lead in development matters most when the centre is open.",
        "The slower 4.c3 is not bad, but it gives Black the time back."
      ],
      moves: plain('e4 e5 Nf3 Nc6 Bc4').concat([
        ['h6', "Preventing Ng5 - but it develops nothing."],
        ['d4', "Punish the lost time: open the centre."],
        ['exd4', "Black takes."],
        ['Nxd4', "The knight is strong in the centre."],
        ['Nf6', "Black attacks e4."],
        ['Nc3', "Development with protection."],
        ['Bb4', "Pinning the knight and renewing the threat to e4."],
        ['Nxc6', "Removing a defender and damaging Black's pawns."],
        ['bxc6', "Black recaptures towards the centre."],
        ['O-O', "The king is safe, and 8...Bxc3 9.bxc3 Nxe4 would open lines for White's pieces."],
        ['d6', "Black protects the centre."],
        ['Qd4', "The queen attacks the bishop on b4 and dominates the centre. White is comfortably better developed."]
      ])
    },
    {
      id: 'club-two-knights-bc5',
      name: 'Two Knights: 4.d3 Bc5',
      key: '3...Nf6 4.d3 Bc5 5.c3',
      eco: 'C54-C55',
      summary: "The most natural set-up for both sides, and one you will meet all the time. It leads to the Giuoco Pianissimo by another move order. Knowing the simple plan c3, O-O, Re1, Bb3, h3 and Nbd2 is enough to play it with confidence.",
      plans: [
        "White: Nbd2-f1-g3 brings the last knight to the kingside; d3-d4 comes when everything is ready.",
        "Don't play Ng5 here: Black simply castles, and the knight has to go back.",
        "Tuck the bishop away to b3 before ...Na5 or ...b5 comes with gain of time."
      ],
      moves: plain('e4 e5 Nf3 Nc6 Bc4 Nf6 d3').concat([
        ['Bc5', "Black develops actively, with an eye on f2."],
        ['c3', "Preparing d3-d4 and giving the bishop a retreat on c2.",
          { alt: { 'Ng5': "Here this is too early: Black castles, f7 is protected twice, and the knight soon has to go back. Use the time for development." } }],
        ['d6', "Black supports e5."],
        ['O-O', "The king goes to safety."],
        ['O-O', "Black does the same."],
        ['Re1', "Supporting e4 and freeing f1 for a knight."],
        ['a6', "Making a retreat square on a7."],
        ['Bb3', "The bishop steps back in advance, out of reach of ...Na5 and ...b5."],
        ['Ba7', "Black makes the same precaution."],
        ['h3', "Preventing the annoying pin ...Bg4."],
        ['h6', "And Black prevents Bg5."],
        ['Nbd2', "On to f1 and g3. A calm position with a clear plan for White."]
      ])
    },
    {
      id: 'club-nimzo-nd5',
      name: '1...Nc6 Nimzowitsch: 3...Nd5',
      key: '1...Nc6 2.Nf3 Nf6 3.e5 Nd5',
      eco: 'B00',
      summary: "Black brings out the knights and leaves the centre to you. Chase the f6-knight with your pawns: every pawn move wins time, and you get more space.",
      plans: [
        "White: e5, d4 and c4 push the knight back to b6. Then develop with Nc3, Bd3 and O-O.",
        "If Black plays 2...e5, you are in the Italian Game: 3.Bc4. After 2...d6 take the centre with 3.d4.",
        "After 2...d5 exchange: 3.exd5 Qxd5 4.Nc3 attacks the queen and wins time."
      ],
      moves: knights.concat([
        ['Nd5', "The best square in the centre, but the knight will not stay there long."],
        ['d4', "Protects e5 and opens a path for the bishop on c1.",
          { alt: {
            'Bc4': "It attacks the knight, but 4...Nb6 attacks your bishop and wins the time back. Pawns first: 4.d4.",
            'c4': "Just as good: 4...Nb6 5.d4 leads to the same position. Here we play 4.d4 first."
          } }],
        ['d6', "Black attacks your strong pawn on e5."],
        ['c4', "The pawn attacks the knight and takes more space."],
        ['Nb6', "The knight has moved three times and now stands at the edge of the game."],
        ['exd6', "A simple solution: exchange before Black puts more pressure on e5."],
        ['exd6', "Black takes back and opens the way for the f8-bishop."],
        ['Nc3', "The knight develops and controls d5."],
        ['Be7', "Black prepares to castle."],
        ['h3', "Now the bishop from c8 cannot come to g4 and pin your knight."],
        ['O-O', "Black castles."],
        ['Bd3', "The bishop looks at h7, and you castle next. White has more space and the easier game."]
      ])
    },
    {
      id: 'club-nimzo-ne4',
      name: '1...Nc6 Nimzowitsch: 3...Ne4',
      key: '3.e5 Ne4 4.d3 Nc5 5.d4 Ne6 6.d5',
      eco: 'B00',
      summary: "The knight goes forward to e4, where it has no support. Your pawns chase it from square to square, until one pawn attacks both black knights at once.",
      plans: [
        "White: d3, d4 and d5. Each pawn move attacks a knight, so Black has no time to develop.",
        "After 6.d5 one of the two knights is lost. If one of them moves away, take the other one.",
        "If the knight goes to a6 instead (5...Na6), 6.d5 still chases the knight on c6."
      ],
      moves: knights.concat([
        ['Ne4', "An active square, but no black piece or pawn protects the knight there."],
        ['d3', "Attack it at once.",
          { alt: {
            'd4': "A natural move, but it gives Black time to support the knight with 4...d5. Attack it first: 4.d3.",
            'Nc3': "This lets Black exchange the badly placed knight. Chase it with 4.d3 instead."
          } }],
        ['Nc5', "The knight has to move again."],
        ['d4', "The same pawn attacks it once more.",
          { alt: { 'Nc3': "A good developing move, but you can win even more time: 5.d4 attacks the knight again." } }],
        ['Ne6', "This looks safe, but now both knights stand on squares that a pawn on d5 attacks."],
        ['d5', "The fork! One pawn attacks two knights, and only one of them can get away.",
          { alt: { 'Bc4': "A normal developing move, but it gives Black time for 6...d5. The fork 6.d5 wins a knight." } }],
        ['d6', "Black attacks e5 and hopes for a pawn or two in return."],
        ['dxc6', "Take the knight.",
          { alt: { 'dxe6': "This wins a knight too, but 7...Bxe6 helps Black to develop the bishop. 7.dxc6 is a little better." } }],
        ['bxc6', "Black takes back, but only a pawn."],
        ['Bc4', "Develop with an eye on e6 and f7. White is a whole knight ahead for one pawn."]
      ])
    }
  ]);

  /* ================= Caro-Kann (Black) ================= */

  var nf3 = plain('e4 c6').concat([
    ['Nf3', "A flexible developing move, very common at club level. White keeps the d-pawn back for now."],
    ['d5', "Always the same answer: whatever White plays on move two, ...d5 challenges e4."]
  ]);
  var nf3Exchange = nf3.concat([
    ['exd5', "White exchanges at once."],
    ['cxd5', "Recapture with the c-pawn - you keep a central pawn and get the c-file."]
  ]);

  add('caro-kann', [
    {
      id: 'club-ck-bf5-ng5',
      name: 'Classical with 5.Ng5',
      key: '3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng5',
      eco: 'B18',
      summary: "Instead of the usual 5.Ng3, White jumps forward and looks at f7. The attack is not dangerous if you close the diagonal with ...e6 and develop calmly.",
      plans: [
        "Black: ...e6 first, then ...Be7, ...Nf6 and castle. After that ...c5 attacks White's centre.",
        "If White gives up a knight with 7.Nxf7 Kxf7 8.Ne5+, go back with 8...Ke8. You are a piece ahead for one pawn.",
        "In that line never go forward: 8...Kf6 9.g4 attacks your bishop, and White wins the piece back with a strong attack."
      ],
      moves: plain('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5').concat([
        ['Ng5', "The knight avoids your bishop and looks at f7. White has now moved it three times."],
        ['e6', "The pawn closes the diagonal from c4 to f7 and opens the way for your bishop on f8.",
          { alt: {
            'e5': "This opens the diagonal to f7: after 6.Bc4 the bishop and the knight both attack it.",
            'h6': "Playable, but 6.Nxf7 Kxf7 brings your king out. 5...e6 is calmer.",
            'Nf6': "A sound developing move too, but 5...e6 first makes f7 safe from a bishop on c4."
          } }],
        ['N1f3', "The other knight protects g5 and may go on to e5."],
        ['Be7', "The bishop develops and attacks the knight on g5.",
          { alt: {
            'Nf6': "One move too early: 7.Ne5 attacks f7 a second time, and only your king protects it.",
            'h6': "Strong as well: the knight has to leave. 6...Be7 also attacks it, and develops a piece."
          } }],
        ['Bd3', "White offers to exchange the bishops."],
        ['Bxd3', "Fine: White's most dangerous attacking piece leaves the board."],
        ['Qxd3', "The queen takes back."],
        ['Nf6', "The knight develops, and you are ready to castle.",
          { alt: { 'Bxg5': "After 9.Bxg5 White's bishop attacks your queen and develops at the same time." } }],
        ['O-O', "White castles."],
        ['O-O', "Your king is safe, and f7 has a second defender."],
        ['Ne4', "The knight goes back to the centre: the attack is over."],
        ['Nbd7', "The last knight comes out and prepares ...c5. The position is equal, and you have no weaknesses."]
      ])
    },
    {
      id: 'club-ck-nf3-d4',
      name: '2.Nf3 Exchange: 4.d4',
      key: '2.Nf3 d5 3.exd5 cxd5 4.d4 Nc6',
      eco: 'B10, B13',
      summary: "The most common way for club players to meet the Caro-Kann. It is a harmless version of the Exchange Variation, because the knight on f3 allows an immediate pin. Develop your pieces to natural squares and you are equal without effort.",
      plans: [
        "Black: ...Nc6, ...Nf6, ...Bg4 and only then ...e6. The bishop must get out first.",
        "Later: ...Rc8 and the minority attack with ...b5-b4.",
        "If White gives up the bishop with Bxc6, recapture with the b-pawn: your centre gets stronger."
      ],
      moves: nf3Exchange.concat([
        ['d4', "White takes the centre."],
        ['Nc6', "Development with pressure on d4.",
          { alt: { 'f6': "This weakens your king and takes the best square from the knight. Simply develop: 4...Nc6." } }],
        ['Bb5', "Pinning the knight."],
        ['Nf6', "No panic - simply develop."],
        ['O-O', "White castles."],
        ['Bg4', "The bishop gets out before ...e6. Now d4 is under pressure because its defender is pinned."],
        ['c3', "White supports d4."],
        ['e6', "The pawn chain is complete, with the bishop outside it."],
        ['Bg5', "White pins a knight as well."],
        ['Be7', "Breaking the pin and preparing to castle. Comfortable equality for Black."]
      ])
    },
    {
      id: 'club-ck-nf3-nc3',
      name: '2.Nf3 Exchange: 4.Nc3',
      key: '2.Nf3 d5 3.exd5 cxd5 4.Nc3 Nc6',
      eco: 'B10',
      summary: "White puts the knight in front of the c-pawn, which makes it harder to support the centre with c3. Black develops exactly as against 4.d4: knights, bishop to g4, then ...e6.",
      plans: [
        "Black: the same scheme every time - ...Nc6, ...Nf6, ...Bg4, ...e6, ...Be7 and castle.",
        "With the knight on c3 White cannot protect d4 with a pawn, so ...Bg4 is even more annoying.",
        "Don't push ...d4 early: the pawn becomes weak and your development suffers."
      ],
      moves: nf3Exchange.concat([
        ['Nc3', "Development with an attack on d5."],
        ['Nc6', "Black develops. The d5-pawn is protected by the queen.",
          { alt: { 'd4': "This gives White the initiative: 5.Bb5+! comes with check before Black has developed anything. Develop first with 4...Nc6 or 4...Nf6." } }],
        ['d4', "White stops ...d4."],
        ['Nf6', "The second knight protects d5."],
        ['Bf4', "The bishop takes an active diagonal."],
        ['Bg4', "Before ...e6, as always."],
        ['Be2', "Breaking the pin."],
        ['e6', "Solid."],
        ['O-O', "White castles."],
        ['Be7', "Black castles next. An easy, equal position."]
      ])
    },
    {
      id: 'club-ck-nf3-bb5',
      name: '2.Nf3 Exchange: 4.Bb5+',
      key: '2.Nf3 d5 3.exd5 cxd5 4.Bb5+ Bd7',
      eco: 'B10',
      summary: "An early check that looks active but only helps Black. Block with the bishop: the trade on d7 develops your knight and gets rid of the one piece that is often a problem in this structure.",
      plans: [
        "Black: ...Bd7, ...Nxd7, ...Ngf6, ...e6, ...Be7 and castle - no problems at all.",
        "With the light-squared bishops gone, ...e6 has no drawback any more.",
        "Your long-term plan is on the queenside: ...Rc8 and ...b5."
      ],
      moves: nf3Exchange.concat([
        ['Bb5+', "A popular check, but it does not achieve much."],
        ['Bd7', "The best block: Black is happy to trade this bishop. (4...Nc6 is playable as well.)"],
        ['Bxd7+', "White exchanges."],
        ['Nxd7', "Recapture with development. The other knight still gets f6."],
        ['O-O', "White castles."],
        ['Ngf6', "Natural development."],
        ['d4', "White takes space."],
        ['e6', "Without the light-squared bishops this move costs nothing."],
        ['Bf4', "White develops."],
        ['Be7', "Preparing to castle."],
        ['Nbd2', "White completes development."],
        ['O-O', "Full equality, and the easier position to play."]
      ])
    },
    {
      id: 'club-ck-nf3-e5',
      name: '2.Nf3 with 3.e5',
      key: '2.Nf3 d5 3.e5 Bf5 4.d4 e6',
      eco: 'B10, B12',
      summary: "White pushes past, and after 4.d4 you are in the Advance Variation you already know from the main lines. The recipe does not change: bishop to f5, then ...e6, then ...c5.",
      plans: [
        "Black: the three-step plan ...Bf5, ...e6, ...c5 works against every version of the Advance.",
        "After the exchange on d4 put pressure on the d4-pawn with ...Nc6, ...Nge7 and ...Qb6.",
        "Don't play ...e6 before the bishop is out - that would be a French with a bad bishop."
      ],
      moves: nf3.concat([
        ['e5', "White gains space, as in the Advance Variation."],
        ['Bf5', "Bishop first! This is the whole idea of the Caro-Kann.",
          { alt: { 'd4': "Playable, but the pawn can become weak and the c8-bishop is still at home. Develop the bishop first: 3...Bf5, then ...e6 and ...c5.", 'Nd7': "The knight blocks the c8-bishop, and getting that bishop out is the whole point of the Caro-Kann. Play 3...Bf5 first." } }],
        ['d4', "Now it is exactly the Advance Variation."],
        ['e6', "The chain is complete, with the bishop outside."],
        ['Be2', "Quiet development."],
        ['c5', "The key break against the base of White's pawn chain."],
        ['O-O', "White castles."],
        ['Nc6', "More pressure on d4."],
        ['c3', "White supports d4."],
        ['cxd4', "Opening the c-file."],
        ['cxd4', "White recaptures."],
        ['Nge7', "The last knight comes out, ready for c8-b6 or g6. ...Qb6 and ...Rc8 come next. Black is fine."]
      ])
    },
    {
      id: 'club-ck-bc4',
      name: '2.Bc4 (Italian habits)',
      key: '2.Bc4 d5 3.exd5 cxd5 4.Bb3',
      eco: 'B10',
      summary: "Many club players put the bishop on c4 against everything. Against the Caro-Kann it is a gift: ...d5 attacks the bishop and the pawn at the same time, so Black gets a full share of the centre with gain of time.",
      plans: [
        "Black: ...d5, recapture with the c-pawn and develop: ...Nc6, ...Nf6, ...Bg4, ...e6, ...Bd6.",
        "The bishop on b3 bites on granite: the d5-pawn is protected as often as needed.",
        "You are already slightly better - there is no need to hurry."
      ],
      moves: plain('e4 c6').concat([
        ['Bc4', "The Italian bishop - but here it runs straight into ...d5."],
        ['d5', "Attacks the bishop and e4 with one move."],
        ['exd5', "White has to exchange."],
        ['cxd5', "The bishop is attacked again."],
        ['Bb3', "The bishop retreats. Black has won time and the centre."],
        ['Nc6', "Development, and ...d4 or ...Na5 become possible.",
          { alt: { 'e5': "A little hasty: White hits back with 5.d4 before your pieces are ready to support the centre. Develop first." } }],
        ['d4', "White stops the d-pawn."],
        ['Nf6', "Natural development."],
        ['Nf3', "White develops."],
        ['Bg4', "Pinning the knight before ...e6."],
        ['c3', "White supports d4."],
        ['e6', "A perfect Caro-Kann structure."],
        ['O-O', "White castles."],
        ['Bd6', "The bishop looks at h2. Black castles next and is a little better already."]
      ])
    },
    {
      id: 'club-ck-bc4-bb3',
      name: '2.Bc4 with 3.Bb3',
      key: '2.Bc4 d5 3.Bb3 dxe4',
      eco: 'B10',
      summary: "Instead of exchanging on d5, White takes the bishop back and leaves e4 without protection. Take the pawn, develop with gain of time and keep it: Black is a healthy pawn ahead after a few moves.",
      plans: [
        "Black: 3...dxe4 first, then ...Nf6 and ...Bf5 to protect the pawn on e4.",
        "If White plays 4.Qh5, the queen and the bishop both aim at f7. Answer 4...g6 and ...Nf6 next, never 4...Nf6 at once: 5.Qxf7+.",
        "A pawn ahead you need nothing special: ...e6, ...Nbd7, ...Be7 and castle."
      ],
      moves: plain('e4 c6 Bc4 d5').concat([
        ['Bb3', "The bishop goes back before anything is exchanged. Now nothing protects the pawn on e4."],
        ['dxe4', "Take it! The pawn is free, and White has no quick way to win it back.",
          { alt: {
            'Nf6': "It develops, but White answers 4.e5: the knight is attacked and the free pawn is gone. Take on e4 first.",
            'e6': "Solid, but it shuts in your bishop, and the pawn on e4 was free.",
            'd4': "This closes the centre and lets White keep the pawn on e4. Take it instead."
          } }],
        ['Nc3', "White develops and attacks the pawn on e4."],
        ['Nf6', "The knight protects e4 and develops at the same time."],
        ['Qe2', "White attacks the pawn a second time."],
        ['Bf5', "The bishop protects e4 again. Two attackers, two defenders: the pawn stays yours.",
          { alt: {
            'Bg4': "It attacks the queen, but the pawn on e4 needs help: after 6.Qc4 the queen looks at f7, and White wins the pawn back.",
            'e5': "The pawn on e4 falls: 6.Nxe4. Protect it with the bishop instead."
          } }],
        ['f3', "White offers to exchange the pawn to open lines for the pieces."],
        ['exf3', "Exchange it. You stay a pawn ahead."],
        ['Nxf3', "White has some development for the pawn, but no real threats."],
        ['e6', "The bishop on f5 is already outside, so this move shuts in nothing. It also closes the diagonal from b3 to f7."],
        ['d4', "White takes the centre."],
        ['Nbd7', "The last knight comes out. ...Be7 and castling come next, and Black is simply a pawn ahead."]
      ])
    },
    {
      id: 'club-ck-e5',
      name: '2.e5 (early push)',
      key: '2.e5 d5 3.exd6 exd6',
      eco: 'B10',
      summary: "White pushes the pawn on move two. Answer in the centre as usual. If White takes en passant, you get free development for both bishops; if White plays 3.d4 instead, you are in the normal Advance Variation and continue with 3...Bf5.",
      plans: [
        "Black: 2...d5, and after 3.d4 play 3...Bf5 as in the Advance Variation.",
        "After the en passant capture recapture with the e-pawn: both bishops are free.",
        "Watch f7: when White has a queen on f3 and a knight on e5, play ...Nf6 before anything else."
      ],
      moves: plain('e4 c6').concat([
        ['e5', "White grabs space at once."],
        ['d5', "The standard reply. (2...d6 is also good.)"],
        ['exd6', "Taking en passant. (3.d4 Bf5 is the Advance Variation.)"],
        ['exd6', "Open lines for the bishop and the queen."],
        ['d4', "White takes the centre."],
        ['Nf6', "Development, and it blocks the way to f7."],
        ['Nf3', "White develops."],
        ['Be7', "Preparing to castle."],
        ['Bd3', "The bishop looks at h7."],
        ['O-O', "King to safety."],
        ['O-O', "White castles."],
        ['Bg4', "An active pin. The position is completely level."]
      ])
    },
    {
      id: 'club-ck-qf3',
      name: '2.Qf3 (going for f7)',
      key: '2.Qf3 d5 3.exd5 cxd5 4.c4 d4!',
      eco: 'B10',
      summary: "White wants a quick mate on f7. Don't be afraid: play ...d5, develop with gain of time and the white queen becomes a target. After 4.c4 the push 4...d4 is strongest - it takes the c3 square away and leaves White without a good plan.",
      plans: [
        "Black: ...d5, ...Nc6, ...e5, ...Nf6 and ...Bg4 - every move gains time or space.",
        "A knight on f6 stops all mates on f7. Remember that whenever a queen appears on f3 or h5.",
        "After ...d4 White's pieces have no good squares. Build up calmly."
      ],
      moves: plain('e4 c6').concat([
        ['Qf3', "The queen comes out early and looks at f7."],
        ['d5', "The usual answer works here too."],
        ['exd5', "White exchanges."],
        ['cxd5', "Black has the centre."],
        ['c4', "White attacks d5 again."],
        ['d4', "The best move: the pawn gains space and takes c3 away from the knight.",
          { alt: { 'Nf6': "A healthy developing move, but 4...d4! is much stronger: it gains space and leaves White's pieces without good squares." } }],
        ['d3', "White blocks the pawn."],
        ['Nc6', "Development and protection for d4."],
        ['a3', "White prevents ...Nb4."],
        ['e5', "Black owns the centre."],
        ['Nd2', "White tries to develop around the pawn."],
        ['Nf6', "The knight develops and covers f7 from the queen."],
        ['Ne2', "White develops."],
        ['Bg4', "Hitting the queen, which has to move yet again. Black is clearly better."]
      ])
    },
    {
      id: 'club-ck-d3',
      name: "2.d3 (King's Indian Attack)",
      key: '2.d3 d5 3.Nd2 e5',
      eco: 'B10',
      summary: "White avoids all theory and sets up slowly behind the pawns. That gives Black a free hand: take the whole centre with ...d5 and ...e5 and develop your pieces to their best squares.",
      plans: [
        "Black: pawns on d5 and e5, ...Bd6, ...Nf6, castle and ...Re8.",
        "Keep the centre protected - don't rush to exchange on e4 or push the pawns.",
        "White's break is c3 and d4. With ...Re8 and ...Nbd7 you are ready for it."
      ],
      moves: plain('e4 c6').concat([
        ['d3', "A slow set-up, protecting e4."],
        ['d5', "Take the space that White gives you."],
        ['Nd2', "Avoiding the queen trade after ...dxe4 dxe4."],
        ['e5', "When White plays quietly, take the full centre."],
        ['Ngf3', "White attacks e5."],
        ['Bd6', "Protecting e5 with development."],
        ['g3', "White prepares to fianchetto."],
        ['Nf6', "Natural development."],
        ['Bg2', "The bishop looks at the centre from a distance."],
        ['O-O', "King to safety."],
        ['O-O', "White castles."],
        ['Re8', "Supporting e5. Black has an ideal centre and an easy game."]
      ])
    }
  ]);

  /* ================= King's Indian (Black) ================= */

  add('kings-indian', [
    {
      id: 'club-kid-modern',
      name: '1...g6 with 2.e4',
      key: '1.d4 g6 2.e4 Bg7 3.Nc3 d6 4.Nf3 Nf6',
      eco: 'B06-B08',
      summary: "If you start with 1...g6, White can play 2.e4 before your knight controls that square. Then the move order matters: bishop to g7 and pawn to d6 first, knight to f6 last. If the knight goes out too early, e4-e5 chases it away.",
      plans: [
        "Black: ...Bg7, ...d6 and only then ...Nf6. The pawn on d6 stops e4-e5.",
        "After castling put pressure on d4 with ...Bg4 and ...Nc6.",
        "Easier still: start with 1...Nf6, which stops 2.e4 altogether, and play ...g6 on the next move."
      ],
      moves: [
        ['d4'],
        ['g6', "The Modern move order. Playable, but it allows White to take the whole centre."],
        ['e4', "White takes the chance."],
        ['Bg7', "Bishop first. The knight has to wait.",
          { alt: { 'Nf6': "Too early: 3.e5! chases the knight at once - on h5 it stands badly, and on d5 it is kicked again by c4. First ...Bg7 and ...d6, then ...Nf6." } }],
        ['Nc3', "White supports the centre."],
        ['d6', "The important move: now e4-e5 can be answered by ...dxe5."],
        ['Nf3', "Natural development."],
        ['Nf6', "Now the knight is safe here. You have reached the Pirc Defence, a close relative of the King's Indian."],
        ['Be2', "White prepares to castle."],
        ['O-O', "King to safety."],
        ['O-O', "White castles."],
        ['Bg4', "Pinning a defender of d4."],
        ['Be3', "White protects d4 once more."],
        ['Nc6', "More pressure on d4. If White pushes d5, exchange on f3 and jump to e5 with the knight."]
      ]
    },
    {
      id: 'club-kid-london',
      name: 'Against the London System',
      key: '1.d4 Nf6 2.Bf4 g6 3.e3 Bg7',
      eco: 'A45-A48',
      summary: "Most club players answer with a quick Bf4 instead of c4. Your set-up stays the same: fianchetto, castle, ...d6 and ...Nbd7. The break ...e5 is even better than usual because it gains time against the bishop on f4.",
      plans: [
        "Black: castle first, then prepare ...e5 with ...d6, ...Nbd7 and ...Qe8.",
        "When ...e5 comes with an attack on the bishop, you have solved all opening problems.",
        "If White forgets h3, ...Nh5 wins the bishop pair."
      ],
      moves: plain('d4 Nf6').concat([
        ['Bf4', "The London System: the bishop comes out at once."],
        ['g6', "Your usual set-up works here too."],
        ['e3', "White builds a solid pawn chain."],
        ['Bg7', "The King's Indian bishop."],
        ['Nf3', "White develops."],
        ['O-O', "Castle first."],
        ['Be2', "White prepares to castle."],
        ['d6', "Covering e5 and preparing ...e5."],
        ['h3', "Making a retreat square on h2 for the bishop."],
        ['Nbd7', "Supporting ...e5."],
        ['O-O', "White castles."],
        ['Qe8', "The last preparation: now ...e5 cannot be answered by a queen trade on d8."],
        ['c4', "White gains space."],
        ['e5', "The break comes with gain of time. Black has a good game."]
      ])
    },
    {
      id: 'club-kid-nf3-e3',
      name: 'Against 2.Nf3 and 3.e3',
      key: '1.d4 Nf6 2.Nf3 g6 3.e3 Bg7 4.Bd3',
      eco: 'A48-A49',
      summary: "White develops modestly and blocks in the c1-bishop. There is nothing to fear: complete your King's Indian set-up and take your share of the centre with ...e5.",
      plans: [
        "Black: ...O-O, ...d6, ...Nbd7 and ...e5 - in that order.",
        "After e4 and ...e5 the position is balanced. Good squares for your pieces are b7, c5 and h5.",
        "White's plan is e3-e4. Be ready to answer it with ...e5."
      ],
      moves: plain('d4 Nf6').concat([
        ['Nf3', "A quiet developing move. White has not decided on c4 yet."],
        ['g6', "The usual set-up."],
        ['e3', "Solid but slow."],
        ['Bg7', "The bishop takes the long diagonal.",
          { alt: { 'Ne4': "Moving the same piece twice: White chases the knight with Bd3 or Nbd2. Carry on with your set-up: 3...Bg7." } }],
        ['Bd3', "The bishop looks at h7, but g6 is a solid wall."],
        ['O-O', "King to safety."],
        ['O-O', "White castles."],
        ['d6', "Preparing ...e5."],
        ['Nbd2', "White prepares e3-e4."],
        ['Nbd7', "Supporting ...e5."],
        ['e4', "White takes the centre after all, one move late."],
        ['e5', "Your fair share of the centre. Black is absolutely fine."]
      ])
    }
  ]);
})();
