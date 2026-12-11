import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 16,
  title: "Will, would and used to: habits and characteristic behaviour",
  summary: { en: "Use will, would and used to for habits and typical behaviour in the present and past, and stressed will/would for criticism." },
  lesson: [
    {
      title: "Will and would for habits",
      en: "Will describes present habits and typical behaviour. Would describes past habits and typical behaviour. Would is not used for past states.",
      table: [
        ["Present habit", "Past habit"],
        ["She’ll sit for hours reading a book.", "When I was a child, my grandmother would tell me stories."],
        ["Every evening he’ll go for a walk.", "Every summer we would go to the seaside."],
      ],
      examples: [
        { en: "Past state: I used to have long hair. (not I would have long hair)" },
        { en: "Would usually needs a clear past time context: As students, we would study in the library until midnight." },
      ],
    },
    {
      title: "Used to",
      en: "Used to + infinitive describes past habits and states that are no longer true. It has no present form. The negative is didn’t use to; the question is Did you use to…?",
      examples: [
        { en: "I used to live in London, but now I live in Leeds." },
        { en: "Did you use to play football at school?" },
        { en: "She didn’t use to like coffee." },
        { en: "Do not confuse with be used to + -ing (= be accustomed to): I’m used to getting up early." },
      ],
    },
    {
      title: "Criticism with stressed will / would",
      en: "When will or would is stressed in speech, it expresses irritation at a typical behaviour. The full form is used, not ’ll / ’d.",
      examples: [
        { en: "He WILL leave his socks on the floor! It drives me mad." },
        { en: "“She forgot my birthday.” “Well, she WOULD — she’s always so disorganised.”" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with will, would or used to." },
      items: [
        { prompt: "When we were young, our father ___ read to us every night.", blanks: [["would", "used to"]] },
        { prompt: "I ___ have a cat, but it died last year.", blanks: [["used to"]] },
        { prompt: "My dog ___ sit at the door for hours waiting for me.", blanks: [["will"]] },
        { prompt: "There ___ be a cinema in this street.", blanks: [["used to"]] },
        { prompt: "Did you ___ live in Paris?", blanks: [["use to"]] },
        { prompt: "She ___ always leave the lights on! It’s so annoying.", blanks: [["will"]] },
        { prompt: "Every Sunday we ___ visit our grandparents.", blanks: [["would", "used to"]] },
        { prompt: "I didn’t ___ like vegetables, but now I love them.", blanks: [["use to"]] },
        { prompt: "He ___ go for a run every morning, rain or shine.", blanks: [["will"]] },
        { prompt: "I ___ know her well, but we lost touch.", blanks: [["used to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "When I was a student, I ___ a small flat in the city centre.", options: ["would have", "used to have", "will have", "was having"], answer: 1 },
        { prompt: "I ___ wake up at 5 every day when I worked on the farm.", options: ["will", "would", "use to", "am used to"], answer: 1 },
        { prompt: "In those days, people ___ believe the Earth was flat.", options: ["would to", "used to", "are used to", "will"], answer: 1 },
        { prompt: "She ___ talk on the phone for hours if you let her.", options: ["used", "will", "would to", "is used"], answer: 1 },
        { prompt: "I ___ driving on the left now.", options: ["used to", "’m used to", "would", "will"], answer: 1 },
        { prompt: "Where ___ go on holiday when you were a child?", options: ["would you used to", "did you use to", "did you used to", "were you used to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I would have a dog when I was a child.", answers: ["I used to have a dog when I was a child."] },
        { prompt: "Did you used to work here?", answers: ["Did you use to work here?"] },
        { prompt: "I use to play tennis every week.", answers: ["I play tennis every week.", "I used to play tennis every week."] },
        { prompt: "I didn’t used to like jazz.", answers: ["I didn’t use to like jazz."] },
        { prompt: "I’m not used to get up so early.", answers: ["I’m not used to getting up so early."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "I had long hair when I was a teenager. (used to)", answers: ["I used to have long hair when I was a teenager."] },
        { prompt: "As a child, I regularly went fishing with my uncle. (would)", answers: ["As a child, I would go fishing with my uncle."] },
        { prompt: "It annoys me that he always interrupts me. (WILL)", answers: ["He will interrupt me.", "He WILL interrupt me."] },
        { prompt: "Was smoking a habit of yours in the past? (use to)", answers: ["Did you use to smoke?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "would", "play", "outside", "until dark."] },
        { words: ["I", "used", "to", "be", "very shy."] },
        { words: ["She’ll", "sit", "there", "for", "hours."] },
        { words: ["Did", "you", "use", "to", "have a beard?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["When I was little, my mother would", "sing to me every night."],
        ["This building used to", "be a hospital."],
        ["My cat will", "sleep anywhere warm."],
        ["I didn’t use to", "enjoy reading, but now I love it."],
        ["He WILL keep talking", "during the film!"],
      ],
    },
  ],
})
