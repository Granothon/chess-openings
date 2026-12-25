/* King's Indian Defence - repertoire for Black. Each move is [SAN, explanation, optional extras]. */
(function () {
  'use strict';
  window.OPENINGS = window.OPENINGS || [];

  var start = [
    ['d4', "White takes the centre with the queen's pawn."],
    ['Nf6', "Black stops e2-e4 for the moment with a piece rather than a pawn, keeping the pawn structure flexible."],
    ['c4', "White grabs more space; the knight will go to c3 behind the pawn."],
    ['g6', "The King's Indian set-up begins: the bishop will be fianchettoed on g7."]
  ];

  var main = start.concat([
    ['Nc3', "Preparing e2-e4."],
    ['Bg7', "Black lets White build a huge centre on purpose - and plans to attack it later. (3...d5 would be the Grünfeld Defence.)"],
    ['e4', "The full pawn centre: c4, d4 and e4."],
    ['d6', "Essential: it stops e4-e5 and prepares Black's own central break, ...e5 or ...c5."]
  ]);

  var classical = main.concat([
    ['Nf3', "The Classical System: simple, healthy development."],
    ['O-O', "Black castles before doing anything else - the king is safe and all options stay open."],
    ['Be2', "A modest square, but the bishop is well placed for whatever comes."],
    ['e5', "The King's Indian strike! It looks as if it loses a pawn, but 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nxe5? Nxe4! wins it back."]
  ]);

  window.OPENINGS.push({
    id: 'kings-indian',
    name: "King's Indian Defence",
    side: 'b',
    eco: 'E60-E99',
    moves: '1.d4 Nf6 2.c4 g6',
    tagline: "A complete, fighting answer to 1.d4 - the same set-up every game.",
    about: "The King's Indian is the classic counter-attacking defence to 1.d4, a lifelong weapon of Fischer and Kasparov. Black lets White build a big pawn centre, develops with ...Nf6, ...g6, ...Bg7, ...d6 and ...O-O, and then strikes back with ...e5 or ...c5. The great practical advantage for a learner: the first five moves are the same against almost everything - 1.d4, 1.c4, 1.Nf3 and the London System included - so one set-up covers every queen's-pawn opening.",
    ideas: [
      "The set-up is always the same: ...Nf6, ...g6, ...Bg7, ...d6, ...O-O. Castle first, fight later.",
      "The central break is ...e5 (or ...c5 against the Four Pawns and the Averbakh).",
      "When White closes the centre with d5, the plans are fixed: Black attacks on the kingside with ...f5-f4 and ...g5, White on the queenside with c5.",
      "Pawn chains point to where you should attack: yours (d6-e5-f4) points at White's king.",
      "The g7-bishop looks blocked behind the e5-pawn, but it comes alive whenever the centre opens.",
      "Why not the Queen's Indian? It only works when White plays 3.Nf3; against 3.Nc3 you would need a second opening (the Nimzo-Indian). The King's Indian needs no partner."
    ],
    lines: [
      {
        id: 'kid-mar-del-plata',
        name: 'Classical: Mar del Plata',
        key: '5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7',
        eco: 'E97-E99',
        summary: "The absolute main line and one of the most famous positions in chess. The centre is locked and the two sides attack on opposite wings as fast as they can: White on the queenside, Black straight at the king. This is the line that made the King's Indian famous.",
        plans: [
          "Black: ...g5, ...Ng6, ...Rf7, ...Bf8, ...h5 and ...g4 - a pawn storm against White's king. Never trade your light-squared bishop: it is needed for sacrifices on h3.",
          "White: c4-c5, cxd6, Rc1 and Nb5-c7 - break through on the c-file before you get mated.",
          "It is a race. Every tempo counts, so don't waste moves on defence unless you must."
        ],
        moves: classical.concat([
          ['O-O', "White keeps the tension and castles."],
          ['Nc6', "Maximum pressure on d4, practically forcing White to close the centre."],
          ['d5', "Gaining space with tempo. The centre is now locked, and the game becomes a race on opposite wings."],
          ['Ne7', "The knight heads for the kingside, where Black is going to attack."],
          ['Ne1', "The knight reroutes to d3 to support the c4-c5 break, and unblocks the f-pawn."],
          ['Nd7', "Clearing the way for the f-pawn and keeping an eye on c5."],
          ['Nd3', "From d3 the knight supports both c5 and f4."],
          ['f5', "Black's standard pawn storm begins. Pawn chains point to where you should attack: Black's points at the kingside."],
          ['Bd2', "Developing and connecting the rooks; Rc1 and c5 come next."],
          ['Nf6', "Back again now that ...f5 is in, adding pressure on e4."],
          ['f3', "Reinforcing e4."],
          ['f4', "The pawn chain is complete. Black will play ...g5, ...Ng6, ...h5 and ...g4 against the king; White must break through on the queenside with c5. One of the sharpest positions in all of chess."]
        ])
      },
      {
        id: 'kid-exchange',
        name: 'Classical: Exchange Variation',
        key: '5.Nf3 O-O 6.Be2 e5 7.dxe5',
        eco: 'E92',
        summary: "White trades queens on move eight, hoping for a small, risk-free endgame edge - a common choice from players who fear the King's Indian attack. Black has nothing to worry about, provided you know the precise sequence ...Re8 and ...c6.",
        plans: [
          "Black: neutralise the d5-bishop with ...Nb6 or ...Nf6, then use the c-file. The endgame is equal and often slightly more pleasant for Black thanks to the d4 square.",
          "White: try to use the d-file and the bishop pair before Black is fully developed.",
          "Remember the tactic 9.Nxe5? Nxe4! - it is the reason 6...e5 works at all."
        ],
        moves: classical.concat([
          ['dxe5', "The Exchange Variation: White heads for an early queen trade."],
          ['dxe5', "Black recaptures; the e5-pawn looks loose, but it is indirectly defended."],
          ['Qxd8', "The queens come off."],
          ['Rxd8', "Black's rook lands on the open file."],
          ['Bg5', "The only try for an advantage: pinning the knight and threatening Nd5.",
            { alt: { 'Nxe5': "This pawn grab doesn't work: 9...Nxe4! 10.Nxe4 Bxe5 and Black has regained the pawn with a fine position." } }],
          ['Re8', "Stepping out of the pin and protecting e5."],
          ['Nd5', "Hitting f6 and c7."],
          ['Nxd5', "Black removes the intruder."],
          ['cxd5', "White gets a pawn on d5 and a half-open c-file against c7."],
          ['c6', "Challenging the d5-pawn and solving the problem of the c7-pawn in one move."],
          ['Bc4', "Supporting d5."],
          ['cxd5', "Black trades off White's advanced pawn."],
          ['Bxd5', "The bishop is active here, but it can be challenged."],
          ['Nd7', "The knight heads for b6 or f6 to challenge the d5-bishop. The endgame is equal - nothing to fear."]
        ])
      },
      {
        id: 'kid-petrosian',
        name: 'Classical: Petrosian System',
        key: '5.Nf3 O-O 6.Be2 e5 7.d5',
        eco: 'E92-E93',
        summary: "White closes the centre a move early, before Black can play ...Nc6, and follows up with Bg5 to make ...f5 difficult. Black answers with a queenside clamp (...a5, ...Na6-c5) and a small manoeuvre to unpin: ...Qe8 and ...Nh7.",
        plans: [
          "Black: ...Qe8, ...Nh7 and ...f5 on the kingside; the knight on a6 goes to c5 and ...Bd7 connects everything.",
          "White: prepare b4 with a3 and Rb1 to chase the c5-knight and open the queenside.",
          "...a5 is the key move - without it White's queenside play is much faster than yours."
        ],
        moves: classical.concat([
          ['d5', "The Petrosian System. White closes the centre before Black can play ...Nc6."],
          ['a5', "A key move: it secures the c5 square for a knight and slows down White's b2-b4 expansion."],
          ['Bg5', "The idea of the system - the pin makes it hard for Black to play ...f5."],
          ['h6', "Asking the bishop where it is going."],
          ['Bh4', "Keeping the pin."],
          ['Na6', "The knight is heading for c5."],
          ['Nd2', "Covering e4 and c4 and freeing the f-pawn."],
          ['Qe8', "A typical unpinning move. Now the f6-knight is free to move and ...f5 is back on the agenda."],
          ['O-O', "White castles."],
          ['Nh7', "Clearing the way for ...f5, and ...h5 to harass the h4-bishop. Black has the usual kingside play."]
        ])
      },
      {
        id: 'kid-gligoric',
        name: 'Classical: Gligoric System',
        key: '5.Nf3 O-O 6.Be2 e5 7.Be3',
        eco: 'E92',
        summary: "A flexible waiting move: White develops the bishop and keeps the central tension, delaying castling. Black's principled answer is to hit the bishop at once with ...Ng4, leading to a typical closed King's Indian with the knight rerouting via h6 and f7.",
        plans: [
          "Black: ...f5 next, with the knight coming back from h6 to f7 where it guards d6 and supports ...g5.",
          "White: queenside expansion with b4 and c5 as usual; the bishop on h4 can drop back to f2.",
          "The sequence ...Ng4, ...f6, ...Nc6 and ...Nh6 is worth learning by heart."
        ],
        moves: classical.concat([
          ['Be3', "The Gligoric System: White keeps the central tension and waits to see Black's plan."],
          ['Ng4', "The principled answer - hit the bishop."],
          ['Bg5', "The bishop steps away with tempo on the queen."],
          ['f6', "Blocking the attack and gaining time on the bishop."],
          ['Bh4', "Staying on the h4-d8 diagonal."],
          ['Nc6', "Back to pressuring d4."],
          ['d5', "White closes the centre."],
          ['Ne7', "As in the main line, the knight goes to the kingside."],
          ['Nd2', "Attacking the g4-knight and preparing f3."],
          ['Nh6', "The knight will re-enter the game via f7. Black is ready for ...f5 with a normal King's Indian game."]
        ])
      },
      {
        id: 'kid-saemisch',
        name: 'Sämisch Variation',
        key: '5.f3',
        eco: 'E80-E89',
        summary: "White cements the e4-pawn with f3 and plans Be3, Qd2 and queenside castling, followed by a pawn storm with g4 and h4. A dangerous attacking system. Black's classical reply is ...e5 and ...Nh5 with ...f5; kings end up on opposite sides and both players attack.",
        plans: [
          "Black: open lines on the queenside against the white king with ...a6 and ...b5; on the kingside ...f5 and ...Nf4 keep White busy.",
          "White: Bh6 to trade your g7-bishop, then h4-h5 to open the h-file.",
          "Speed matters more than material here - pawn sacrifices to open files are normal."
        ],
        moves: main.concat([
          ['f3', "The Sämisch Variation. A rock-solid centre, with the idea of Be3, Qd2, O-O-O and a pawn storm with g4 and h4."],
          ['O-O', "As always, Black castles first."],
          ['Be3', "Supporting d4 and preparing Qd2."],
          ['e5', "The classical reply. (The pawn sacrifice 6...c5 is the popular modern alternative.)"],
          ['d5', "White closes the centre."],
          ['Nh5', "Clearing the f-pawn's path and eyeing the f4 square."],
          ['Qd2', "Connecting queen and bishop; Bh6 is a possibility later."],
          ['f5', "The standard break."],
          ['O-O-O', "Kings on opposite sides - expect fireworks."],
          ['Nd7', "Developing, and heading for c5."],
          ['Bd3', "Supporting e4."],
          ['Nc5', "An active square with tempo on the bishop."],
          ['Bc2', "Keeping the useful bishop."],
          ['a6', "Preparing ...b5 to open lines against the white king. Both sides attack: a typical sharp Sämisch battle."]
        ])
      },
      {
        id: 'kid-four-pawns',
        name: 'Four Pawns Attack',
        key: '5.f4',
        eco: 'E76-E79',
        summary: "The most ambitious system: four white pawns abreast in the centre. It looks terrifying, but a big centre is also a big target. Black hits it with ...c5 and ...e6, and the game turns into a Benoni structure where Black's pieces are very active.",
        plans: [
          "Black: control e5, pressure e4 down the e-file, and advance the queenside majority with ...a6, ...b5 and ...c4.",
          "White: the central majority - prepare e4-e5 to break through.",
          "Against the Four Pawns play ...c5, not ...e5."
        ],
        moves: main.concat([
          ['f4', "The Four Pawns Attack - the most ambitious try. White builds the biggest centre possible."],
          ['O-O', "Black calmly castles. The centre will be attacked in a moment."],
          ['Nf3', "Development."],
          ['c5', "Against the Four Pawns, ...c5 is the right break. A big centre is also a big target."],
          ['d5', "White gains space."],
          ['e6', "Chipping away at the pawn chain to open the e-file."],
          ['Be2', "Preparing to castle."],
          ['exd5', "Opening the e-file."],
          ['cxd5', "The game has turned into a Benoni structure: White has a central majority, Black a queenside majority and the open e-file."],
          ['Bg4', "Trading this bishop for the knight weakens White's control of e5."],
          ['O-O', "White castles."],
          ['Nbd7', "Controlling e5 - if White ever pushes e4-e5, Black wants to be ready."],
          ['h3', "Asking the bishop the question."],
          ['Bxf3', "As planned: the defender of e5 disappears."],
          ['Bxf3', "White has the bishop pair, but Black's knights have good squares."],
          ['Re8', "Black controls e5, presses on e4 and will play ...a6, ...b5 and ...c4 on the queenside. Dynamic equality."]
        ])
      },
      {
        id: 'kid-averbakh',
        name: 'Averbakh Variation',
        key: '5.Be2 O-O 6.Bg5',
        eco: 'E73-E75',
        summary: "A subtle system: Be2 and Bg5 are aimed specifically against Black's ...e5 break, which now loses material. Black simply switches to the other break, ...c5, and gets a comfortable Benoni-type game.",
        plans: [
          "Black: ...Re8, ...Bg4 and ...Nbd7 complete development; the g7-bishop has a wonderful open diagonal.",
          "White: a small space advantage; the plan is slow kingside expansion with h3 and g4 or doubling on the e-file.",
          "The trap: 6...e5? 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nd5! wins material."
        ],
        moves: main.concat([
          ['Be2', "A flexible move order, keeping the f-pawn and the g1-knight uncommitted."],
          ['O-O', "Black castles."],
          ['Bg5', "The Averbakh Variation. The bishop makes Black's usual ...e5 break impossible."],
          ['c5', "The correct break. The usual 6...e5? loses material here.",
            { alt: { 'e5': "Here this loses material: 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Nd5! and the pinned f6-knight cannot be saved. Against the Averbakh, play ...c5." } }],
          ['d5', "White gains space."],
          ['e6', "Challenging the centre, Benoni style."],
          ['Qd2', "Supporting the g5-bishop."],
          ['exd5', "Opening the e-file."],
          ['exd5', "White keeps a symmetrical structure and a space advantage."],
          ['Re8', "The rook takes the open file."],
          ['Nf3', "White develops the last minor piece."],
          ['Bg4', "Developing actively; the bishop can be traded for the f3-knight."],
          ['O-O', "White castles."],
          ['Nbd7', "Black is fully developed and the g7-bishop has a great diagonal. Comfortable equality."]
        ])
      },
      {
        id: 'kid-fianchetto',
        name: 'Fianchetto Variation',
        key: '3.Nf3 Bg7 4.g3',
        eco: 'E62-E69',
        summary: "White copies Black's bishop. The fianchetto makes White's king very safe, so the usual kingside pawn storm doesn't work - instead Black opens the centre with ...exd4 and plays actively with the pieces against the e4-pawn.",
        plans: [
          "Black: ...Re8, ...Nc5 and ...a5 pressure e4; ...c6 and ...Qb6 or ...a4 are typical follow-ups, and ...Ng4-e5 is a useful manoeuvre.",
          "White: more space and pressure against the backward d6-pawn (Bf4, Qd2, Rad1).",
          "Against the fianchetto, open the centre with ...exd4 rather than closing it."
        ],
        moves: start.concat([
          ['Nf3', "A flexible move, keeping the e-pawn at home for now."],
          ['Bg7', "The King's Indian bishop."],
          ['g3', "The Fianchetto Variation. White copies Black's bishop - a solid system that takes the sting out of a kingside attack."],
          ['O-O', "Black castles."],
          ['Bg2', "The bishop takes the long diagonal."],
          ['d6', "The usual set-up."],
          ['O-O', "White castles too."],
          ['Nbd7', "The classical set-up: prepare ...e5."],
          ['Nc3', "Development, supporting e4."],
          ['e5', "The central break."],
          ['e4', "White builds the full centre."],
          ['exd4', "Against the fianchetto Black opens the centre instead of closing it - there is no kingside pawn storm here."],
          ['Nxd4', "The knight recaptures."],
          ['Re8', "Pressure on e4 along the half-open file."],
          ['h3', "Covering g4, so that Be3 can be played without being hit by ...Ng4."],
          ['Nc5', "A great square for the knight, attacking e4."],
          ['Re1', "Protecting e4."],
          ['a5', "Securing the c5-knight against b2-b4. Black has active pieces and pressure on e4; White has more space. Balanced."]
        ])
      }
    ]
  });
})();
