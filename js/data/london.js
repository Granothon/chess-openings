/* London System - repertoire for White. Each move is [SAN, explanation, optional extras]. */
(function () {
  'use strict';
  window.OPENINGS = window.OPENINGS || [];

  var d4 = [
    ['d4', "Take the centre with the queen's pawn - it is protected by the queen from the very first move."]
  ];

  var vsD5 = d4.concat([
    ['d5', "The classical reply: Black takes an equal share of the centre and stops e2-e4."],
    ['Bf4', "The London bishop. It comes out before e3 shuts it in, and takes aim at c7 and the e5 square.",
      { alt: {
        'f4': "This leaves a permanent hole on e4 and shuts in your own bishop on c1. Develop with 2.Bf4 or attack the centre with 2.c4." } }]
  ]);

  var mainSetup = vsD5.concat([
    ['Nf6', "Natural development. The knight controls e4 and prepares to castle."],
    ['e3', "A rock-solid pawn chain. The f1-bishop is open and d4 is firmly supported."]
  ]);

  var c5Setup = mainSetup.concat([
    ['c5', "The most active plan: Black challenges d4 and opens a path for the queen to b6."],
    ['c3', "Completing the London triangle c3-d4-e3. If Black takes on d4, White recaptures with the e-pawn."],
    ['Nc6', "More pressure on d4."],
    ['Nd2', "The knight develops where it supports a later e3-e4 and covers the c4 and b3 squares."]
  ]);

  var vsNf6 = d4.concat([
    ['Nf6', "A flexible reply that keeps Black's options open: a King's Indian, a Queen's Indian or a later ...d5."],
    ['Bf4', "The London works against everything - that is its charm. Same bishop, same square."]
  ]);

  window.OPENINGS.push({
    id: 'london',
    name: 'London System',
    side: 'w',
    eco: 'D02, A46-A48',
    moves: '1.d4 d5 2.Bf4',
    tagline: "One reliable set-up against almost anything Black plays.",
    about: "The London is a system rather than a sequence of forced moves: White plays d4, Bf4, e3, c3, Nf3, Nbd2 and Bd3 against nearly every defence. That makes it the most popular beginner-friendly way to open with the queen's pawn - there is little theory to memorise and the plans repeat from game to game. The lines below show how the set-up adapts to each of Black's main replies.",
    ideas: [
      "Get the bishop to f4 BEFORE playing e3, so it is not locked in behind the pawn chain.",
      "The pawn triangle c3-d4-e3 is very hard to break down and gives you a safe position every game.",
      "The e5 square is your outpost: Ne5 followed by f4 is the classic attacking set-up.",
      "Play h3 when Black can chase the bishop with ...Nh5 - it gives the bishop a home on h2.",
      "Watch out for ...Qb6 hitting b2: the standard answer is Qb3.",
      "If Black plays an early ...Bf5, switch plans: c4 and Qb3 attack the b7-pawn the bishop left behind."
    ],
    lines: [
      {
        id: 'london-main',
        name: 'Main Line: ...c5 and ...Bd6',
        key: '2...Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 e6',
        eco: 'D02',
        summary: "The most common position you will reach. Black develops classically with ...c5, ...Nc6, ...e6 and offers a bishop trade with ...Bd6. White calmly answers Bg3 and builds the dream set-up: Bd3, Ne5 and f4 with a ready-made kingside attack.",
        plans: [
          "White: castle, then Qf3-h3 or Rf3-h3 and attack h7. The knight on e5 is the heart of the position.",
          "Black: challenge the e5-knight (...Ne7-f5, ...Nd7), trade the d3-bishop with ...Ba6 if possible and play on the c-file.",
          "If Black takes on g3, recapture hxg3: the open h-file is a bonus, not a weakness."
        ],
        moves: c5Setup.concat([
          ['e6', "Solid: Black opens the f8-bishop and supports d5."],
          ['Ngf3', "The last minor piece joins. Now both knights are aiming at e5."],
          ['Bd6', "Black offers a bishop trade to neutralise White's best piece."],
          ['Bg3', "The standard reply: don't take, don't run away. If Black captures on g3, hxg3 opens the h-file for the rook."],
          ['O-O', "Black castles."],
          ['Bd3', "The bishop points at h7 - the basis of White's kingside play."],
          ['b6', "Preparing ...Bb7, or ...Ba6 to trade off the d3-bishop."],
          ['Ne5', "The London dream square. The knight is a monster here, supported by d4 and soon by f4."],
          ['Bb7', "Black completes development."],
          ['f4', "The Stonewall-style clamp. The e5-knight is cemented in place and White is ready for Qf3-h3 and a kingside attack."]
        ])
      },
      {
        id: 'london-qb6',
        name: 'The ...Qb6 Challenge',
        key: '2...Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 Qb6',
        eco: 'D02',
        summary: "The critical test of the London: with the bishop gone from c1, the b2-pawn has lost its defender and Black attacks it at once. White's standard answer is Qb3, meeting queen with queen. Knowing this line removes the one thing London players fear.",
        plans: [
          "White: break with b3 or e4 to open the position; Nh4 is a useful way to hunt the f5-bishop.",
          "Black: use the queenside space with ...b5-b4.",
          "If queens come off on b3, axb3 gives White an open a-file - nothing to be afraid of."
        ],
        moves: c5Setup.concat([
          ['Qb6', "The critical test: with the bishop gone from c1, b2 is unprotected."],
          ['Qb3', "The standard answer - meet queen with queen. White is happy to trade on b3, since axb3 opens the a-file."],
          ['c4', "Black gains space with tempo on the queen."],
          ['Qc2', "Stepping aside onto the b1-h7 diagonal; e3-e4 is now the plan."],
          ['Bf5', "A cheeky tempo move: the bishop offers itself to drag the queen away from b2."],
          ['Qc1', "The queen steps back and keeps b2 covered. Taking on f5 would allow ...Qxb2, when Black gets pawns and a dangerous initiative for the piece."],
          ['e6', "Black completes the pawn chain and opens the f8-bishop."],
          ['Ngf3', "Development continues. Nh4 is in the air, to trade off the active bishop."],
          ['Be7', "A calm developing move."],
          ['Be2', "White prepares to castle."],
          ['O-O', "Black's king is safe."],
          ['O-O', "A balanced middlegame: White will break with b3 or e4, Black has space on the queenside."]
        ])
      },
      {
        id: 'london-bf5',
        name: 'Against an early ...Bf5',
        key: '2...Nf6 3.e3 Bf5 4.c4',
        eco: 'D02',
        summary: "Black copies your set-up and develops the bishop outside the pawn chain. Logical - but the bishop has abandoned the b7-pawn. This is the one moment where a London player should change gear: c4 and Qb3 turn the game into a favourable Queen's Gambit.",
        plans: [
          "White: after the queen trade, push b4-b5 to pry open the queenside; the rook on a1 is already on an open file.",
          "Black: break with ...e5 in the centre before White's queenside play gets going.",
          "Rule of thumb: early ...Bf5 means c4 and Qb3."
        ],
        moves: mainSetup.concat([
          ['Bf5', "Black copies the London set-up. Logical - but the bishop has left b7 undefended."],
          ['c4', "The right reaction: when Black's bishop leaves the queenside, switch to Queen's Gambit mode and attack there."],
          ['c6', "Supporting d5."],
          ['Nc3', "More pressure on d5."],
          ['e6', "Black completes a solid pawn triangle."],
          ['Qb3', "The point: b7 is attacked, and the bishop that would defend it is far away on f5."],
          ['Qb6', "The most common defence, offering a queen trade."],
          ['c5', "Gaining space with tempo. White invites the trade on b3."],
          ['Qxb3', "Black trades; retreating would leave White with a big space advantage."],
          ['axb3', "Doubled pawns, but good ones: the a-file is open for the rook and b3-b4-b5 is a ready-made plan."],
          ['Nbd7', "Black develops and prepares ...e5."],
          ['b4', "White's queenside pawns roll forward, with b5 next. A pleasant, risk-free endgame advantage."]
        ])
      },
      {
        id: 'london-exchange',
        name: 'Exchange Line: ...cxd4',
        key: '2...c5 3.e3 cxd4 4.exd4',
        eco: 'D02',
        summary: "Black trades on d4 early. The resulting pawn structure is exactly the Exchange Caro-Kann (compare that opening in this trainer!), but in a good version for White: the London bishop is already developed outside the pawn chain.",
        plans: [
          "White: use the half-open e-file and the e5 outpost - Rfe1, Ne5, sometimes Re3-h3.",
          "Black: the minority attack - ...Rab8 and ...b5-b4 to create a weakness on c3.",
          "Keep your light-squared bishop: on d3 it is the best minor piece on the board."
        ],
        moves: vsD5.concat([
          ['c5', "An immediate challenge to d4."],
          ['e3', "Solid. White keeps the centre intact and is ready to recapture with the e-pawn."],
          ['cxd4', "Black releases the tension."],
          ['exd4', "The e-file opens for White's rook. This structure is known from the Exchange Caro-Kann - a comfortable version for White."],
          ['Nc6', "Attacking d4."],
          ['c3', "Supporting d4 for good."],
          ['Nf6', "Black develops."],
          ['Bd3', "The best square - it also takes f5 away from Black's bishop."],
          ['Bg4', "The bishop comes out before ...e6 locks it in."],
          ['Qb3', "Hitting b7 and d5 now that the bishop has left c8."],
          ['Qd7', "Covering b7 and keeping everything protected."],
          ['Nd2', "Developing without blocking the f-pawn or walking into the pin."],
          ['e6', "Black's structure is now complete."],
          ['Ngf3', "The knight comes out, heading for e5."],
          ['Bxf3', "Black gives up the bishop so that the knight never lands on e5 with tempo."],
          ['Nxf3', "White has the bishop pair."],
          ['Bd6', "Offering to trade White's best minor piece."],
          ['Bxd6', "White can't keep the bishop without losing time."],
          ['Qxd6', "The queen recaptures on a good square."],
          ['O-O', "White castles."],
          ['O-O', "Equal material and a clear plan for each side: White uses the e-file and e5, Black plays the minority attack with ...b5-b4."]
        ])
      },
      {
        id: 'london-kid',
        name: "Against the King's Indian set-up",
        key: '1...Nf6 2.Bf4 g6',
        eco: 'A48',
        summary: "When Black fianchettoes the king's bishop, White adjusts two details: the bishop goes to e2 instead of d3 (there is nothing to attack on g6), and h3 is essential to keep the f4-bishop alive. Then White plays on the queenside while Black tries ...e5.",
        plans: [
          "White: c4, Nc3, b4 and c5 - space on the queenside. The bishop on h2 quietly presses on d6 and e5.",
          "Black: ...e5-e4, then ...h5 and a kingside attack; or ...Ne4 to trade pieces.",
          "Never forget h3: without it ...Nh5 wins the bishop pair."
        ],
        moves: vsNf6.concat([
          ['g6', "Black goes for a King's Indian set-up, with the bishop on the long diagonal."],
          ['e3', "The same solid chain as always."],
          ['Bg7', "The fianchettoed bishop presses on d4 from a distance."],
          ['Nf3', "Simple development."],
          ['O-O', "Black castles quickly, as always in the King's Indian."],
          ['Be2', "Against the fianchetto the bishop is better on e2 than d3, where it would only bite on the g6-pawn."],
          ['d6', "Preparing ...e5 - Black's main idea, which will also gain time on the f4-bishop."],
          ['h3', "A vital London move: it makes a home on h2 for the bishop, so ...Nh5 or ...e5 can't trade it or trap it."],
          ['Nbd7', "Supporting ...e5."],
          ['O-O', "White's king is safe."],
          ['Qe8', "Supporting ...e5 without allowing a queen trade on d8."],
          ['c4', "White takes queenside space - that is where White will play."],
          ['e5', "Black's thematic central break, gaining time on the bishop."],
          ['Bh2', "The bishop tucks in safely and keeps pressure on e5 and d6 along the diagonal."],
          ['Qe7', "The queen steps up to connect the rooks and support ...e4."],
          ['Nc3', "A typical position: Black will try ...e4 and a kingside attack, White expands on the queenside with b4 and c5."]
        ])
      },
      {
        id: 'london-qid',
        name: "Against the Queen's Indian set-up",
        key: '1...Nf6 2.Bf4 e6 3.e3 b6',
        eco: 'A46-A47',
        summary: "Black fianchettoes the queen's bishop to control e4. White's standard pieces go to their standard squares; the only new idea is that e3-e4 becomes the main break, prepared by Qe2 and Nbd2.",
        plans: [
          "White: e3-e4 with a space advantage in the centre; a2-a4-a5 is a useful second front.",
          "Black: keep control of e4 with the b7-bishop and knights, and strike with ...cxd4 and ...e5 at the right moment."
        ],
        moves: vsNf6.concat([
          ['e6', "A flexible move: Black can still choose between ...d5, ...c5 and ...b6."],
          ['e3', "The London pawn chain."],
          ['b6', "The Queen's Indian idea: the bishop will go to b7 and control the e4 square."],
          ['Nf3', "Development."],
          ['Bb7', "The bishop takes the long diagonal."],
          ['h3', "Securing the h2 retreat before Black can play ...Nh5."],
          ['Be7', "Black prepares to castle."],
          ['Bd3', "Here d3 is the right square again: the bishop fights for e4 and looks at h7."],
          ['O-O', "Black castles."],
          ['O-O', "White castles."],
          ['c5', "Black challenges the centre."],
          ['c3', "The triangle is complete and d4 is rock solid."],
          ['d6', "A flexible \"hedgehog\" set-up, covering e5."],
          ['Nbd2', "Supporting e3-e4."],
          ['Nbd7', "Black finishes development."],
          ['Qe2', "White is ready for e3-e4 with a pleasant space advantage; a2-a4-a5 is another typical idea."]
        ])
      }
    ]
  });
})();
