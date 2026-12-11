import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 80,
  title: "Giving reasons: as, because, since; for and with",
  summary: { en: "Give reasons with as, because, since, for, with and seeing that, and choose the right one for the context and register." },
  lesson: [
    {
      title: "Because, as and since",
      en: "Because puts emphasis on the reason, often new information, and usually comes after the main clause. As and since are used when the reason is already known or less important, and usually come at the beginning. As and since are more formal than because.",
      table: [
        ["Conjunction", "Typical use"],
        ["because", "I’m late because the bus broke down. (new, important reason)"],
        ["as / since", "As it’s raining, let’s stay in. (known reason)"],
        ["because of + noun", "We stayed in because of the rain."],
      ],
      examples: [
        { en: "Because can answer a why-question alone: “Why are you late?” “Because I missed the bus.”" },
        { en: "Not as/since alone: “Why…?” “As I missed the bus.” is wrong." },
      ],
    },
    {
      title: "For, with and seeing that",
      en: "For (= because) is formal and literary and always follows the main clause. With + noun + -ing/adjective gives a reason in a compact way. Seeing (that) and now (that) are informal.",
      examples: [
        { en: "He felt tired, for he had worked all night. (literary)" },
        { en: "With prices rising so fast, many families are struggling." },
        { en: "With the children at school, I have more time." },
        { en: "Seeing that you’re here, you can help me." },
        { en: "Now that I have a car, I can visit you more often." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with because, as, since, for, with or because of." },
      items: [
        { prompt: "I stayed at home ___ I felt ill.", blanks: [["because", "as", "since"]] },
        { prompt: "___ you’re not busy, could you help me?", blanks: [["As", "Since", "Seeing that"]] },
        { prompt: "The match was cancelled ___ the snow.", blanks: [["because of", "due to"]] },
        { prompt: "___ the shops closed, there was nowhere to buy food.", blanks: [["With"]] },
        { prompt: "She left early, ___ she had a long journey ahead. (literary)", blanks: [["for"]] },
        { prompt: "“Why did you leave?” “___ I was bored.”", blanks: [["Because"]] },
        { prompt: "___ it was late, we took a taxi.", blanks: [["As", "Since", "Because"]] },
        { prompt: "___ that I live closer, I can visit more often.", blanks: [["Now"]] },
        { prompt: "I couldn’t sleep ___ the noise.", blanks: [["because of"]] },
        { prompt: "___ everyone was tired, we decided to stop.", blanks: [["As", "Since", "Because"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Why are you so happy?” “___ I passed my test!”", options: ["As", "Because", "Since", "For"], answer: 1 },
        { prompt: "We didn’t go out ___ the weather.", options: ["because", "because of", "as", "since"], answer: 1 },
        { prompt: "___ the exams starting next week, students are stressed.", options: ["Because", "With", "As", "Since"], answer: 1 },
        { prompt: "He couldn’t pay, ___ he had lost his wallet. (literary, after main clause)", options: ["with", "for", "because of", "due"], answer: 1 },
        { prompt: "___ you’re going to the shop, can you get me some milk?", options: ["Because of", "Since", "With", "For"], answer: 1 },
        { prompt: "I bought it ___ it was cheap.", options: ["because of", "because", "with", "for of"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I was late because of I missed the bus.", answers: ["I was late because I missed the bus.", "I was late because of missing the bus."] },
        { prompt: "“Why did she cry?” “As she was sad.”", answers: ["“Why did she cry?” “Because she was sad.”"] },
        { prompt: "For it was raining, we stayed in.", answers: ["As it was raining, we stayed in.", "Since it was raining, we stayed in."] },
        { prompt: "With the prices rise, life is difficult.", answers: ["With prices rising, life is difficult."] },
        { prompt: "We cancelled the trip because the bad weather.", answers: ["We cancelled the trip because of the bad weather."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "The flight was delayed because there was fog. (because of)", answers: ["The flight was delayed because of the fog.", "The flight was delayed because of fog."] },
        { prompt: "As the children were asleep, we watched a film. (With)", answers: ["With the children asleep, we watched a film."] },
        { prompt: "You’re here, so you can help me. (Since)", answers: ["Since you’re here, you can help me."] },
        { prompt: "I have a car now, so I can drive to work. (Now that)", answers: ["Now that I have a car, I can drive to work."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["As", "it", "was", "late,", "we left."] },
        { words: ["I’m", "tired", "because", "I", "worked all night."] },
        { words: ["With", "the", "exams", "over,", "we can relax."] },
        { words: ["Since", "you", "asked,", "I’ll tell you."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["As it was a holiday,", "the banks were closed."],
        ["I’m learning Spanish", "because I want to live in Madrid."],
        ["With so many people unemployed,", "the government is under pressure."],
        ["Since you’re so clever,", "why don’t you do it?"],
        ["The match was postponed", "because of the storm."],
      ],
    },
  ],
})
