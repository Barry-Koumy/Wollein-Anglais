import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 46,
  title: "Have something done",
  summary: { en: "Use have something done (or get something done) when someone else does a job for us, and for unpleasant things that happen to us." },
  lesson: [
    {
      title: "Have something done",
      en: "Have + object + past participle means we arrange for somebody else to do something for us, often a service we pay for. Get something done means the same and is more informal.",
      table: [
        ["Structure", "Example"],
        ["have + object + past participle", "I had my hair cut yesterday."],
        ["get + object + past participle", "We’re getting the kitchen painted."],
        ["question", "Where do you have your car serviced?"],
      ],
      examples: [
        { en: "Compare: I cut my hair. (I did it myself.) / I had my hair cut. (Someone did it for me.)" },
        { en: "How often do you have your eyes tested?" },
        { en: "We need to get the roof repaired." },
      ],
    },
    {
      title: "Have something done = something bad happened",
      en: "Have something done can also be used when something happens to somebody or their belongings, usually something unpleasant.",
      examples: [
        { en: "She had her phone stolen on the bus." },
        { en: "He had his nose broken in a fight." },
        { en: "We had our flight cancelled." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with have/get something done in the correct form." },
      items: [
        { prompt: "I ___ my car ___ (service) last week.", blanks: [["had", "got"], ["serviced"]] },
        { prompt: "We’re ___ a new kitchen ___ (fit) next month.", blanks: [["having", "getting"], ["fitted"]] },
        { prompt: "Where do you ___ your hair ___ (cut)?", blanks: [["have", "get"], ["cut"]] },
        { prompt: "She ___ her bag ___ (steal) at the station.", blanks: [["had"], ["stolen"]] },
        { prompt: "You should ___ your eyes ___ (test).", blanks: [["have", "get"], ["tested"]] },
        { prompt: "I need to ___ this jacket ___ (clean).", blanks: [["have", "get"], ["cleaned"]] },
        { prompt: "They ___ their house ___ (paint) at the moment.", blanks: [["are having", "are getting"], ["painted"]] },
        { prompt: "He ___ his passport ___ (renew) yesterday.", blanks: [["had", "got"], ["renewed"]] },
        { prompt: "Have you ever ___ your photo ___ (take) by a professional?", blanks: [["had"], ["taken"]] },
        { prompt: "We ___ our windows ___ (break) by vandals.", blanks: [["had"], ["broken"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ my teeth checked twice a year.", options: ["am", "have", "do", "make"], answer: 1 },
        { prompt: "She’s going to have her ears ___.", options: ["pierce", "pierced", "piercing", "to pierce"], answer: 1 },
        { prompt: "We had our car ___ while we were on holiday.", options: ["steal", "stolen", "stole", "to steal"], answer: 1 },
        { prompt: "Where did you ___ your nails done?", options: ["make", "get", "do", "be"], answer: 1 },
        { prompt: "I didn’t repair the roof myself. I ___.", options: ["had repaired it", "had it repaired", "repaired it had", "it had repaired"], answer: 1 },
        { prompt: "He’s ___ his house rebuilt after the fire.", options: ["having to", "having", "had to", "making"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I had cut my hair at the hairdresser’s.", answers: ["I had my hair cut at the hairdresser’s."] },
        { prompt: "We are having painted the house.", answers: ["We are having the house painted."] },
        { prompt: "She had her purse steal.", answers: ["She had her purse stolen."] },
        { prompt: "Where do you get repaired your shoes?", answers: ["Where do you get your shoes repaired?"] },
        { prompt: "I must have my car to wash.", answers: ["I must have my car washed."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using have something done." },
      items: [
        { prompt: "A mechanic repaired my car.", answers: ["I had my car repaired."] },
        { prompt: "Someone stole his wallet.", answers: ["He had his wallet stolen."] },
        { prompt: "A photographer will take our wedding photos.", answers: ["We will have our wedding photos taken."] },
        { prompt: "A painter is painting our flat.", answers: ["We are having our flat painted.", "We’re having our flat painted."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "had", "my hair", "cut", "yesterday."] },
        { words: ["We’re", "getting", "the roof", "fixed."] },
        { words: ["She", "had", "her bike", "stolen."] },
        { words: ["When", "did", "you", "have", "it", "done?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’m going to the dentist", "to have a tooth taken out."],
        ["The car is making a strange noise.", "I need to get it checked."],
        ["She had her bag stolen", "while she was on the train."],
        ["We had a swimming pool", "built in the garden."],
        ["He had his ankle broken", "during the match."],
      ],
    },
  ],
})
