import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 78,
  title: "Comment and viewpoint adverbs",
  summary: { en: "Use comment and viewpoint adverbs (fortunately, surprisingly, clearly, financially, personally) to give an opinion or point of view on the whole sentence." },
  lesson: [
    {
      title: "Comment adverbs",
      en: "Comment adverbs express the speaker’s attitude to the whole sentence. They usually go in front position (often with a comma), but can go in mid or end position.",
      table: [
        ["Type", "Examples"],
        ["evaluation", "fortunately, unfortunately, luckily, sadly, surprisingly, interestingly"],
        ["certainty", "clearly, obviously, apparently, probably, definitely, undoubtedly"],
        ["honesty", "frankly, honestly, to be honest, admittedly"],
      ],
      examples: [
        { en: "Unfortunately, the flight was cancelled." },
        { en: "She apparently left without saying goodbye. (= I’ve heard that…)" },
        { en: "Frankly, I don’t care." },
        { en: "Compare: She spoke clearly. (manner) / Clearly, she was angry. (comment = it was obvious)" },
      ],
    },
    {
      title: "Viewpoint adverbs",
      en: "Viewpoint adverbs (often adjective + -ly + speaking, or adverb alone) say from which point of view a statement is true: financially, politically, technically, scientifically, environmentally, personally, generally speaking.",
      examples: [
        { en: "Financially, the project was a disaster. (from a financial point of view)" },
        { en: "Technically, you’re right, but in practice it won’t work." },
        { en: "Personally, I prefer the old design." },
        { en: "Generally speaking, people here are very friendly." },
        { en: "Other phrases: as far as… is concerned, from a… point of view, in terms of." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable comment or viewpoint adverb." },
      items: [
        { prompt: "___, nobody was injured in the fire. (it was lucky)", blanks: [["Luckily", "Fortunately"]] },
        { prompt: "___, the hotel was full, so we had to sleep in the car. (it was bad)", blanks: [["Unfortunately", "Sadly"]] },
        { prompt: "___, I think you made the wrong decision. (to be honest)", blanks: [["Frankly", "Honestly"]] },
        { prompt: "___, the company is doing well, but staff are unhappy. (from a money point of view)", blanks: [["Financially"]] },
        { prompt: "___, she’s going to resign — that’s what I heard.", blanks: [["Apparently"]] },
        { prompt: "___, I prefer tea to coffee. (my own opinion)", blanks: [["Personally"]] },
        { prompt: "___, the test was easier than I expected. (it was surprising)", blanks: [["Surprisingly"]] },
        { prompt: "___, he’s the best candidate. Nobody can deny it.", blanks: [["Clearly", "Obviously", "Undoubtedly"]] },
        { prompt: "___ speaking, men are taller than women.", blanks: [["Generally"]] },
        { prompt: "___, the building is safe, but it needs repairs. (from a technical point of view)", blanks: [["Technically"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___, I don’t think that’s a good idea.", options: ["Hopefully", "Frankly", "Financially", "Hardly"], answer: 1 },
        { prompt: "___, the plan makes sense, but politically it’s risky.", options: ["Luckily", "Economically", "Frankly", "Apparently"], answer: 1 },
        { prompt: "She smiled. ___, she was pleased.", options: ["Hopefully", "Obviously", "Financially", "Technically"], answer: 1 },
        { prompt: "___, we arrived just before the storm.", options: ["Frankly", "Luckily", "Personally", "Technically"], answer: 1 },
        { prompt: "___, he has three wives! I read it in the paper.", options: ["Personally", "Apparently", "Hopefully", "Financially"], answer: 1 },
        { prompt: "___, I’d rather stay at home.", options: ["Obviously it", "Personally", "Technically", "Apparently it"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Fortunate, the rain stopped.", answers: ["Fortunately, the rain stopped."] },
        { prompt: "Personal, I don’t like it.", answers: ["Personally, I don’t like it."] },
        { prompt: "Financial speaking, it was a success.", answers: ["Financially speaking, it was a success.", "Financially, it was a success."] },
        { prompt: "Surprising, she agreed.", answers: ["Surprisingly, she agreed."] },
        { prompt: "Generally speak, the service is good.", answers: ["Generally speaking, the service is good."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a comment or viewpoint adverb." },
      items: [
        { prompt: "It was lucky that we found a taxi.", answers: ["Luckily, we found a taxi.", "Fortunately, we found a taxi."] },
        { prompt: "From an environmental point of view, the plan is a disaster.", answers: ["Environmentally, the plan is a disaster."] },
        { prompt: "I’ve heard that the shop is closing.", answers: ["Apparently, the shop is closing."] },
        { prompt: "To be honest, I didn’t enjoy the meal. (Frankly)", answers: ["Frankly, I didn’t enjoy the meal."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Unfortunately,", "the", "match", "was", "cancelled."] },
        { words: ["Personally,", "I", "prefer", "the", "city."] },
        { words: ["Apparently,", "she’s", "moving", "to Spain."] },
        { words: ["Technically,", "it’s", "not", "allowed."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Financially, the business is doing well,", "but the staff are overworked."],
        ["Luckily,", "someone found my wallet and returned it."],
        ["Apparently,", "the concert has been postponed."],
        ["Personally,", "I think the old version was better."],
        ["Surprisingly,", "the cheapest wine was the best."],
      ],
    },
  ],
})
