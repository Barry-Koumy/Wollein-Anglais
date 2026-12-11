import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 87,
  title: "Connecting ideas within and between sentences",
  summary: { en: "Connect ideas within and between sentences with linking words: however, nevertheless, therefore, moreover, in addition, on the other hand, as a result, consequently." },
  lesson: [
    {
      title: "Linking within and between sentences",
      en: "Conjunctions (and, but, so, although, because) join clauses within one sentence. Sentence connectors (however, therefore, moreover) link ideas between sentences or clauses. They are usually followed by a comma and often preceded by a full stop or semicolon.",
      table: [
        ["Meaning", "Within a sentence", "Between sentences"],
        ["contrast", "but, although, while", "However, Nevertheless, On the other hand"],
        ["result", "so", "Therefore, As a result, Consequently"],
        ["addition", "and", "Moreover, Furthermore, In addition, What is more"],
        ["sequence", "and then", "First, Then, Finally, Subsequently"],
      ],
      examples: [
        { en: "The hotel was expensive. However, it was very comfortable." },
        { en: "He didn’t study; as a result, he failed." },
        { en: "Not: However the hotel was expensive, it was comfortable. (use Although)" },
      ],
    },
    {
      title: "Register and position",
      en: "Moreover, furthermore, consequently and nevertheless are formal. Besides, anyway and what’s more are informal. Connectors can go at the start, in mid position or at the end.",
      examples: [
        { en: "The plan, however, has some problems." },
        { en: "It was late. Besides, I was tired." },
        { en: "Even so (= despite that): It was raining. Even so, we went out." },
        { en: "On the contrary contradicts a statement; on the other hand gives a contrasting point: “Is it cheap?” “On the contrary, it’s very expensive.”" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable linking word (however, therefore, moreover, as a result, on the other hand, besides, nevertheless, in addition, on the contrary, although)." },
      items: [
        { prompt: "The car is old. ___, it still runs well.", blanks: [["However", "Nevertheless", "Even so"]] },
        { prompt: "He broke the rules; ___, he was suspended.", blanks: [["as a result", "therefore", "consequently"]] },
        { prompt: "The job pays well. ___, it offers good training.", blanks: [["Moreover", "In addition", "Furthermore"]] },
        { prompt: "Living in the city is exciting. ___, it can be very expensive.", blanks: [["On the other hand", "However"]] },
        { prompt: "I don’t want to go out. ___, it’s too late.", blanks: [["Besides", "Anyway"]] },
        { prompt: "“Are you tired?” “___, I feel full of energy!”", blanks: [["On the contrary"]] },
        { prompt: "The evidence was weak. ___, he was found guilty.", blanks: [["Nevertheless", "However", "Even so"]] },
        { prompt: "The product is cheap; ___, many people buy it.", blanks: [["therefore", "as a result", "consequently"]] },
        { prompt: "___ it was cold, we went swimming.", blanks: [["Although", "Though", "Even though"]] },
        { prompt: "The course is free. ___, all materials are provided.", blanks: [["In addition", "Moreover", "Furthermore", "What’s more"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ it rained, we enjoyed the trip.", options: ["However", "Although", "Nevertheless", "Therefore"], answer: 1 },
        { prompt: "The road was blocked. ___, we had to turn back.", options: ["However", "Therefore", "Moreover", "Although"], answer: 1 },
        { prompt: "I don’t like the flat. ___, it’s too far from work.", options: ["Therefore", "Besides", "However", "On the contrary"], answer: 1 },
        { prompt: "She’s talented. ___, she works very hard.", options: ["However", "Moreover", "Therefore", "Nevertheless"], answer: 1 },
        { prompt: "“Was the film boring?” “___, it was thrilling!”", options: ["On the other hand", "On the contrary", "Besides", "Moreover"], answer: 1 },
        { prompt: "Prices rose. ___, sales fell.", options: ["Moreover", "As a result", "Although", "Besides"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "However it was late, we kept working.", answers: ["Although it was late, we kept working."] },
        { prompt: "He was ill. Therefore, he went to work anyway.", answers: ["He was ill. Nevertheless, he went to work anyway.", "He was ill. However, he went to work anyway."] },
        { prompt: "The hotel was cheap. Although, it was clean.", answers: ["The hotel was cheap. However, it was clean."] },
        { prompt: "I like the job, moreover the pay is low.", answers: ["I like the job, but the pay is low.", "I like the job. However, the pay is low."] },
        { prompt: "She didn’t study. Although, she passed.", answers: ["She didn’t study. However, she passed.", "She didn’t study. Nevertheless, she passed."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the linking word in brackets." },
      items: [
        { prompt: "The flight was cancelled, so we stayed another night. (As a result)", answers: ["The flight was cancelled. As a result, we stayed another night."] },
        { prompt: "The plan is cheap and it’s also quick. (Moreover)", answers: ["The plan is cheap. Moreover, it’s quick."] },
        { prompt: "He apologised, but I was still angry. (Nevertheless)", answers: ["He apologised. Nevertheless, I was still angry."] },
        { prompt: "The house is big, but it’s far from the city. (On the other hand)", answers: ["The house is big. On the other hand, it’s far from the city."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It", "was", "expensive.", "However,", "it was worth it."] },
        { words: ["He", "was", "late;", "as", "a result,", "he missed the start."] },
        { words: ["The", "job", "is", "hard.", "Moreover,", "it’s badly paid."] },
        { words: ["It", "rained.", "Even", "so,", "we went out."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The tickets were expensive.", "Nevertheless, the concert was sold out."],
        ["She didn’t pay the bill.", "Consequently, her electricity was cut off."],
        ["The flat is small.", "On the other hand, it’s very central."],
        ["The company is growing fast.", "In addition, it is opening new offices abroad."],
        ["“Was he angry?”", "“On the contrary, he was delighted.”"],
      ],
    },
  ],
})
