/* Italian Game - repertoire for White. Each move is [SAN, explanation, optional extras]. */
(function () {
  'use strict';
  window.OPENINGS = window.OPENINGS || [];

  var start = [
    ['e4', "Stake a claim in the centre and open lines for the queen and the f1-bishop."],
    ['e5', "Black mirrors White: a fair share of the centre and open lines for the pieces."],
    ['Nf3', "Develop with a threat: the knight attacks the e5-pawn.",
      { alt: {
        'Bc4': "A sound developing move, but it lets Black choose the plan, for example with 2...Nf6. The knight move develops with a threat and leads to the Italian Game.",
        'd4': "Playable, but after 2...exd4 3.Qxd4 Nc6 Black wins time against your queen. 2.Nf3 develops with a threat instead.",
        'Qh5': "It only works if Black blunders. After 2...Nc6 the queen will be chased around while Black develops. Knights first!" } }],
    ['Nc6', "The most natural defence of e5 - develop a piece while guarding the pawn."],
    ['Bc4', "The Italian bishop. It eyes f7, the weakest square in Black's camp (only the king guards it), and clears the way for castling.",
      { alt: {
        'c3': "A bit slow: Black gets easy play with 3...Nf6 or 3...d5. Develop the bishop first - c3 comes on the next move.",
        'd4': "That is the Scotch Game - a good opening, but not the one you are practising here." } }]
  ];

  var giuoco = start.concat([
    ['Bc5', "The Giuoco Piano (\"quiet game\"). Black copies White: the bishop takes its best diagonal and eyes f2."],
    ['c3', "The key move of the opening. It prepares d2-d4 to build a big pawn centre, and takes the d4 and b4 squares away from Black's knight."],
    ['Nf6', "Black develops and counter-attacks the e4-pawn before White gets d4 in for free."]
  ]);

  var twoKnights = start.concat([
    ['Nf6', "The Two Knights Defence. Black counter-attacks e4 instead of copying White - more active, but it allows a direct attack on f7."]
  ]);

  var ng5 = twoKnights.concat([
    ['Ng5', "The knight moves a second time, but with a real threat: knight and bishop both hit f7."],
    ['d5', "The only good defence - Black blocks the bishop's diagonal with a pawn."],
    ['exd5', "White wins a pawn for the moment. The question is how Black responds."]
  ]);

  window.OPENINGS.push({
    id: 'italian',
    name: 'Italian Game',
    side: 'w',
    eco: 'C50-C59',
    moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4',
    tagline: "Fast development, an eye on f7 and a quick castle.",
    about: "One of the oldest openings in chess and the best place for a beginner to start. White follows every opening principle: a pawn in the centre, knights before bishops, the bishop to its most active diagonal and the king castled by move five. From there White chooses between a quick fight for the centre (c3 and d4) and a slow build-up (c3 and d3).",
    ideas: [
      "The bishop on c4 targets f7 - the one square in Black's position that only the king protects.",
      "c2-c3 followed by d2-d4 is the central plan: build a pawn duo on e4 and d4.",
      "If the centre stays closed (d3), manoeuvre: Nbd2-f1-g3, Re1, h3 and only then d4.",
      "Black's antidote in almost every line is the counter-strike ...d5. Learn to recognise when it works.",
      "Castle early. Many Italian disasters happen to the side whose king is still on e1 or e8."
    ],
    lines: [
      {
        id: 'giuoco-piano-main',
        name: 'Giuoco Piano: Main Line',
        key: '3...Bc5 4.c3 Nf6 5.d4',
        eco: 'C54',
        summary: "The classical treatment: White plays c3 and d4 at once and gets the ideal pawn centre. Black must react precisely with ...Bb4+ and ...d5 to break it up, leading to an open game where White has an isolated d-pawn and active pieces.",
        plans: [
          "White: put rooks on e1 and c1, bring a knight to e5 or e4 and use the open lines before Black consolidates.",
          "Black: keep a firm blockade on d5, play ...c6 and trade pieces - every exchange makes the isolated d-pawn weaker.",
          "Remember the pattern ...Bb4+ followed by ...d5: it is Black's standard way to defuse a big centre."
        ],
        moves: giuoco.concat([
          ['d4', "White strikes in the centre at once, attacking the c5-bishop and the e5-pawn."],
          ['exd4', "Black has to take - retreating the bishop would let White roll forward with d5 or dxe5."],
          ['cxd4', "Recapturing gives White the ideal pawn duo on e4 and d4, and it hits the bishop again."],
          ['Bb4+', "The point of Black's play: a check that gains the time needed to strike back at the centre."],
          ['Bd2', "The safe, solid reply. (7.Nc3 is the sharp old gambit line.)"],
          ['Bxd2+', "Black trades bishops. The alternative 7...Nxe4 is playable but gets complicated after 8.Bxb4 Nxb4 9.Bxf7+!"],
          ['Nbxd2', "Recapture with the knight: it develops a piece and protects e4."],
          ['d5', "The essential freeing move! Black breaks up the white centre before it can advance. Without ...d5 White would simply be better."],
          ['exd5', "White has nothing better than to exchange: 9.e5 would hand the f6-knight a fine outpost on e4."],
          ['Nxd5', "Black now has a firm blockade on d5, right in front of White's isolated d-pawn."],
          ['Qb3', "Pressure on d5 and b7. White uses active pieces to make up for the isolated pawn."],
          ['Nce7', "Supporting the d5-knight. (10...Na5 11.Qa4+ Nc6 is another way, offering a repetition.)"],
          ['O-O', "King to safety; the rooks are heading for the open e- and c-files."],
          ['O-O', "Black castles too. The game is balanced: White has activity, Black has the healthier structure and the d5 square."]
        ])
      },
      {
        id: 'giuoco-pianissimo',
        name: 'Giuoco Pianissimo',
        key: '3...Bc5 4.c3 Nf6 5.d3',
        eco: 'C53',
        summary: "The \"very quiet game\" - today's main line at every level, from club players to world champions. White keeps the centre closed, finishes development calmly and only later decides between d3-d4 and play on the wings. Understanding matters more than memory here.",
        plans: [
          "White: the knight tour Nbd2-f1-g3 (or e3), then d3-d4 when everything is ready. The bishop drops back to a2 or b3 when attacked.",
          "Black: the mirror image - ...Be6 to challenge the bishop, ...Re8, ...d5 if it can be played safely.",
          "Both sides play h3 / ...h6 to rule out annoying pins on the knights."
        ],
        moves: giuoco.concat([
          ['d3', "The modern \"very quiet game\". White supports e4 and keeps the centre closed for now; d3-d4 may come later, when everything is ready."],
          ['d6', "Black supports e5 and opens the c8-bishop."],
          ['O-O', "Castle first, decide on a plan later."],
          ['a6', "A useful waiting move: it gives the c5-bishop a safe retreat on a7, out of reach of d4 and b4 pawn pushes."],
          ['a4', "Gaining space on the queenside and stopping ...b5. White's own bishop gets a retreat square on a2."],
          ['Ba7', "The bishop steps back in advance, so that d3-d4 or b2-b4 never comes with tempo."],
          ['Re1', "The rook backs up e4 and frees f1 for the knight tour Nbd2-f1-g3."],
          ['O-O', "Black castles and is ready for anything."],
          ['h3', "Stops ...Bg4 pinning the knight and ...Ng4 hitting f2. A typical little move in these positions."],
          ['h6', "Black does the same: no Bg5 pin, no Ng5 jump."],
          ['Nbd2', "The knight is heading for f1 and then g3 or e3, where it eyes f5 and d5."],
          ['Be6', "Black challenges the Italian bishop. If White takes on e6, ...fxe6 gives Black the half-open f-file and control of d5 and f5."]
        ])
      },
      {
        id: 'evans-gambit',
        name: 'Evans Gambit',
        key: '3...Bc5 4.b4',
        eco: 'C51-C52',
        summary: "A romantic pawn sacrifice from the 1820s that is still dangerous today. White gives up the b-pawn to drag the bishop away and gain time for c3 and d4. Play it if you enjoy attacking; study it so you know what to do when someone plays it against you.",
        plans: [
          "White: open lines at any cost - Qb3 and Ba3 are the typical attacking moves, and the black king should be kept in the centre.",
          "Black: give material back at the right moment. ...d5 is the key freeing move, and greedy pawn-grabbing (...dxc3) is punished.",
          "If you want to avoid it all as Black, 4...Bb6 declines the gambit safely."
        ],
        moves: start.concat([
          ['Bc5', "The Giuoco Piano (\"quiet game\"). Black copies White: the bishop takes its best diagonal and eyes f2."],
          ['b4', "The Evans Gambit! White offers a pawn to deflect the bishop and win time for c3 and d4."],
          ['Bxb4', "The best way to test a gambit is usually to accept it. (4...Bb6 declines safely.)"],
          ['c3', "Now c3 comes with tempo on the bishop, and d4 is next."],
          ['Ba5', "The main retreat. From a5 the bishop still watches c3 and e1."],
          ['d4', "White blasts open the centre while Black's king is still in the middle."],
          ['exd4', "Black takes a second pawn, but opens more lines for White's pieces."],
          ['O-O', "White ignores the pawns and finishes development. Open lines matter more than material here."],
          ['Nge7', "The safest set-up: Black prepares ...d5 and doesn't get greedy. 7...dxc3?! 8.Qb3 would give White a ferocious attack on f7."],
          ['cxd4', "White regains one pawn and owns a perfect centre - for the moment."],
          ['d5', "Again the key counter-strike! Black hits the centre and blunts the c4-bishop."],
          ['exd5', "The centre dissolves, but lines stay open for White's pieces."],
          ['Nxd5', "Black is still a pawn up and has a strong knight on d5."],
          ['Ba3', "The bishop takes the a3-f8 diagonal and stops Black from castling: the king is stuck in the centre for now."],
          ['Be6', "Black supports the knight and blocks the e-file. White keeps strong pressure for the pawn (Bb5 and Qa4 are coming) - a typical Evans position."]
        ])
      },
      {
        id: 'two-knights-main',
        name: 'Two Knights: Main Line',
        key: '3...Nf6 4.Ng5 d5 5.exd5 Na5',
        eco: 'C58-C59',
        summary: "White goes straight for f7 with 4.Ng5. Black's correct answer is to sacrifice a pawn with 5...Na5 and take the initiative: every white piece gets pushed back. A sharp and instructive battle of material against activity.",
        plans: [
          "White: you are a pawn up - finish development, castle and try to trade pieces.",
          "Black: keep the initiative. ...Bd6, ...O-O, ...Qc7 and rooks to the centre; the white king is the target.",
          "The move to remember as Black is 5...Na5! - not 5...Nxd5, which walks into the Fried Liver Attack."
        ],
        moves: ng5.concat([
          ['Na5', "The main line. Black does not recapture (see the Fried Liver!) and chases the strong bishop instead."],
          ['Bb5+', "Keeping the extra pawn for the moment and forcing Black to make a concession."],
          ['c6', "Black gives up the pawn for good, but gains time: every white piece is about to be pushed back."],
          ['dxc6', "White is a clear pawn up."],
          ['bxc6', "Recapturing with tempo on the bishop."],
          ['Be2', "The classical retreat. (8.Bd3 and 8.Qf3 are modern alternatives.)"],
          ['h6', "Kicking the knight, which has only one retreat."],
          ['Nf3', "Back home. White has spent many moves with this knight."],
          ['e4', "And again! Black's pawns gain space and time."],
          ['Ne5', "The knight finds a central outpost, at least temporarily."],
          ['Bd6', "Developing with tempo on the e5-knight."],
          ['d4', "Supporting the knight and opening the c1-bishop."],
          ['exd3', "En passant! Black opens the position for the bishops."],
          ['Nxd3', "The knight recaptures and covers the kingside."],
          ['Qc7', "Black is a pawn down but has a lead in development, two bishops pointing at White's king and easy play. Theory rates the chances as balanced."]
        ])
      },
      {
        id: 'fried-liver',
        name: 'Fried Liver Attack',
        key: '3...Nf6 4.Ng5 d5 5.exd5 Nxd5? 6.Nxf7',
        eco: 'C57',
        summary: "What happens when Black makes the natural-looking recapture 5...Nxd5? White sacrifices a knight on f7 and drags the black king into the middle of the board. Objectively winning for White and deadly at club level - every Italian player must know it.",
        plans: [
          "White: keep bringing pieces with threats - Re1, d4, Bg5. Don't hurry to win the piece back; the attack is worth more.",
          "Black: the position is close to lost. The real lesson is one move earlier: play 5...Na5.",
          "The pattern Nxf7, Qf3+ and Nc3 against a pinned knight on d5 appears in many openings."
        ],
        moves: ng5.concat([
          ['Nxd5', "The natural recapture - and a famous mistake! It allows a knight sacrifice that drags the black king into the open."],
          ['Nxf7', "The Fried Liver Attack! The knight forks queen and rook, so Black must take it."],
          ['Kxf7', "Forced. Black is a piece up, but the king has been pulled out."],
          ['Qf3+', "Check - and the pinned d5-knight is attacked twice. To keep the extra piece the king must walk forward."],
          ['Ke6', "The only way to defend the knight. The king is in the centre of the board on move 7!"],
          ['Nc3', "A third attacker on the pinned knight. White simply develops with threats."],
          ['Ncb4', "Defending d5 and threatening ...Nxc2+. (8...Nce7 is the other defence.)"],
          ['O-O', "Calm and strong: the king leaves the centre, ...Nxc2 no longer comes with check, and the rook is ready to join via e1."],
          ['c6', "Black props up d5 once more."],
          ['d4', "Opening the centre against the stranded king. White is a piece down but has a tremendous attack - in practice Black rarely survives."]
        ])
      },
      {
        id: 'two-knights-d3',
        name: 'Two Knights: Quiet 4.d3',
        key: '3...Nf6 4.d3',
        eco: 'C55',
        summary: "The modern, positional answer to the Two Knights. White simply protects e4, avoids the forcing 4.Ng5 lines and gets a manoeuvring game that often looks like a Ruy Lopez. Ideal if you prefer plans over memorised tactics.",
        plans: [
          "White: Nbd2-f1-g3, bishop to c2, then d3-d4 to open the centre on your terms.",
          "Black: gain queenside space with ...Na5 and ...c5, then ...Nc6, ...Re8 and ...Bf8.",
          "If Black plays 4...Bc5 instead, 5.c3 takes you straight into the Giuoco Pianissimo."
        ],
        moves: twoKnights.concat([
          ['d3', "The quiet, modern way. White protects e4, avoids the wild 4.Ng5 lines and keeps the game strategic."],
          ['Be7', "A solid set-up: the bishop guards g5 and Black castles quickly. (4...Bc5 5.c3 leads to the Giuoco Pianissimo.)"],
          ['O-O', "Castle first."],
          ['O-O', "Both kings are safe; now the manoeuvring starts."],
          ['Re1', "Supporting e4 and preparing the Nbd2-f1-g3 manoeuvre."],
          ['d6', "Black supports e5 and frees the c8-bishop."],
          ['c3', "Giving the bishop a retreat on c2 and preparing d3-d4 one day."],
          ['Na5', "Black chases the Italian bishop to gain space on the queenside."],
          ['Bb5', "The bishop sidesteps and heads for c2 via a4, Ruy Lopez style."],
          ['a6', "Driving the bishop back."],
          ['Ba4', "Keeping the bishop on the board - it will be useful on c2."],
          ['c5', "Black grabs queenside space; the structure now resembles a Ruy Lopez."],
          ['Nbd2', "White continues with Nf1-g3 and d3-d4 in the centre. A rich manoeuvring game with chances for both sides."]
        ])
      },
      {
        id: 'hungarian',
        name: 'Hungarian Defence',
        key: '3...Be7',
        eco: 'C50',
        summary: "An ultra-solid sideline. Black avoids both Ng5 and the Evans Gambit by putting the bishop on e7, but the price is passivity: White gets a free hand in the centre and a small, lasting space advantage.",
        plans: [
          "White: take the centre with d4, develop naturally and enjoy the extra space. No need to hurry.",
          "Black: stay solid, trade a pair of pieces to ease the cramp and wait for a chance to play ...d5."
        ],
        moves: start.concat([
          ['Be7', "The Hungarian Defence: ultra-solid. Black avoids both Ng5 and the Evans Gambit, but gives White a free hand in the centre."],
          ['d4', "Take the space on offer."],
          ['d6', "Black holds the e5 strongpoint. (4...exd4 5.Nxd4 is also slightly better for White.)"],
          ['Nc3', "Natural development; all White's pieces come out easily."],
          ['Nf6', "Black develops and prepares to castle."],
          ['h3', "Preventing ...Bg4, which would increase the pressure on d4."],
          ['O-O', "Black's king is safe, but the pieces are a little cramped."],
          ['O-O', "White has completed development with more space."],
          ['exd4', "Black finally releases the tension to free the position."],
          ['Nxd4', "White has more space and freer pieces - a small but lasting edge."]
        ])
      },
      {
        id: 'blackburne-shilling',
        name: 'Blackburne Shilling Trap',
        key: '3...Nd4?!',
        eco: 'C50',
        summary: "A cheap trick that works surprisingly often online. Black leaves e5 hanging on purpose; if White grabs it, ...Qg5 wins on the spot. The cure is simple: trade knights and enjoy a better position.",
        plans: [
          "White: just develop - O-O, Re1, c3. Black has wasted time and has a weak pawn on d4.",
          "The trap to avoid: 4.Nxe5? Qg5! 5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3 mate."
        ],
        moves: start.concat([
          ['Nd4', "A cheeky trap. Black moves the knight a second time and leaves e5 hanging on purpose..."],
          ['Nxd4', "Simply trade the knight off. Do not take the bait: 4.Nxe5? Qg5! and Black wins.",
            { alt: { 'Nxe5': "That is exactly what Black wants: 4...Qg5! hits the knight and g2, and after 5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3 it is checkmate." } }],
          ['exd4', "Black's pawn on d4 looks annoying but is really a target."],
          ['O-O', "Development first. White is already well ahead."],
          ['Nf6', "Black finally develops a piece."],
          ['Re1', "Protecting e4 and lining up against the black king."],
          ['d6', "Opening the bishop and keeping the knight out of e5."],
          ['c3', "Breaking up Black's advanced pawn. White has a lead in development and the better centre for free."]
        ])
      }
    ]
  });
})();
