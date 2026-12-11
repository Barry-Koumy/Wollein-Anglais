import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 43,
  title: "Passive (2): be done / been done / being done",
  summary: { en: "Form the passive after modals and with be done, been done and being done." },
  lesson: [
    {
      title: "Infinitive passive: be done",
      en: "After modal verbs (will, can, must, should, might…) and after going to, have to, want to, etc. we use be + past participle.",
      table: [
        ["Active", "Passive"],
        ["They will finish the work soon.", "The work will be finished soon."],
        ["You must clean the room.", "The room must be cleaned."],
        ["Someone should tell him.", "He should be told."],
      ],
      examples: [
        { en: "The problem can be solved easily." },
        { en: "This form has to be signed." },
      ],
    },
    {
      title: "Perfect passive: have been done",
      en: "After modal verbs + have, and in the present perfect / past perfect, we use been + past participle.",
      examples: [
        { en: "The road has been repaired." },
        { en: "My car had been stolen." },
        { en: "The letter should have been sent yesterday." },
        { en: "The window might have been broken by the wind." },
      ],
    },
    {
      title: "-ing passive: being done",
      en: "After verbs like enjoy, avoid, hate, and after prepositions, we use being + past participle. In the continuous tenses we also use being.",
      examples: [
        { en: "I don’t like being told what to do." },
        { en: "She hates being photographed." },
        { en: "The house is being painted at the moment." },
        { en: "We were being followed." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with be, been or being + past participle of the verb in brackets." },
      items: [
        { prompt: "This letter must ___ (send) today.", blanks: [["be sent"]] },
        { prompt: "The car has ___ (repair). You can collect it.", blanks: [["been repaired"]] },
        { prompt: "I don’t like ___ (laugh) at.", blanks: [["being laughed"]] },
        { prompt: "The new hospital will ___ (open) next year.", blanks: [["be opened"]] },
        { prompt: "The road is ___ (build) at the moment.", blanks: [["being built"]] },
        { prompt: "The tickets should have ___ (book) weeks ago.", blanks: [["been booked"]] },
        { prompt: "Nobody enjoys ___ (criticise).", blanks: [["being criticised", "being criticized"]] },
        { prompt: "This room needs to ___ (clean).", blanks: [["be cleaned"]] },
        { prompt: "Our flight has ___ (cancel).", blanks: [["been cancelled", "been canceled"]] },
        { prompt: "I think we are ___ (follow).", blanks: [["being followed"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The problem can ___ quickly.", options: ["solve", "be solved", "been solved", "being solved"], answer: 1 },
        { prompt: "The documents have ___.", options: ["be signed", "been signed", "being signed", "signing"], answer: 1 },
        { prompt: "She avoided ___ by the photographers.", options: ["be seen", "being seen", "been seen", "seen"], answer: 1 },
        { prompt: "The house is ___ at the moment.", options: ["painting", "being painted", "been painted", "be painted"], answer: 1 },
        { prompt: "The meeting might have ___.", options: ["be cancelled", "been cancelled", "being cancelled", "cancel"], answer: 1 },
        { prompt: "The rubbish has to ___ out every Monday.", options: ["take", "be taken", "being taken", "been taken"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The work will be finish tomorrow.", answers: ["The work will be finished tomorrow."] },
        { prompt: "The bill has be paid.", answers: ["The bill has been paid."] },
        { prompt: "I hate be told what to do.", answers: ["I hate being told what to do."] },
        { prompt: "The house is been cleaned now.", answers: ["The house is being cleaned now."] },
        { prompt: "This should have been do yesterday.", answers: ["This should have been done yesterday."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite in the passive." },
      items: [
        { prompt: "They will build a new school next year.", answers: ["A new school will be built next year."] },
        { prompt: "Someone has broken the window.", answers: ["The window has been broken."] },
        { prompt: "You must not leave bags here.", answers: ["Bags must not be left here.", "Bags mustn’t be left here."] },
        { prompt: "They are repairing the bridge.", answers: ["The bridge is being repaired."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The results", "will", "be", "announced", "tomorrow."] },
        { words: ["My bike", "has", "been", "stolen", "again."] },
        { words: ["I", "don’t", "like", "being", "interrupted."] },
        { words: ["The road", "is", "being", "repaired."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The decision has", "been made."],
        ["Applications must", "be received by Friday."],
        ["The children love", "being read to."],
        ["The new bridge is", "being built now."],
        ["The mistake should have", "been noticed earlier."],
      ],
    },
  ],
})
