/* Queen's Gambit - repertoire for White. Each move is [SAN, explanation, optional extras]. */
(function () {
  'use strict';
  window.OPENINGS = window.OPENINGS || [];

  var start = [
    ['d4', "Take the centre with the queen's pawn - it is protected by the queen from the very first move."],
    ['d5', "The classical reply: Black takes an equal share of the centre and stops e2-e4."],
    ['c4', "The Queen's Gambit. White attacks d5 from the side, hoping to lure the pawn away and take over the centre. It is hardly a real gambit: if Black takes, White gets the pawn back."]
  ];

  /* ----- Declined: 2...e6 ----- */

  var declined = start.concat([
    ['e6', "The Queen's Gambit Declined. Black supports d5 with a pawn and opens the f8-bishop. The price: the c8-bishop is shut in behind the pawn on e6."],
    ['Nc3', "Develop and add a second attacker against d5."]
  ]);

  var qgd = declined.concat([
    ['Nf6', "Black develops and defends d5 once more."]
  ]);

  var bg5 = qgd.concat([
    ['Bg5', "The classical move: by pinning the f6-knight, White indirectly increases the pressure on d5."]
  ]);

  var bg5Main = bg5.concat([
    ['Be7', "Breaking the pin and preparing to castle."],
    ['e3', "Solid. The bishop is already outside the pawn chain, so White can close the door behind it."],
    ['O-O', "Black's king is safe."],
    ['Nf3', "Natural development. This is the starting point of the classical Queen's Gambit Declined."]
  ]);

  /* ----- Slav family: 2...c6 ----- */

  var slav = start.concat([
    ['c6', "The Slav Defence. Black supports d5 with the c-pawn, so the c8-bishop stays free. The drawback: c6 is no longer available for the knight."],
    ['Nf3', "Simple development that also keeps ...e5 under control."],
    ['Nf6', "Black develops and supports d5."],
    ['Nc3', "More pressure on d5. Now Black has to decide what to do with the c8-bishop and the c4-pawn."]
  ]);

  /* ----- Accepted: 2...dxc4 ----- */

  var accepted = start.concat([
    ['dxc4', "The Queen's Gambit Accepted. Black takes the pawn - not to keep it, but to gain time for development while White wins it back."],
    ['e3', "The simplest way to regain the pawn: the f1-bishop now attacks c4. (3.Nf3 is the other main move, stopping ...e5 first.)"]
  ]);

  window.OPENINGS.push({
    id: 'queens-gambit',
    name: "Queen's Gambit",
    side: 'w',
    eco: 'D06-D69',
    moves: '1.d4 d5 2.c4',
    tagline: "The classical way to fight for the centre with 1.d4.",
    about: "One of the oldest and most respected openings in chess, played in countless world championship matches. With 2.c4 White offers a wing pawn to lure Black's d-pawn out of the centre. Black's reply gives the variation its name: declining with 2...e6, supporting d5 with 2...c6 (the Slav) or accepting with 2...dxc4. Compared with the London System, which starts with the same first move, the Queen's Gambit asks for a little more knowledge but puts Black under more pressure.",
    ideas: [
      "2.c4 is not a real pawn sacrifice: after 2...dxc4 White regains the pawn with e3 and Bxc4.",
      "The pressure on d5 is the theme of the whole opening: Nc3, Bg5 and often Qb3 or cxd5 all aim at it.",
      "Black's problem piece is the c8-bishop. In the Declined it is locked in by ...e6; in the Slav it stays free.",
      "Know the pawn structures. The minority attack (b4-b5), the isolated d-pawn and the hanging pawns all come from this opening.",
      "The e3-e4 push is White's main central break - prepare it, then open the position when your pieces are ready.",
      "If Black leaves the main paths early (2...Nf6, 2...Nc6, 2...e5), take the centre and develop: you will be slightly better."
    ],
    lines: [
      {
        id: 'qgd-orthodox',
        name: 'Declined: Orthodox Defence',
        key: '2...e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7',
        eco: 'D60-D69',
        summary: "The classical main line and a cornerstone of chess history: it was the main battleground of the Capablanca-Alekhine match in 1927. Black accepts a slightly cramped position and then frees it with a series of exchanges and ...e5. White keeps a small but pleasant advantage.",
        plans: [
          "White: keep a little more space and activity. Qc2, Bb3 and Rd1 are natural; the rook on c3 can swing to the kingside.",
          "Black: trade pieces and free the c8-bishop with ...e5 - Capablanca's recipe of ...dxc4, ...Nd5 and ...Nxc3.",
          "The battle for a tempo: White delays Bd3 as long as useful moves exist, Black delays ...dxc4 until the bishop has moved."
        ],
        moves: bg5Main.concat([
          ['Nbd7', "The Orthodox Defence. The knight supports f6 and prepares ...c5 or ...e5."],
          ['Rc1', "The rook takes the file that will open sooner or later, and discourages ...c5."],
          ['c6', "Solid: d5 gets another defender."],
          ['Bd3', "White completes development. The bishop looks at h7."],
          ['dxc4', "Black has waited for exactly this: the bishop has moved once and must now move again to recapture."],
          ['Bxc4', "White regains the pawn and has more space."],
          ['Nd5', "Capablanca's freeing manoeuvre: in a cramped position, exchange pieces."],
          ['Bxe7', "The simplest answer."],
          ['Qxe7', "The queen recaptures and supports the coming ...e5."],
          ['O-O', "White castles; the rook is ready for the centre."],
          ['Nxc3', "Another exchange, clearing the way for ...e5."],
          ['Rxc3', "Recapturing with the rook, which gets an active post on the third rank."],
          ['e5', "The point of Black's play: the centre opens and the c8-bishop will finally see daylight. White is a little more active, but Black is very solid."]
        ])
      },
      {
        id: 'qgd-tartakower',
        name: 'Declined: Tartakower Defence',
        key: '4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 7.Bh4 b6',
        eco: 'D58-D59',
        summary: "Black solves the problem of the c8-bishop by developing it on the long diagonal with ...b6. White exchanges on d5 to close that diagonal, and the game turns into a fight over Black's c- and d-pawns. Fischer won a famous game with White in this line against Spassky in 1972.",
        plans: [
          "White: pressure on the c-file. Qa4-a3, Bb5 and dxc5 aim to leave Black with hanging pawns on c5 and d5.",
          "Black: active piece play. The pawns on c5 and d5 control the centre and can advance with ...d4 at the right moment.",
          "Hanging pawns are strong when they can advance and weak when they are blockaded - that is what the middlegame is about."
        ],
        moves: bg5Main.concat([
          ['h6', "Asking the bishop to make up its mind - and removing a target on h7 for good."],
          ['Bh4', "Keeping the pin alive."],
          ['b6', "The Tartakower Defence: the problem bishop gets a new diagonal from b7."],
          ['cxd5', "White fixes the structure before the bishop arrives on b7."],
          ['Nxd5', "Recapturing with the knight offers to trade pieces, which eases Black's game."],
          ['Bxe7', "White agrees to the trade."],
          ['Qxe7', "The queen recaptures and connects with the back rank."],
          ['Nxd5', "The idea: now Black has to recapture with the pawn."],
          ['exd5', "The long diagonal is blocked by Black's own pawn on d5, so the bishop will look for another square."],
          ['Rc1', "Pressure along the half-open c-file against c7."],
          ['Be6', "The bishop defends d5; on b7 it would only stare at its own pawn."],
          ['Qa4', "The queen joins in and makes room for the rooks."],
          ['c5', "Black claims space in the centre and accepts possible hanging pawns."],
          ['Qa3', "Pinning the c5-pawn against the queen on e7 - an annoying little move."],
          ['Rc8', "Supporting c5. This position was made famous by the Fischer-Spassky match of 1972: White continues with Bb5 and dxc5 and plays against the centre pawns."]
        ])
      },
      {
        id: 'qgd-exchange',
        name: 'Declined: Exchange Variation',
        key: '3.Nc3 Nf6 4.cxd5 exd5 5.Bg5',
        eco: 'D35-D36',
        summary: "The easiest line to understand with a clear plan for White. By exchanging on d5 early, White gets a fixed pawn structure and the most famous strategic plan in chess: the minority attack. Two queenside pawns advance against three and leave Black with a weak pawn.",
        plans: [
          "White: the minority attack - Rab1, b4 and b5. After bxc6 bxc6 the c6-pawn is a permanent target.",
          "Black: kingside activity. ...Ne4, ...Bd6 and a rook lift, or ...g6 and ...Ne6-g7 to trade light-squared bishops.",
          "If Black stops the plan with ...a5, prepare it with a3 first - then b4 comes anyway."
        ],
        moves: qgd.concat([
          ['cxd5', "The Exchange Variation. White settles the central tension and gets a clear, long-term plan."],
          ['exd5', "The pawn recaptures. Good news for Black: the c8-bishop is free. Good news for White: the c-file is half-open."],
          ['Bg5', "The pin again, with pressure on d5."],
          ['c6', "Solidly supporting d5."],
          ['e3', "White prepares Bd3. If Black now plays 6...Bf5, then 7.Qf3! hits the bishop, and after 7...Bg6 8.Bxf6 Black's kingside pawns are broken up."],
          ['Be7', "Breaking the pin."],
          ['Bd3', "The ideal square: the bishop looks at h7 and keeps Black's bishop away from f5."],
          ['Nbd7', "Supporting the f6-knight."],
          ['Qc2', "Queen and bishop line up against h7, and ...Bf5 is ruled out."],
          ['O-O', "Black castles."],
          ['Nf3', "The last minor piece comes out."],
          ['Re8', "The rook takes the half-open file and frees f8 for the knight."],
          ['O-O', "White castles."],
          ['Nf8', "The knight covers h7 and may travel on to e6 or g6."],
          ['Rab1', "The start of the minority attack: b2-b4-b5 is coming, to break up Black's queenside pawns. A model position that every d4-player should know."]
        ])
      },
      {
        id: 'qgd-cambridge-springs',
        name: 'Declined: Cambridge Springs',
        key: '4.Bg5 Nbd7 5.e3 c6 6.Nf3 Qa5',
        eco: 'D51-D52',
        summary: "A tricky defence with several traps, named after the 1904 tournament. Black's queen goes to a5, where it pins the c3-knight and eyes the bishop on g5. The line also hides one of the most famous traps in chess, the Elephant Trap - see what happens if White gets greedy on move five.",
        plans: [
          "White: meet the pin calmly with Nd2 and Qc2, castle, and use the extra space and the bishop pair if Black trades on c3.",
          "Black: pressure on c3 with ...Bb4, then break with ...c5 or ...e5; ...dxc4 uncovers an attack on the g5-bishop.",
          "The Elephant Trap: 5.cxd5 exd5 6.Nxd5? loses a piece to 6...Nxd5! 7.Bxd8 Bb4+."
        ],
        moves: bg5.concat([
          ['Nbd7', "Supporting f6 - and setting the Elephant Trap: the d5-pawn seems to be hanging, but it is not."],
          ['e3', "Calm and good. White does not fall for the trap.",
            { alt: { 'cxd5': "This is playable, but it is where the Elephant Trap begins: after 5...exd5 the d5-pawn is poisoned. 6.Nxd5? Nxd5! 7.Bxd8 Bb4+ and Black wins back the queen and comes out a piece ahead." } }],
          ['c6', "Supporting d5 and opening a path for the queen."],
          ['Nf3', "Natural development."],
          ['Qa5', "The Cambridge Springs Defence. The queen pins the c3-knight and looks along the rank at the g5-bishop: ...Ne4 or ...dxc4 can become unpleasant."],
          ['Nd2', "The safest answer: the knight covers e4 and c4 and supports c3."],
          ['Bb4', "More pressure on the pinned knight."],
          ['Qc2', "Defending c3 and watching e4."],
          ['O-O', "Black castles."],
          ['Be2', "White is ready to castle, with all Black's threats under control. White has a bit more space; Black will look for ...c5 or ...e5."]
        ])
      },
      {
        id: 'qgd-tarrasch',
        name: 'Tarrasch Defence',
        key: '2...e6 3.Nc3 c5',
        eco: 'D32-D34',
        summary: "Black fights for the centre at once and accepts an isolated d-pawn in return for free, active development. Spassky and the young Kasparov both used it successfully. White's best set-up is the kingside fianchetto: from g2 the bishop points directly at the isolated pawn.",
        plans: [
          "White: blockade d4 with a knight and attack the d5-pawn - Bg2, Rc1 and sometimes Nxc6 are the tools.",
          "Black: use the open lines. ...Re8, ...Bg4 and ...Ne4 give real activity as long as the pieces stay on the board.",
          "The basic rule of the isolated pawn: White welcomes exchanges, Black avoids them."
        ],
        moves: declined.concat([
          ['c5', "The Tarrasch Defence. Black strikes back in the centre immediately."],
          ['cxd5', "The principled reply: White gives Black an isolated pawn."],
          ['exd5', "Black recaptures and the c8-bishop is free."],
          ['Nf3', "Development with pressure on d4 and c5."],
          ['Nc6', "Black develops actively."],
          ['g3', "The best set-up: from g2 the bishop will aim straight at d5."],
          ['Nf6', "Protecting d5."],
          ['Bg2', "The bishop takes its ideal diagonal."],
          ['Be7', "Preparing to castle."],
          ['O-O', "White castles."],
          ['O-O', "Black castles. Both sides are ready for the real battle around d5."],
          ['Bg5', "Pressure on the f6-knight, which protects d5."],
          ['cxd4', "Black clarifies the centre."],
          ['Nxd4', "The knight lands on the ideal blockading square in front of the isolated pawn."],
          ['h6', "Asking the bishop the question."],
          ['Be3', "The bishop steps back and strengthens control of d4."],
          ['Re8', "Black takes the open file: activity is the compensation for the weak pawn."],
          ['Rc1', "White takes the c-file. A textbook isolated-pawn position: White plays against d5, Black for piece activity."]
        ])
      },
      {
        id: 'qg-slav',
        name: 'Slav Defence: Main Line',
        key: '2...c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5',
        eco: 'D17-D19',
        summary: "Together with 2...e6 this is Black's most important answer. Black takes on c4 at the right moment and develops the bishop to f5 before playing ...e6. White gets a broad centre with e4; Black gets the b4 square and a very solid position. (The quiet alternative for White is the Exchange Slav, 3.cxd5.)",
        plans: [
          "White: build the centre with e4 and use it - Bd3, Bf4 and Rfd1, later e5 with play on the kingside.",
          "Black: keep the b4 outpost, put pressure on e4 and break with ...c5 or ...e5.",
          "The move to remember is 5.a4: it stops ...b5, so White is sure to get the pawn back."
        ],
        moves: slav.concat([
          ['dxc4', "The main line. Black takes now, when ...b5 is a real threat to keep the pawn."],
          ['a4', "The key move: it prevents ...b5 and guarantees that White regains the pawn. The price is a hole on b4."],
          ['Bf5', "The dream of every Slav player: the bishop is outside before ...e6 is played. It also stops e2-e4 for now."],
          ['e3', "Preparing Bxc4."],
          ['e6', "Now Black can close the pawn chain with a clear conscience."],
          ['Bxc4', "Material is level again."],
          ['Bb4', "Using the hole that a4 created. The bishop pins the c3-knight to the king and so fights for the e4 square."],
          ['O-O', "White castles and the c3-knight is free to move."],
          ['O-O', "Black castles."],
          ['Qe2', "Preparing the big central push e3-e4."],
          ['Nbd7', "Black completes development and gets ready for ...c5 or ...e5."],
          ['e4', "White builds the full centre with tempo on the bishop. Taking the pawn costs Black time and opens lines for White."],
          ['Bg6', "The bishop retreats and keeps an eye on e4. White has the centre, Black has a solid position with no weaknesses."]
        ])
      },
      {
        id: 'qg-semi-slav',
        name: 'Semi-Slav: Meran Variation',
        key: '2...c6 3.Nf3 Nf6 4.Nc3 e6 5.e3 Nbd7 6.Bd3 dxc4',
        eco: 'D45-D49',
        summary: "Black combines ...c6 and ...e6: extremely solid at first, but with explosive counterplay hidden inside. After ...dxc4 and ...b5 Black gains space on the queenside with tempo, and White answers in the centre with e4 and d5. Rich and sharp - one of the great battlegrounds of modern chess.",
        plans: [
          "White: play in the centre. The pawn on d5 cramps Black; dxe6 or a timely e5 opens lines towards the king.",
          "Black: the queenside pawn majority. ...c4, ...Nc5 and ...b4 come quickly, and the b7-bishop bears down on the centre.",
          "Remember the order: Black waits for Bd3 before taking on c4, so that the bishop has to move twice."
        ],
        moves: slav.concat([
          ['e6', "The Semi-Slav: a rock-solid triangle of pawns. The c8-bishop has to wait, but Black has a plan for it."],
          ['e3', "The quiet main line. (5.Bg5 leads to very sharp and theoretical positions.)"],
          ['Nbd7', "Flexible development, supporting both ...c5 and ...e5."],
          ['Bd3', "The natural square - and the signal Black has been waiting for."],
          ['dxc4', "Now that the bishop has moved, Black takes on c4."],
          ['Bxc4', "White recaptures."],
          ['b5', "The Meran Variation: Black gains queenside space with tempo and makes room for the bishop on b7."],
          ['Bd3', "The most natural retreat, supporting e3-e4."],
          ['Bb7', "The problem bishop gets a great diagonal - it only needs ...c5 to open it."],
          ['O-O', "White castles before opening the centre."],
          ['a6', "Protecting b5 so that ...c5 can be played."],
          ['e4', "White takes the centre just in time."],
          ['c5', "The freeing break that the whole set-up is built around."],
          ['d5', "White pushes on and takes the b7-bishop's diagonal away. Exchanging on c5 would only help Black."],
          ['c4', "Gaining space with tempo on the bishop."],
          ['Bc2', "The bishop keeps protecting e4. A sharp, balanced position: White has the centre, Black a mobile queenside majority."]
        ])
      },
      {
        id: 'qga-main',
        name: 'Accepted: Main Line',
        key: '2...dxc4 3.e3 Nf6 4.Bxc4 e6 5.Nf3 c5',
        eco: 'D20, D26-D27',
        summary: "Black gives up the centre for a moment but gets free development and strikes back with ...c5. White regains the pawn without any trouble and usually plays with an isolated d-pawn: more space and attacking chances in exchange for a long-term weakness.",
        plans: [
          "White: use the activity - Bg5, Ne5 and rooks to d1 and e1. The breakthrough d4-d5 is always in the air.",
          "Black: blockade d5 with a knight, exchange pieces and play against the isolated pawn.",
          "Don't hurry to win the pawn back with 3.Qa4+: 3.e3 develops and does the same job."
        ],
        moves: accepted.concat([
          ['Nf6', "Black develops instead of clinging to the pawn. That is the healthy way to play the Accepted."],
          ['Bxc4', "White has the pawn back and an active bishop."],
          ['e6', "Blunting the bishop on c4 and opening the f8-bishop."],
          ['Nf3', "Development; White is ready to castle."],
          ['c5', "The essential counter-strike. Without it White would simply have a better centre."],
          ['O-O', "Castle first - the tension in the centre favours the better developed side."],
          ['a6', "Preparing ...b5, which would win time by attacking the bishop."],
          ['a4', "Stopping ...b5. (7.Bb3 and 7.dxc5 are good alternatives.)"],
          ['Nc6', "Pressure on d4."],
          ['Qe2', "Making room for the rook on d1, where it will support the d-pawn."],
          ['cxd4', "Black gives White an isolated pawn."],
          ['Rd1', "No hurry to recapture: the d4-pawn is pinned against the queen on d8 and will not run away."],
          ['Be7', "Black prepares to castle."],
          ['exd4', "The isolated pawn: it gives White space and open lines for the pieces."],
          ['O-O', "Black castles."],
          ['Nc3', "White is fully mobilised and supports the d4-d5 break. A classic isolated-pawn middlegame: White attacks, Black blockades."]
        ])
      },
      {
        id: 'qga-greedy',
        name: 'Accepted: Punishing ...b5',
        key: '2...dxc4 3.e3 b5?',
        eco: 'D20',
        summary: "The mistake you will meet most often in practice: Black tries to keep the extra pawn with ...b5. White undermines the pawn chain with a4 and lands a queen move that wins material by force. Short, simple and worth knowing by heart.",
        plans: [
          "White: a4 first, axb5 second, Qf3 third. The unprotected rook on a8 is the target.",
          "Black: the lesson is not to defend the c4-pawn at all - develop with ...Nf6 and ...e6 instead.",
          "The same idea (a4 against ...b5) works in many openings where someone tries to hold on to a c4-pawn."
        ],
        moves: accepted.concat([
          ['b5', "Greedy! Black tries to hold the extra pawn. This loses material by force."],
          ['a4', "Hit the pawn chain at once. The b5-pawn cannot be maintained."],
          ['c6', "The natural defence. (4...bxa4 leaves c4 to fall, and 4...a6? 5.axb5 only exposes the pin on the a-file.)"],
          ['axb5', "Open the lines first."],
          ['cxb5', "Black recaptures - and opens the long diagonal to a8."],
          ['Qf3', "The point! The queen attacks the undefended rook on a8, and nothing can block without losing a piece."],
          ['Nc6', "The least bad: Black gives up a knight to save the rook."],
          ['Qxc6+', "White has won a knight for a pawn. After 7...Bd7 the queen simply steps back, and White should win."]
        ])
      },
      {
        id: 'qg-marshall',
        name: 'Marshall Defence (2...Nf6)',
        key: '2...Nf6 3.cxd5 Nxd5 4.Nf3',
        eco: 'D06',
        summary: "A very common reply among beginners: Black simply develops the knight. It is natural but not quite accurate, because White gets to exchange the c-pawn for Black's important d-pawn and then builds a big centre with tempo.",
        plans: [
          "White: take the centre with e4 when it comes with gain of time, and use Qb3 when Black's bishop leaves b7.",
          "Black: strike at the centre with ...c5 or ...e5 before White is fully developed - otherwise White is just better.",
          "If Black recaptures 3...Qxd5, then 4.Nc3 wins a tempo on the queen."
        ],
        moves: start.concat([
          ['Nf6', "The Marshall Defence. It looks natural, but it allows White to win the battle for the centre."],
          ['cxd5', "Right! White trades a wing pawn for a central pawn."],
          ['Nxd5', "The knight recaptures, but it can be chased away with e2-e4."],
          ['Nf3', "Patience: this stops ...e5 first, and now e2-e4 is a real threat.",
            { alt: { 'e4': "Tempting and not bad, but after 4...Nf6 5.Nc3 Black gets in 5...e5! and frees the position. With 4.Nf3 White prevents that and plays e4 next." } }],
          ['Bf5', "Black tries to stop e2-e4 - but leaves b7 unprotected."],
          ['Qb3', "Attacking b7 and the knight on d5 at the same time."],
          ['e6', "Protecting the knight."],
          ['Nc3', "Developing with more pressure on d5."],
          ['Nc6', "A crafty defence of b7: 7.Qxb7 would allow the awkward 7...Ndb4."],
          ['e4', "The strongest move: a pawn fork of knight and bishop."],
          ['Nxc3', "Black takes the knight before losing a piece."],
          ['exf5', "White takes the bishop."],
          ['Nd5', "The knight escapes to the centre."],
          ['a3', "A quiet but strong move: it takes the b4 square and the ...Bb4+ check away from Black, so Qxb7 is now a real threat. White has the bishop pair and open lines - a clear advantage."]
        ])
      },
      {
        id: 'qg-albin',
        name: 'Albin Countergambit',
        key: '2...e5 3.dxe5 d4',
        eco: 'D08-D09',
        summary: "A sharp surprise weapon: Black answers a gambit with a gambit. For the pawn Black gets an advanced pawn on d4 that cramps White's position. Know the famous Lasker Trap and develop with g3 and Bg2, and you will get a good position with an extra pawn.",
        plans: [
          "White: fianchetto, castle and attack on the queenside with Qb3, Rd1 and a pawn advance against the black king.",
          "Black: castle queenside, win back the e5-pawn with ...Nge7-g6 and attack with ...h5-h4.",
          "The Lasker Trap: 4.e3? Bb4+ 5.Bd2 dxe3! 6.Bxb4?? exf2+ 7.Ke2 fxg1=N+! - the pawn promotes to a knight."
        ],
        moves: start.concat([
          ['e5', "The Albin Countergambit. Black offers a pawn to seize the initiative."],
          ['dxe5', "Accept it - this is the critical reply."],
          ['d4', "The point: the advanced pawn makes it hard for White to develop comfortably."],
          ['Nf3', "Develop and attack d4 straight away.",
            { alt: { 'e3': "This is the Lasker Trap: 4...Bb4+ 5.Bd2 dxe3! and now 6.Bxb4?? loses to 6...exf2+ 7.Ke2 fxg1=N+! with a winning attack. Leave the d4-pawn alone and develop." } }],
          ['Nc6', "Protecting d4 and attacking e5."],
          ['g3', "The best set-up: the bishop on g2 will aim at Black's queenside, where the king usually goes."],
          ['Bg4', "Pinning the knight that attacks d4."],
          ['Bg2', "The bishop takes the long diagonal."],
          ['Qd7', "Preparing to castle queenside and to trade bishops with ...Bh3."],
          ['O-O', "White's king is safe."],
          ['O-O-O', "Kings on opposite sides: now speed matters."],
          ['Qb3', "The queen joins the g2-bishop against b7. Now 8...Bh3? runs into 9.e6! Bxe6 10.Ne5!, because 10...Nxe5 allows 11.Qxb7 mate."],
          ['Nge7', "Black heads for g6 to win back the e5-pawn."],
          ['Rd1', "More pressure on d4. White is a pawn up with an active position - the gambit is not quite correct."]
        ])
      },
      {
        id: 'qg-chigorin',
        name: 'Chigorin Defence',
        key: '2...Nc6',
        eco: 'D07',
        summary: "An unusual defence based on quick piece play instead of pawns. Black is ready to give up a bishop for a knight and to fight against the white centre with pieces. White takes the whole centre and keeps the bishop pair - a clear strategic advantage if you develop calmly.",
        plans: [
          "White: hold the centre together with Be3 and Rd1, castle, and let the bishop pair work later.",
          "Black: attack d4 with ...Bg4, ...Bb4 and ...e5 - activity must come quickly.",
          "Don't fear doubled f-pawns after ...Bxf3 gxf3: they strengthen the centre and open the g-file."
        ],
        moves: start.concat([
          ['Nc6', "The Chigorin Defence. Black attacks d4 with a piece and blocks the c-pawn - against every rule, but playable."],
          ['Nc3', "Pressure on d5."],
          ['dxc4', "Black gives up the centre and hopes to attack it with pieces."],
          ['Nf3', "Protecting d4 and developing."],
          ['Nf6', "Black tries to hold back e2-e4."],
          ['e4', "White takes the full centre anyway."],
          ['Bg4', "Attacking the defender of d4."],
          ['Be3', "Supporting d4 a second time."],
          ['e6', "Opening the way for the other bishop."],
          ['Bxc4', "White has the pawn back, with a broad centre."],
          ['Bb4', "Pinning the c3-knight and thereby attacking e4."],
          ['Qc2', "Protecting both the knight on c3 and the pawn on e4."],
          ['O-O', "Black castles."],
          ['Rd1', "The centre is firmly supported. White has more space and a comfortable advantage."]
        ])
      }
    ]
  });
})();
