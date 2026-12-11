import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 6,
  title: "Present perfect continuous or simple: focus and result",
  summary: { en: "Choose between the present perfect continuous (focus on the activity and duration) and the present perfect simple (focus on the result or number)." },
  lesson: [
    {
      title: "Activity vs result",
      en: "The present perfect continuous focuses on the activity itself and on its duration. The present perfect simple focuses on the completed result or how much / how many.",
      table: [
        ["Continuous (activity)", "Simple (result)"],
        ["I’ve been painting the kitchen. (That’s why I’m covered in paint.)", "I’ve painted the kitchen. (It’s finished.)"],
        ["She’s been writing emails all morning.", "She’s written fifteen emails this morning."],
        ["How long have you been learning Japanese?", "How many words have you learned?"],
      ],
      examples: [
        { en: "Your eyes are red. Have you been crying?" },
        { en: "I’ve read three chapters. (not I’ve been reading three chapters)" },
      ],
    },
    {
      title: "Permanent vs temporary; state verbs",
      en: "With live, work, teach, study, both forms are often possible. The continuous may suggest something temporary; the simple, something more permanent. State verbs (know, believe, own, be) are normally used in the simple form.",
      examples: [
        { en: "I’ve been living with friends since I moved here. (temporary)" },
        { en: "My parents have lived in this house for thirty years. (permanent)" },
        { en: "I’ve known her for ages. (not I’ve been knowing)" },
        { en: "We often use the continuous for repeated actions up to now: I’ve been getting a lot of headaches recently." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present perfect simple or continuous of the verb in brackets." },
      items: [
        { prompt: "I’m exhausted. I ___ (work) in the garden all day.", blanks: [["’ve been working", "have been working"]] },
        { prompt: "She ___ (write) three novels so far.", blanks: [["has written", "’s written"]] },
        { prompt: "How long ___ you ___ (wait)?", blanks: [["have"], ["been waiting"]] },
        { prompt: "We ___ (know) each other since primary school.", blanks: [["’ve known", "have known"]] },
        { prompt: "Someone ___ (eat) my chocolate! There’s none left.", blanks: [["has eaten", "’s eaten"]] },
        { prompt: "It ___ (rain) all week. The ground is very wet.", blanks: [["has been raining", "’s been raining"]] },
        { prompt: "I ___ (read) your report. It’s excellent.", blanks: [["’ve read", "have read"]] },
        { prompt: "He ___ (feel) ill a lot recently.", blanks: [["has been feeling", "’s been feeling"]] },
        { prompt: "How many countries ___ you ___ (visit)?", blanks: [["have"], ["visited"]] },
        { prompt: "They ___ (own) this restaurant for twenty years.", blanks: [["have owned", "’ve owned"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "You look hot. ___ running?", options: ["Have you run", "Have you been running", "Did you run", "Are you running"], answer: 1 },
        { prompt: "I ___ this book twice.", options: ["have been reading", "have read", "was reading", "had been reading"], answer: 1 },
        { prompt: "She ___ the same car since 2010.", options: ["has been having", "has had", "is having", "had been having"], answer: 1 },
        { prompt: "I ___ to call you all morning! Where were you?", options: ["have tried", "have been trying", "tried", "am trying"], answer: 1 },
        { prompt: "We ___ five kilometres so far.", options: ["have been walking", "have walked", "walked", "had been walking"], answer: 1 },
        { prompt: "My hands are dirty because I ___ the car.", options: ["repaired", "have been repairing", "have repaired it", "was repair"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have been knowing Sarah for ten years.", answers: ["I have known Sarah for ten years.", "I’ve known Sarah for ten years."] },
        { prompt: "She has been drinking four cups of coffee today.", answers: ["She has drunk four cups of coffee today.", "She’s drunk four cups of coffee today."] },
        { prompt: "How long are you learning English?", answers: ["How long have you been learning English?"] },
        { prompt: "I’ve been losing my keys. Can you help me find them?", answers: ["I’ve lost my keys. Can you help me find them?"] },
        { prompt: "They have been being married for 30 years.", answers: ["They have been married for 30 years."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the present perfect continuous or simple." },
      items: [
        { prompt: "I started reading this book two hours ago and I’m still reading it. (for)", answers: ["I’ve been reading this book for two hours.", "I have been reading this book for two hours."] },
        { prompt: "She has made phone calls all morning. She made 20 of them. (She’s made…)", answers: ["She’s made 20 phone calls this morning.", "She has made 20 phone calls this morning."] },
        { prompt: "He began working here in 2020. (since)", answers: ["He’s been working here since 2020.", "He has worked here since 2020.", "He’s worked here since 2020."] },
        { prompt: "Why are you so tired? What activity have you done? (What have you…)", answers: ["What have you been doing?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ve", "been", "waiting", "for", "an hour."] },
        { words: ["She", "has", "written", "three", "letters."] },
        { words: ["How", "long", "have", "you", "known him?"] },
        { words: ["They’ve", "been", "arguing", "all", "evening."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’ve been cleaning the house,", "so I’m very tired."],
        ["I’ve cleaned the house,", "so we can invite people round."],
        ["She’s been crying —", "her eyes are red."],
        ["He’s scored twenty goals", "this season."],
        ["We’ve been living in a rented flat", "while our house is being built."],
      ],
    },
  ],
})
