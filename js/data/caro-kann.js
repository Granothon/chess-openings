/* Caro-Kann Defence - repertoire for Black. Each move is [SAN, explanation, optional extras]. */
(function () {
  'use strict';
  window.OPENINGS = window.OPENINGS || [];

  var e4c6 = [
    ['e4', "White takes the centre and opens lines for the queen and bishop."],
    ['c6', "The Caro-Kann. Black prepares ...d5, so that after an exchange on d5 a pawn can recapture. Unlike the French (1...e6), the c8-bishop is not locked in."]
  ];

  var start = e4c6.concat([
    ['d4', "White accepts the invitation and builds the classical two-pawn centre."],
    ['d5', "The point of 1...c6: Black attacks e4 at once. White must decide what to do with the e-pawn - and that choice names the variation.",
      { alt: {
        'Nf6': "Too early: 3.e5! chases the knight away and White gains space for free. The whole idea of 1...c6 is to play 2...d5 next.",
        'f6': "This weakens the king and takes the best square from the knight. The whole idea of 1...c6 is to play 2...d5 next." } }]
  ]);

  var advance = start.concat([
    ['e5', "The Advance Variation. White grabs space and takes the f6 square away from Black's knight."]
  ]);

  var advanceBf5 = advance.concat([
    ['Bf5', "The big idea of the Caro-Kann: the bishop gets out BEFORE ...e6 is played. In the French Defence this bishop stays stuck on c8.",
      { alt: {
        'e6': "Playable, but it locks in the c8-bishop: you get a French Defence a move behind. Bring the bishop out first, then play ...e6.",
        'Na6': "The knight is out of play on the edge, and White builds up with c3 and Bd3. Bring the c8-bishop out first.",
        'f6': "This opens lines towards your own king: after 4.Bd3 the check on h5 is already in the air. Attack the pawn chain with ...c5 instead, after the bishop is out.",
        'b6': "Too slow, and the bishop has a better diagonal: it belongs on f5, outside the pawn chain.",
        'Nd7': "The knight blocks the c8-bishop, and White gets a free hand with Bd3. Bishop first!" } }]
  ]);

  var open = start.concat([
    ['Nc3', "The main line. White defends e4 with a developing move."],
    ['dxe4', "Black gives up the centre pawn but gets easy, harmonious development in return.",
      { alt: {
        'Nf6': "White answers 4.e5! and the knight has to move again. You end up in a cramped position with the bishop still at home. Take on e4 first.",
        'Nd7': "This costs a pawn: the knight blocks the queen's protection of d5, so 4.exd5 cxd5 5.Nxd5 wins it. Take on e4 first - ...Nd7 is a good move one move later.",
        'Na6': "The knight does nothing here, and 4.exd5 cxd5 5.Bb5+ gives White a strong initiative. Take on e4 first.",
        'e6': "Now you are in a French Defence with the pawn on c6 instead of c5 and the c8-bishop locked in. Take on e4, and the bishop gets out to f5.",
        'e5': "Too optimistic: after 4.dxe5 White is simply a pawn up. Take on e4 first.",
        'b5': "This weakens the queenside and develops nothing. White is much better after 4.e5 or 4.a3. Take on e4 first." } }],
    ['Nxe4', "The knight is beautifully centralised - so Black's next move decides how to challenge it."]
  ]);

  var exchange = start.concat([
    ['exd5', "White releases the tension at once."],
    ['cxd5', "Recapturing with the c-pawn - the whole point of 1...c6. Black keeps a central pawn on d5 and gets the half-open c-file."]
  ]);

  window.OPENINGS.push({
    id: 'caro-kann',
    name: 'Caro-Kann Defence',
    side: 'b',
    eco: 'B10-B19',
    moves: '1.e4 c6 2.d4 d5',
    tagline: "A rock-solid answer to 1.e4 with a healthy pawn structure.",
    about: "The Caro-Kann is one of the most reliable defences to 1.e4 and a favourite of world champions from Capablanca and Karpov to today's elite. Black challenges the centre with ...d5, supported by the c-pawn, and usually develops the light-squared bishop outside the pawn chain before playing ...e6. The result is a sound position with few weaknesses - perfect for players who like solid structures and good endgames.",
    ideas: [
      "1...c6 and 2...d5: challenge e4 immediately, and recapture on d5 with a pawn.",
      "Develop the c8-bishop to f5 or g4 BEFORE playing ...e6 - this is what makes the Caro-Kann better than a French.",
      "Against the Advance (3.e5), attack the pawn chain at its base with ...c5.",
      "After ...dxe4 Black has a slightly smaller centre but no weaknesses - aim for ...c5 or ...e5 later.",
      "Know the traps: the bishop on f5/g6 can be hunted by h4-h5 and g4, and knight sacrifices on e6 and f7 are common in the 4...Nd7 lines.",
      "Endgames are usually pleasant for Black thanks to the healthy pawn structure."
    ],
    lines: [
      {
        id: 'ck-advance-short',
        name: 'Advance: Short System',
        key: '3.e5 Bf5 4.Nf3',
        eco: 'B12',
        summary: "The most popular way to play the Advance at master level. White develops quietly with Nf3 and Be2 and relies on the space advantage. Black gets the bishop out to f5, plays ...e6 and then hits the centre with ...c5.",
        plans: [
          "Black: ...c5 is the key break. Knights go to e7 and c6 (or f5), and the queenside is where your play is.",
          "White: use the space - c4 to open the centre, or a kingside expansion with Nh4 and f4.",
          "Compare with the French: the structure is the same, but your \"bad\" bishop is already outside the chain."
        ],
        moves: advanceBf5.concat([
          ['Nf3', "The Short System: quiet development. White simply aims to prove that the extra space matters."],
          ['e6', "Now the pawn chain is set, with the bishop outside it.",
      { alt: {
        'Qd7': "The queen takes a square the other pieces need, and nothing is developed. Close the chain with 4...e6 and follow up with ...c5.",
        'Qa5': "The check only helps White: 5.c3 supports the centre with gain of time. Play 4...e6 and then ...c5." } }],
          ['Be2', "Modest but flexible; White castles next."],
          ['c5', "The thematic break: attack the base of the pawn chain at d4."],
          ['Be3', "Supporting d4 and tempting Black to release the tension."],
          ['cxd4', "Black opens the c-file and gets the c5 and c6 squares for the pieces."],
          ['Nxd4', "The knight recaptures and attacks the f5-bishop."],
          ['Ne7', "Now if White takes on f5, the knight recaptures and lands on a great square."],
          ['O-O', "White castles."],
          ['Nbc6', "Challenging the strong d4-knight."],
          ['Bb5', "Pinning the knight and fighting for the d4 and e5 squares."],
          ['a6', "Putting the question to the bishop."],
          ['Bxc6+', "White gives up the bishop pair to damage Black's structure."],
          ['bxc6', "Recapturing towards the centre: the c6-pawn supports d5 and can advance to c5 later."],
          ['c4', "White hits the centre before Black consolidates. A balanced, fighting middlegame."]
        ])
      },
      {
        id: 'ck-advance-tal',
        name: 'Advance: Tal Variation',
        key: '3.e5 Bf5 4.h4',
        eco: 'B12',
        summary: "An aggressive try with a concrete threat: g4 and h5 to trap the f5-bishop. Black must know the one accurate reply, 4...h5. After that White's h-pawn push has only created weaknesses and Black gets a comfortable French-type position without the bad bishop.",
        plans: [
          "Black: after the bishops come off, play ...Qb6, ...c5 and ...Nc6 with pressure on d4; the knight on g8 goes to e7-f5 (or h6-f5).",
          "White: use the g5 square for a bishop or knight and try c4 to open the game.",
          "The one move to remember: 4...h5! (4...e6?? 5.g4 loses the bishop)."
        ],
        moves: advanceBf5.concat([
          ['h4', "The Tal Variation. A sneaky move with a real threat: g2-g4 followed by h4-h5 would trap the bishop."],
          ['h5', "The most reliable answer: it stops g4 for good and keeps the bishop safe.",
            { alt: { 'e6': "A classic blunder here: after 5.g4! Be4 6.f3 Bg6 7.h5 the bishop is trapped. Always answer 4.h4 with 4...h5 (or 4...h6)." } }],
          ['Bd3', "White offers to trade Black's active bishop."],
          ['Bxd3', "Fine for Black: the bishop has done its job by getting outside the pawn chain."],
          ['Qxd3', "The queen recaptures."],
          ['e6', "The solid chain. Black's remaining bishop is the good one."],
          ['Bg5', "Using the g5 square that ...h5 has weakened."],
          ['Qb6', "Sidestepping the pin with tempo on b2."],
          ['Nd2', "Developing. (Taking on b2 now would only open lines for White's rooks.)"],
          ['c5', "And here comes the standard break against d4. Black has a good French: the problem bishop is gone."]
        ])
      },
      {
        id: 'ck-advance-c5',
        name: 'Advance: Botvinnik-Carls (3...c5)',
        key: '3.e5 c5',
        eco: 'B12',
        summary: "A simpler, increasingly popular alternative to 3...Bf5. Black attacks d4 immediately, sacrificing a pawn for a move or two. There is much less theory to learn, and the plans are easy: win the pawn back, then pressure e5.",
        plans: [
          "Black: ...Nc6, ...Nge7-g6 and ...Qc7 gang up on the e5-pawn; ...f6 is the break that frees your game.",
          "White: keep e5 protected (Bf4, Re1, Qe2) and aim the pieces at Black's kingside.",
          "The c8-bishop is still inside the chain here - develop it via d7, or free it with ...f6."
        ],
        moves: advance.concat([
          ['c5', "The Botvinnik-Carls Variation: Black strikes at d4 immediately, without developing the bishop first. A simple, modern choice."],
          ['dxc5', "The critical test - White takes the pawn and dares Black to win it back."],
          ['e6', "Opening the f8-bishop to recapture on c5."],
          ['Nf3', "White develops rather than trying to hold the pawn."],
          ['Bxc5', "Material is level again, and Black's bishop is active."],
          ['Bd3', "The bishop takes aim at the kingside."],
          ['Nc6', "Pressure on e5."],
          ['O-O', "White castles."],
          ['Nge7', "The f6 square is not available, so the knight goes via e7 - heading for g6 to attack e5."],
          ['Bf4', "Overprotecting the e5-pawn."],
          ['Ng6', "Hitting the bishop and the e5-pawn."],
          ['Bg3', "The bishop keeps guarding e5."],
          ['O-O', "Black has a French-style structure with pressure on e5. Next come ...f6 or ...Bd7 and ...Rc8."]
        ])
      },
      {
        id: 'ck-classical',
        name: 'Classical Variation (4...Bf5)',
        key: '3.Nc3 dxe4 4.Nxe4 Bf5',
        eco: 'B18-B19',
        summary: "The traditional main line of the whole opening. Black develops the bishop with tempo; White chases it with the h-pawn to gain space on the kingside. The resulting position has been tested in thousands of master games and remains completely sound for Black.",
        plans: [
          "Black: ...Ngf6, ...Be7, castle (kingside is normal, queenside is possible) and break with ...c5.",
          "White: more space and the h5-pawn cramping Black's kingside; Ne5 and Qe2 are typical, with ideas of g4-g5.",
          "In the endgame the h5-pawn can become a weakness - trades generally favour Black."
        ],
        moves: open.concat([
          ['Bf5', "The Classical Variation. The bishop develops with tempo by attacking the knight."],
          ['Ng3', "The knight retreats with tempo in return."],
          ['Bg6', "The bishop is safe here and still controls the important b1-h7 diagonal."],
          ['h4', "White uses the bishop as a target: h4-h5 is threatened, trapping it."],
          ['h6', "Making a retreat square on h7."],
          ['Nf3', "Development, with Ne5 in mind."],
          ['Nd7', "Preventing Ne5, which would hit the g6-bishop with gain of time."],
          ['h5', "Gaining space and fixing Black's kingside pawns."],
          ['Bh7', "The only square, but a safe one."],
          ['Bd3', "Trading off Black's well-placed bishop."],
          ['Bxd3', "Black is happy to exchange: fewer pieces means less danger from White's space advantage."],
          ['Qxd3', "The queen recaptures on a good central square."],
          ['e6', "The solid Caro-Kann pawn triangle."],
          ['Bd2', "Preparing to castle queenside."],
          ['Ngf6', "The last minor piece comes out."],
          ['O-O-O', "White's king goes to the queenside, leaving the kingside pawns free to advance."],
          ['Be7', "The classic tabiya. White has more space; Black has no weaknesses and will castle and break with ...c5."]
        ])
      },
      {
        id: 'ck-karpov',
        name: 'Karpov Variation (4...Nd7)',
        key: '3.Nc3 dxe4 4.Nxe4 Nd7',
        eco: 'B17',
        summary: "Anatoly Karpov's favourite. Black prepares ...Ngf6 so that a trade on f6 never damages the pawn structure. It is extremely solid, but you must know two famous traps around the e6 and f7 squares - they are built into the explanations below.",
        plans: [
          "Black: ...Nf6 with tempo on the queen, castle, then ...c5 or ...b6 and ...Bb7. A slightly passive but very sturdy position.",
          "White: a small space advantage and the bishop pair in some lines; kingside play with Qh4 and Bg5.",
          "Traps: 5.Ng5 h6?? 6.Ne6!, and 7...h6? 8.Nxe6! - the sacrifice Deep Blue used to beat Kasparov in 1997."
        ],
        moves: open.concat([
          ['Nd7', "The Karpov Variation. Black prepares ...Ngf6 so that a trade on f6 can be answered by recapturing with a knight - no doubled pawns."],
          ['Ng5', "A strange-looking but dangerous move: the knight eyes e6 and f7."],
          ['Ngf6', "Calm development is correct. Careful: 5...h6?? loses to 6.Ne6!",
            { alt: { 'h6': "This natural move loses at once: 6.Ne6! attacks the queen, and 6...fxe6 runs into 7.Qh5+ g6 8.Qxg6 mate." } }],
          ['Bd3', "The bishop joins the attack, supporting sacrifices on f7 and e6."],
          ['e6', "Solid: the f8-bishop is opened and the e6 and f7 squares get extra protection."],
          ['N1f3', "The second knight comes to f3 - the first one stays on its aggressive post."],
          ['Bd6', "Development first. The tempting 7...h6? runs into 8.Nxe6! - the sacrifice Deep Blue used to beat Kasparov in 1997.",
            { alt: { 'h6': "Too early! 8.Nxe6! fxe6 9.Bg6+ Ke7 leaves the black king stranded in the centre - this is how Deep Blue beat Kasparov in 1997." } }],
          ['Qe2', "Lining up on the e-file and renewing the threat of a sacrifice on e6."],
          ['h6', "Now it is safe: Black's pieces are developed, so after a sacrifice on e6 the king can slip away via e7 and f8. The knight must retreat."],
          ['Ne4', "The knight returns to the centre."],
          ['Nxe4', "Black trades a pair of knights to ease the position."],
          ['Qxe4', "A typical Karpov position. Black will play ...Nf6 with tempo, castle and aim for ...c5. Solid and sound."]
        ])
      },
      {
        id: 'ck-tartakower',
        name: 'Tartakower Variation (4...Nf6)',
        key: '3.Nc3 dxe4 4.Nxe4 Nf6 5.Nxf6+ exf6',
        eco: 'B15',
        summary: "Very fashionable today and one of the easiest Caro-Kann lines to play. Black accepts doubled f-pawns in return for open lines: both bishops develop freely, the rook gets the e-file and the king is extremely safe behind the extra f-pawn.",
        plans: [
          "Black: ...Bd6, ...O-O, ...Re8, then ...Nd7-f8 and ...Be6. The h-pawn often runs to h4 to cramp White.",
          "White: a queenside pawn majority (four against three) that matters in an endgame - so Black should keep pieces on.",
          "Avoid mass exchanges: the pure pawn endgame is the one thing that favours White."
        ],
        moves: open.concat([
          ['Nf6', "Black challenges the e4-knight straight away."],
          ['Nxf6+', "The critical test: White damages Black's pawn structure."],
          ['exf6', "The Tartakower Variation. The doubled pawns give Black open lines for both bishops, the e-file for the rook and a very safe king."],
          ['c3', "Supporting d4 and opening c2 for the queen."],
          ['Bd6', "The bishop takes its best diagonal, pointing at h2."],
          ['Bd3', "White's bishop does the same, pointing at h7."],
          ['O-O', "Black castles into the solid kingside."],
          ['Qc2', "Queen and bishop line up against h7."],
          ['Re8+', "An important check before dealing with h7: White's knight is forced to the passive e2 square."],
          ['Ne2', "The knight blocks the check."],
          ['h5', "The modern solution: the pawn simply steps out of the attack - and it may keep running to h4 to cramp White's kingside."],
          ['Be3', "White develops and prepares to castle queenside."],
          ['Nd7', "The knight heads for f8, where it covers the whole kingside. Black is very solid."]
        ])
      },
      {
        id: 'ck-exchange',
        name: 'Exchange Variation',
        key: '3.exd5 cxd5 4.Bd3',
        eco: 'B13',
        summary: "White trades on d5 and sets up with Bd3, c3 and Bf4 - the same structure as a London System. The position looks symmetrical but isn't: Black has the half-open c-file and a queenside minority attack, White has the e-file and the e5 square.",
        plans: [
          "Black: the minority attack - ...Rab8 and ...b5-b4 to create a weak pawn on c3.",
          "White: Rae1, Ne5 and kingside pressure.",
          "Get the bishop out to g4 before playing ...e6, and meet Qb3 with ...Qd7."
        ],
        moves: exchange.concat([
          ['Bd3', "The Exchange Variation proper. The bishop takes the best square and stops ...Bf5."],
          ['Nc6', "Attacking d4."],
          ['c3', "Solidly supporting the pawn."],
          ['Nf6', "Natural development."],
          ['Bf4', "The bishop takes the h2-b8 diagonal. White's set-up is now a London System."],
          ['Bg4', "Developing the bishop actively before playing ...e6."],
          ['Qb3', "Hitting b7 and d5 now that the bishop has left c8."],
          ['Qd7', "Covers b7 and keeps everything protected."],
          ['Nd2', "Developing without walking into the pin."],
          ['e6', "The structure is complete, with the bishop outside it."],
          ['Ngf3', "The knight comes out, heading for e5."],
          ['Bxf3', "Black gives up the bishop so that the knight never lands on e5 with tempo."],
          ['Nxf3', "White has the bishop pair for a moment."],
          ['Bd6', "Offering to trade White's best minor piece."],
          ['Bxd6', "White can't keep the bishop without losing time."],
          ['Qxd6', "The queen recaptures on a good square."],
          ['O-O', "White castles."],
          ['O-O', "A level position with clear plans: Black plays the minority attack with ...b5-b4, White uses the e-file and e5."]
        ])
      },
      {
        id: 'ck-panov',
        name: 'Panov-Botvinnik Attack',
        key: '3.exd5 cxd5 4.c4',
        eco: 'B13-B14',
        summary: "White's most active try after the exchange on d5: c4 attacks the centre at once and leads to an isolated queen's pawn (IQP) position. White gets open lines and attacking chances, Black gets a perfect blockade on d5 and good endgame prospects.",
        plans: [
          "Black: blockade d5 with a knight, trade pieces, and pressure the d4-pawn with ...Bf6 and ...Nde7 or ...Qd6.",
          "White: attack before the pieces come off - Be4, Qd3, Bc2 with threats against h7, or Ne5.",
          "IQP rule of thumb: the side with the isolated pawn wants a middlegame, the other side wants an endgame."
        ],
        moves: exchange.concat([
          ['c4', "The Panov-Botvinnik Attack. White attacks d5 and is happy to accept an isolated d-pawn in return for active pieces."],
          ['Nf6', "Defend d5 with a piece and develop."],
          ['Nc3', "More pressure on d5."],
          ['e6', "The solid choice: d5 is supported and the f8-bishop is free."],
          ['Nf3', "Development."],
          ['Be7', "Preparing to castle."],
          ['cxd5', "White accepts the isolated pawn."],
          ['Nxd5', "Recapturing with the knight: Black gets a perfect blockading square in front of the isolated pawn."],
          ['Bd3', "The bishop points at h7."],
          ['Nc6', "Pressure on d4."],
          ['O-O', "White castles."],
          ['O-O', "Black castles."],
          ['Re1', "The rook takes the open file and supports Ne5 or Be4."],
          ['Bf6', "Pressure on d4. White attacks on the kingside with active pieces; Black blockades d5 and aims for exchanges."]
        ])
      },
      {
        id: 'ck-fantasy',
        name: 'Fantasy Variation (3.f3)',
        key: '3.f3 dxe4 4.fxe4 e5',
        eco: 'B12',
        summary: "White supports e4 with the f-pawn, hoping to keep a full pawn centre. It is tricky and popular at club level, but the move weakens White's king. Black's best reaction is immediate and concrete: take on e4 and strike back with ...e5!",
        plans: [
          "Black: ...Bg4, ...Nd7, ...Ngf6, ...Bd6 - natural development around the e5-pawn.",
          "White: use the half-open f-file and the bishop on c4 against f7.",
          "The trap for White: 5.dxe5?? Qh4+ wins on the spot."
        ],
        moves: start.concat([
          ['f3', "The Fantasy Variation. White supports e4 with a pawn, hoping to keep a full centre - but the move weakens the king and takes f3 from the knight."],
          ['dxe4', "Black takes, to open the position while White's king is draughty."],
          ['fxe4', "White has the centre, but the e1-h4 diagonal is wide open."],
          ['e5', "The key counter! Black strikes at once, using the weak diagonal: the pawn can't be taken."],
          ['Nf3', "The only good move. 5.dxe5?? loses to 5...Qh4+.",
            { alt: { 'dxe5': "This loses: 5...Qh4+! and after 6.g3 Qxe4+ Black wins the rook on h1, while 6.Ke2 Qxe4+ is no better." } }],
          ['Bg4', "Pinning the knight that defends d4 and attacks e5."],
          ['Bc4', "Development with a threat against f7."],
          ['Nd7', "Covering e5 and preparing ...Ngf6."],
          ['O-O', "White castles onto the half-open f-file."],
          ['Ngf6', "Black develops and attacks e4."],
          ['c3', "Supporting d4."],
          ['Bd6', "Black has completed development and holds e5 firmly. Chances are level."]
        ])
      },
      {
        id: 'ck-two-knights',
        name: 'Two Knights Variation',
        key: '2.Nc3 d5 3.Nf3 Bg4',
        eco: 'B11',
        summary: "White develops both knights before touching the d-pawn. The usual ...Bf5 plan doesn't work well here, so Black pins the knight with ...Bg4 and is ready to give up the bishop pair for a rock-solid structure with pawns on light squares.",
        plans: [
          "Black: after ...Bxf3, put the pawns on light squares (e6, d5, c6), then ...Nf6, ...Bb4 or ...Be7, and close the centre with ...d4 when possible.",
          "White: the bishop pair and kingside space (g3, Bg2, or g4).",
          "Remember: against the Two Knights the bishop goes to g4, not f5."
        ],
        moves: e4c6.concat([
          ['Nc3', "White develops a knight first and keeps the d-pawn back for now."],
          ['d5', "Black carries on with the usual plan."],
          ['Nf3', "The Two Knights Variation. Rapid development - and a little trap: the usual ...Bf5 plan doesn't work well here."],
          ['Bg4', "The right square. After 3...dxe4 4.Nxe4 Bf5?! 5.Ng3 Bg6 6.h4 h6 7.Ne5! White gains too much time.",
      { alt: {
        'd4': "The pawn goes too far: 4.Ne2 and later c3 breaks up your centre while your pieces are still at home. Develop the bishop to g4." } }],
          ['h3', "Putting the question to the bishop."],
          ['Bxf3', "Black gives up the bishop pair but keeps a rock-solid structure. (4...Bh5 is risky: 5.exd5 cxd5 6.Bb5+ Nc6 7.g4.)"],
          ['Qxf3', "The queen recaptures; White has the two bishops."],
          ['e6', "The light-squared bishop is gone, so Black puts the pawns on light squares - a perfect fit."],
          ['d3', "A restrained set-up, keeping the position closed for the moment."],
          ['Nf6', "Development with pressure on e4."],
          ['g3', "The bishop will go to g2."],
          ['Bb4', "Pinning the knight and preparing to gain space in the centre."],
          ['Bd2', "Breaking the pin."],
          ['d4', "Black gains space with tempo on the knight."],
          ['Nb1', "The knight has to go all the way back."],
          ['Bxd2+', "Trading off White's good bishop."],
          ['Nxd2', "The knight recaptures."],
          ['e5', "Black has built a broad centre on dark squares. White's remaining bishop is blocked by its own e4-pawn; chances are equal."]
        ])
      }
    ]
  });
})();
