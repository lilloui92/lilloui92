const OPENINGS_DB = [
  {
    id: "italian",
    name: "Italian Game",
    eco: "C50",
    side: "w",
    guide: [
      "The Italian Game (1. e4 e5 2. Nf3 Nc6 3. Bc4) is one of chess's oldest and sharpest openings. White rapidly develops the light-squared bishop to c4, aiming directly at Black's vulnerable f7 pawn while clearing the kingside to castle early.",
      "Depending on Black's reply, White can either build a classic pawn center with c3 and d4 (Giuoco Piano), maneuver patiently with d3 and Nbd2 (Giuoco Pianissimo), or sacrifice a wing pawn for rapid attack (Evans Gambit)."
    ],
    variations: [
      { name: "Giuoco Piano (Main Line)", moves: ["e4","e5","Nf3","Nc6","Bc4","Bc5","c3","Nf6","d3","O-O"], note: "Support a future d4 push with c3 and keep your center rock solid." },
      { name: "Evans Gambit", moves: ["e4","e5","Nf3","Nc6","Bc4","Bc5","b4","Bxb4","c3","Ba5","d4","exd4"], note: "Sacrifice the b4 pawn to gain rapid central control and open lines against Black's uncastled king." },
      { name: "Fried Liver Attack Setup", moves: ["e4","e5","Nf3","Nc6","Bc4","Nf6","Ng5","d5","exd5","Na5","Bb5+","c6"], note: "4. Ng5 immediately pressures f7, forcing Black to sacrifice a pawn for active piece play." },
      { name: "Giuoco Pianissimo", moves: ["e4","e5","Nf3","Nc6","Bc4","Bc5","d3","Nf6","O-O","d6","c3","a6"], note: "A slow, positional squeeze favored by modern grandmasters." }
    ]
  },
  {
    id: "ruy-lopez",
    name: "Ruy Lopez (Spanish Game)",
    eco: "C60",
    side: "w",
    guide: [
      "The Ruy Lopez (1. e4 e5 2. Nf3 Nc6 3. Bb5) has been a cornerstone of World Championship chess for over a century. By pinning or threatening the defender of e5, White applies long-term strategic pressure on Black's center.",
      "Black commonly responds with 3...a6 (Morphy Defense) to question the bishop, or 3...Nf6 (Berlin Defense) to enter a solid, technical endgame."
    ],
    variations: [
      { name: "Morphy Defense (Closed)", moves: ["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O","Be7","Re1","b5"], note: "Castle early and defend e4 with Re1 before expanding in the center with c3 and d4." },
      { name: "Berlin Defense", moves: ["e4","e5","Nf3","Nc6","Bb5","Nf6","O-O","Nxe4","d4","Nd6","Bxc6","dxc6"], note: "Strike immediately in the center with d4 to open the e-file while Black's king is still on e8." },
      { name: "Exchange Variation", moves: ["e4","e5","Nf3","Nc6","Bb5","a6","Bxc6","dxc6","O-O","f6","d4","exd4"], note: "Trade on c6 to damage Black's queenside pawn structure and aim for a favorable kingside majority." }
    ]
  },
  {
    id: "sicilian",
    name: "Sicilian Defense",
    eco: "B20",
    side: "b",
    guide: [
      "The Sicilian Defense (1. e4 c5) is Black's highest-scoring reply to 1. e4. Instead of mirroring White's e-pawn, Black fights for the d4 square asymmetrically from the flank.",
      "After White plays Nf3 and d4, Black trades a wing pawn for a central pawn, gaining a half-open c-file for queenside counterplay while White looks for a kingside attack."
    ],
    variations: [
      { name: "Najdorf Variation", moves: ["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","a6","Be3","e5"], note: "6...a6 prevents Nb5/Bb5+ and prepares flexible queenside expansion with ...b5 or central control with ...e5." },
      { name: "Dragon Variation", moves: ["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","g6","Be3","Bg7"], note: "Fianchetto your dark-squared bishop to dominate the h8-a1 diagonal." },
      { name: "Alapin Variation (vs 2. c3)", moves: ["e4","c5","c3","Nf6","e5","Nd5","d4","cxd4","cxd4","d6"], note: "Attack White's e4 pawn immediately with 2...Nf6 to force e5 and undermine White's center." },
      { name: "Taimanov Variation", moves: ["e4","c5","Nf3","e6","d4","cxd4","Nxd4","Nc6","Nc3","Qc7"], note: "Keep your dark-squared bishop flexible while controlling e5 with ...Qc7." }
    ]
  },
  {
    id: "queens-gambit",
    name: "Queen's Gambit",
    eco: "D06",
    side: "w",
    guide: [
      "The Queen's Gambit (1. d4 d5 2. c4) challenges Black's central d5 pawn right away. It is not a true gambit because Black cannot safely hold onto the c4 pawn if captured.",
      "White aims to establish central dominance, develop pieces harmoniously toward the center, and pressure Black's queenside along the open c-file."
    ],
    variations: [
      { name: "Queen's Gambit Declined", moves: ["d4","d5","c4","e6","Nc3","Nf6","Bg5","Be7","e3","O-O"], note: "Pin the f6 knight with Bg5 to increase pressure on Black's d5 defender." },
      { name: "Queen's Gambit Accepted", moves: ["d4","d5","c4","dxc4","Nf3","Nf6","e3","e6","Bxc4","c5"], note: "Play Nf3 first to prevent ...e5, then smoothly recapture the c4 pawn with your bishop." },
      { name: "Slav Defense (Main Line)", moves: ["d4","d5","c4","c6","Nf3","Nf6","Nc3","dxc4","a4","Bf5"], note: "4. a4 stops Black from clinging to the extra pawn with ...b5." }
    ]
  },
  {
    id: "london",
    name: "London System",
    eco: "D02",
    side: "w",
    guide: [
      "The London System (1. d4 d5 2. Nf3 Nf6 3. Bf4) is famous for its reliability and low memorization burden. White builds a rock-solid pyramid of pawns on c3, d4, and e3 while activating the dark-squared bishop outside the pawn chain.",
      "Once safely castled, White often plants a knight on e5 and launches a dangerous kingside attack."
    ],
    variations: [
      { name: "Classical London Setup", moves: ["d4","d5","Nf3","Nf6","Bf4","e6","e3","c5","c3","Nc6","Nbd2","Bd6"], note: "Reinforce d4 with c3 and e3 so your center remains unbreakable." },
      { name: "Jobava London Attack", moves: ["d4","d5","Nc3","Nf6","Bf4","c5","e3","a6","Nf3","Nc6"], note: "Combine Nc3 and Bf4 to create aggressive tactical threats on b5 and c7." }
    ]
  },
  {
    id: "caro-kann",
    name: "Caro-Kann Defense",
    eco: "B10",
    side: "b",
    guide: [
      "The Caro-Kann Defense (1. e4 c6 2. d4 d5) gives Black an ultra-solid pawn structure without trapping the light-squared bishop behind the e6 pawn.",
      "Black challenges White's center cleanly and enjoys superior endgame pawn structure in almost every main line."
    ],
    variations: [
      { name: "Classical Variation", moves: ["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Bf5","Ng3","Bg6"], note: "Develop your bishop to f5 with tempo before closing the diagonal with ...e6." },
      { name: "Advance Variation", moves: ["e4","c6","d4","d5","e5","Bf5","Nf3","e6","Be2","c5"], note: "Get the bishop out to f5 first, then undermine White's e5 chain with ...c5." }
    ]
  },
  {
    id: "french",
    name: "French Defense",
    eco: "C00",
    side: "b",
    guide: [
      "The French Defense (1. e4 e6 2. d4 d5) immediately counterattacks White's e4 pawn while creating a resilient dark-squared pawn chain.",
      "Black typically attacks the base of White's pawn chain with ...c5 and ...Nc6 while White tries to use space advantage on the kingside."
    ],
    variations: [
      { name: "Winawer Variation", moves: ["e4","e6","d4","d5","Nc3","Bb4","e5","c5","a3","Bxc3+"], note: "Pin the c3 knight and immediately strike White's center with ...c5." },
      { name: "Advance Variation", moves: ["e4","e6","d4","d5","e5","c5","c3","Nc6","Nf3","Qb6"], note: "Pile pressure onto White's d4 pawn with ...c5, ...Nc6, and ...Qb6." }
    ]
  },
  {
    id: "kings-indian",
    name: "King's Indian Defense",
    eco: "E60",
    side: "b",
    guide: [
      "The King's Indian Defense (1. d4 Nf6 2. c4 g6) is a hypermodern weapon where Black allows White to build a broad pawn center, only to strike back later with ...e5 or ...c5.",
      "It leads to thrilling opposite-flank races where White attacks on the queenside while Black launches an all-out king hunt."
    ],
    variations: [
      { name: "Classical Mar del Plata", moves: ["d4","Nf6","c4","g6","Nc3","Bg7","e4","d6","Nf3","O-O","Be2","e5"], note: "Castle kingside quickly and strike the center with ...e5." },
      { name: "Sämisch Variation Setup", moves: ["d4","Nf6","c4","g6","Nc3","Bg7","e4","d6","f3","O-O","Be3","c5"], note: "Against White's f3 setup, undermine the center dynamically with ...c5." }
    ]
  }
];
