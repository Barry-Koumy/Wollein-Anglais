import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 118,
  title: "Like, as if, as though",
  summary: { en: "Use as if / as though to say how somebody or something looks, sounds or feels, and how somebody does something." },
  lesson: [
    {
      title: "Look, sound, feel as if",
      en: "We use as if / as though after look, sound, feel, seem, smell, taste to say how something seems. Like is also used in informal English.",
      examples: [
        { en: "You look as if you’ve seen a ghost." },
        { en: "It sounds as if they’re having a party." },
        { en: "It looks like it’s going to rain. (informal)" },
        { en: "I feel as though I’m going to faint." },
      ],
    },
    {
      title: "How somebody does something",
      en: "As if can describe the way somebody does something. When the situation is not real, we use a past tense (often were for all persons).",
      table: [
        ["Real possibility", "Unreal situation"],
        ["He looks as if he’s tired. (Maybe he is.)", "He talks as if he knew everything. (He doesn’t.)"],
        ["It looks as if it’s going to snow.", "She acts as if she were the boss. (She isn’t.)"],
      ],
      examples: [
        { en: "He ran as if his life depended on it." },
        { en: "Don’t look at me as if I’m crazy!" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with as if and the correct form of the verb in brackets." },
      items: [
        { prompt: "You look ___ you ___ (not / sleep) for days.", blanks: [["as if", "as though"], ["haven’t slept", "have not slept"]] },
        { prompt: "It sounds ___ someone is crying.", blanks: [["as if", "as though", "like"]] },
        { prompt: "She behaves as if she ___ (be) the owner. (She isn’t.)", blanks: [["were", "was"]] },
        { prompt: "He talks as if he ___ (know) everything. (He doesn’t.)", blanks: [["knew"]] },
        { prompt: "It looks ___ it’s going to rain.", blanks: [["as if", "as though", "like"]] },
        { prompt: "I feel as if I ___ (run) a marathon. I’m so tired!", blanks: [["had run", "’d run", "have run"]] },
        { prompt: "They looked at me ___ I was mad.", blanks: [["as if", "as though", "like"]] },
        { prompt: "It smells as if something ___ (burn).", blanks: [["is burning", "’s burning"]] },
        { prompt: "She spoke to me as if I ___ (be) a child.", blanks: [["were", "was"]] },
        { prompt: "You sound as if you ___ (have) a cold.", blanks: [["have", "’ve got", "have got"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He looks ___ he needs a holiday.", options: ["as", "as if", "like as", "as like"], answer: 1 },
        { prompt: "She acts as if she ___ rich, but she isn’t.", options: ["is", "were", "will be", "has been"], answer: 1 },
        { prompt: "It sounds ___ you had a great time.", options: ["as", "as if", "as though if", "such as"], answer: 1 },
        { prompt: "I felt ___ I was floating.", options: ["like as", "as though", "as", "so that"], answer: 1 },
        { prompt: "He ran ___ a tiger was chasing him.", options: ["like as", "as if", "as", "so"], answer: 1 },
        { prompt: "You look as if you ___ a ghost.", options: ["see", "’ve seen", "will see", "are seeing"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She looks as she is tired.", answers: ["She looks as if she is tired.", "She looks as if she’s tired.", "She looks like she is tired."] },
        { prompt: "He talks as if he is the king. (He isn’t.)", answers: ["He talks as if he were the king.", "He talks as if he was the king."] },
        { prompt: "It sounds as if it rains outside.", answers: ["It sounds as if it’s raining outside.", "It sounds as if it is raining outside."] },
        { prompt: "I feel like as I’m dreaming.", answers: ["I feel as if I’m dreaming.", "I feel like I’m dreaming.", "I feel as though I’m dreaming."] },
        { prompt: "You look as if you didn’t slept.", answers: ["You look as if you didn’t sleep.", "You look as if you haven’t slept."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using as if." },
      items: [
        { prompt: "Maybe it’s going to rain. That’s how it looks. (It looks…)", answers: ["It looks as if it’s going to rain.", "It looks as if it is going to rain."] },
        { prompt: "He seems to be very angry. (He sounds…)", answers: ["He sounds as if he’s very angry.", "He sounds as if he is very angry."] },
        { prompt: "She isn’t the boss, but she behaves like one. (She behaves…)", answers: ["She behaves as if she were the boss.", "She behaves as if she was the boss."] },
        { prompt: "I think I’m going to be sick. (I feel…)", answers: ["I feel as if I’m going to be sick.", "I feel as if I am going to be sick."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "look", "as if", "you’re", "worried."] },
        { words: ["It", "sounds", "as though", "they’re", "arguing."] },
        { words: ["He", "acts", "as if", "he", "owned", "the place."] },
        { words: ["I", "feel", "as if", "I’ve", "known you for years."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["You look as if", "you need a rest."],
        ["It smells as if", "someone’s baking bread."],
        ["He spends money as if", "he were a millionaire."],
        ["It looks as if", "it’s going to snow."],
        ["She treats me as if", "I were her servant."],
      ],
    },
  ],
})
