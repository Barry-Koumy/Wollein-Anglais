import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 56,
  title: "Adding information to noun phrases (1): apposition",
  summary: { en: "Add information to noun phrases with apposition: a noun phrase next to another that describes it (Paris, the capital of France)." },
  lesson: [
    {
      title: "Apposition",
      en: "Apposition means placing a noun phrase next to another noun phrase that refers to the same person or thing. The second phrase gives extra information, like a non-defining relative clause without who/which + be.",
      examples: [
        { en: "Marie Curie, the Polish-French scientist, won two Nobel Prizes. (= who was the Polish-French scientist)" },
        { en: "Our neighbour, a retired doctor, gave us some advice." },
        { en: "The capital of Norway, Oslo, is surrounded by forests." },
        { en: "In news reports, the appositive often comes first, without the: Award-winning novelist Jane Smith has died. / Former Prime Minister Tom Brown…" },
      ],
    },
    {
      title: "Restrictive and non-restrictive apposition",
      en: "Non-restrictive apposition uses commas (or dashes, colons, brackets). Restrictive apposition (no commas) identifies which one we mean.",
      table: [
        ["Non-restrictive (extra info)", "Restrictive (identifies)"],
        ["My brother, Tom, lives in Leeds. (I have one brother.)", "My brother Tom lives in Leeds. (I have more than one brother.)"],
        ["The poet, Keats, died young.", "The poet Keats died young."],
      ],
      examples: [
        { en: "We can introduce apposition with namely, that is (to say), in other words, such as, including: Two players, namely Silva and Ruiz, were injured." },
        { en: "Dashes and colons give emphasis: There is one thing he loves — money." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable noun phrase in apposition (the, a or no article as needed)." },
      items: [
        { prompt: "Mount Everest, ___ highest mountain in the world, is in Nepal.", blanks: [["the"]] },
        { prompt: "My best friend, ___ talented musician, plays in a band.", blanks: [["a"]] },
        { prompt: "Lisbon, ___ capital of Portugal, is a beautiful city.", blanks: [["the"]] },
        { prompt: "___ award-winning actor Ben Fox has announced his retirement. (news style, no article)", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Two countries, ___ Spain and Portugal, share the Iberian Peninsula.", blanks: [["namely"]] },
        { prompt: "Our teacher, ___ former professional footballer, is very fit.", blanks: [["a"]] },
        { prompt: "She has one passion in life: ___. (music)", blanks: [["music"]] },
        { prompt: "Charles Dickens, ___ author of “Oliver Twist”, was born in 1812.", blanks: [["the"]] },
        { prompt: "My cousin ___ lives in Rome. (I have several cousins; it’s Maria)", blanks: [["Maria"]] },
        { prompt: "The meeting will be held on Monday, ___ 3 May.", blanks: [["–", "-", "0", "x", "on"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Sydney, ___ largest city in Australia, is not the capital.", options: ["a", "the", "–", "one"], answer: 1 },
        { prompt: "Tim Cook, ___ CEO of Apple, gave a speech.", options: ["a", "the", "–", "an"], answer: 1 },
        { prompt: "My uncle, ___ engineer, helped me fix it.", options: ["the", "an", "–", "a"], answer: 1 },
        { prompt: "___ famous chef Anna Rossi has opened a new restaurant.", options: ["A", "–", "An", "One"], answer: 1 },
        { prompt: "Three students — ___ Ali, Ben and Clara — won prizes.", options: ["that", "namely", "such", "as"], answer: 1 },
        { prompt: "My sister ___ is the oldest. (I have three sisters; Kate)", options: [", Kate,", "Kate", "the Kate", "Kate is"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Shakespeare, a author of Hamlet, was born in Stratford.", answers: ["Shakespeare, the author of Hamlet, was born in Stratford."] },
        { prompt: "Rome capital of Italy is very old.", answers: ["Rome, the capital of Italy, is very old."] },
        { prompt: "My only brother Paul is a nurse. (I have one brother)", answers: ["My only brother, Paul, is a nurse."] },
        { prompt: "The scientist, who a Nobel winner, gave a lecture.", answers: ["The scientist, a Nobel winner, gave a lecture."] },
        { prompt: "She plays two instruments, namely, the piano and violin are her favourites.", answers: ["She plays two instruments, namely the piano and the violin."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using apposition instead of a relative clause." },
      items: [
        { prompt: "Our neighbour, who is a retired pilot, has a small plane.", answers: ["Our neighbour, a retired pilot, has a small plane."] },
        { prompt: "Venice, which is a city built on water, attracts millions of tourists.", answers: ["Venice, a city built on water, attracts millions of tourists."] },
        { prompt: "Mr Brown, who is the head teacher, made a speech.", answers: ["Mr Brown, the head teacher, made a speech."] },
        { prompt: "Lake Baikal, which is the deepest lake in the world, is in Russia.", answers: ["Lake Baikal, the deepest lake in the world, is in Russia."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Madrid,", "the", "capital", "of Spain,", "is lively."] },
        { words: ["My", "friend,", "a", "doctor,", "helped me."] },
        { words: ["Famous", "singer", "Lola", "Diaz", "has died."] },
        { words: ["There’s", "one", "thing", "I hate:", "lies."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Neil Armstrong,", "the first man on the Moon, was born in Ohio."],
        ["Our new manager,", "a woman with twenty years’ experience, starts on Monday."],
        ["The Amazon,", "the largest rainforest on Earth, is under threat."],
        ["Two members,", "namely Kim and Raj, voted against."],
        ["There’s only one thing I want", "— a good night’s sleep."],
      ],
    },
  ],
})
