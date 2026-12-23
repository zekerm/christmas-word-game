// =====================================================================
//  EDIT ME — all the words, clues, hints and messages live in this file.
//  Letters can be upper or lower case; spaces are ignored in answers.
// =====================================================================
window.CONTENT = {
  her: "Kenna",
  me: "Zeke",

  // The welcome screen: sets up the story.
  intro: {
    kicker: "🎄 Merry Christmas 🎁",
    title: "A Word Game Made Just For Kenna",
    story: [
      "Solve each round to redeem your prize!",
    ],
    button: "Begin",
  },

  // ROUND 1 — word search. Words hide across, down, diagonally and backwards.
  // The letters left over once every word is found spell `message`,
  // which is the clue for the final round.
  wordSearch: {
    words: [
      "BEACH", "OCEAN", "MOUNTAINS", "PAWS", "BEAR", "SEAL", "BOOTY", "BEAN", "DIP",
      "NOOK", "TREE", "GOAT", "SURF", "SUNSET", "SNACKS", "TURTLE",
    ],
    message: "ABLE TO BE HEARD",
  },

  // ROUND 2 — letter grid. Drag across touching tiles to make words.
  // She has to find `goal` words AND the secret word before time runs out.
  letters: {
    seconds: 150,
    goal: 12,
    secretWord: "HABIBI",
    // Words the built-in dictionary doesn't know but should count:
    extraWords: ["HABIBI", "FUTBOL", "BOOTY"],
    tiles: "UDE", // letters she earns for the finale
    // Long-word bonuses: a word this long (or longer) pauses the game and she
    // picks a prize. Each prize can only be won once. Longer words use the
    // bigger tier first.
    bonus: [
      { minLength: 4, prizes: ["Zeke gives you a massage", "Zeke makes you breakfast in bed", "Zeke tackles you"] },
      { minLength: 5, prizes: ["Zeke has to do 5 naked push-ups", "Zeke has to allow midnight footsie"] },
    ],
  },

  // Habibi the cat (a very large, very unimpressed Maine Coon).
  cat: {
    name: "Habibi",
    fur: "#c4935f",     // main fur color
    stripes: "#80552f", // tabby stripe color (set the same as fur for no stripes)
    ruff: "#e2c49a",    // chest, mane and muzzle fluff
    eyes: "#c8c23a",
    couch: "#4f7a8a",   // the couch she's destroying
  },

  // ROUND 3 — crossword. The layout is built automatically from these.
  crossword: {
    entries: [
      { answer: "BACKGAMMON", clue: "Our late-night board game rivalry" },
      { answer: "THE GREAT ALONE", clue: "Kristin Hannah novel about a family that heads north to Alaska" },
      { answer: "FUTBOL", clue: "The beautiful game, the way some people say it" },
      { answer: "FOOTBALL", clue: "What's on TV every fall weekend" },
      { answer: "ALASKA", clue: "The Last Frontier" },
      { answer: "CHRISTMAS", clue: "Today, obviously" },
      { answer: "ZEKE", clue: "The guy holding all the hints" },
      { answer: "KENNA", clue: "The best word-gamer I know" },
    ],
    tiles: "LIAB", // circled letters she earns for the finale
  },

  // FINALE — she unscrambles every tile she earned (round 2 + round 3 tiles
  // must use exactly the letters of `answer`). The clue is round 1's message.
  finale: {
    answer: "AUDIBLE",
  },

  // The big reveal.
  reveal: {
    headline: "Listen All You Like.",
    button: "Redeem Your Year of Audible",
    // Shown above Bibi on the final screen.
    note: "Merry Christmas, Kenna. Thanks for being my favorite person to play with. Love, Zeke",
    claimCode: "", // ADD ON CHRISTMAS: paste the Audible code between the quotes
    redeemUrl: "https://www.audible.com/ep/redeemgift",
  },

  // Each hint costs one of these (in random order), and needs Zeke's code.
  hintPrices: [
    "A massage for Zeke",
    "Buy Zeke ice cream",
    "Breakfast in bed for Zeke",
    "10 push-ups, right now",
    "Say your favorite thing about Zeke, out loud",
    "Tell Zeke who the best purple college team is",
  ],

  // Zeke types these, in order: the 1st hint takes the 1st code, and so on.
  // Keep this list on your phone. Codes are 4 digits.
  hintCodes: ["1225", "0410", "7731", "2468", "9051", "3317", "6602", "8184", "5529", "1470"],
};
