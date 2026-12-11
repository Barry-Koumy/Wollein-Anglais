import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 32,
  title: "Reporting words and thoughts: direct and indirect",
  summary: { en: "Report speech and thoughts directly and indirectly, and use reporting verbs such as say, tell, ask, think, wonder, explain." },
  lesson: [
    {
      title: "Direct and indirect reporting",
      en: "In direct speech we quote the exact words. In indirect (reported) speech we give the content in our own words, usually in a that-clause, often with changes of pronoun, tense and time expressions.",
      table: [
        ["Direct", "Indirect"],
        ["“I’m tired,” she said.", "She said (that) she was tired."],
        ["“Where do you live?” he asked.", "He asked where I lived."],
        ["“I’ll call you tomorrow,” Tom said.", "Tom said he would call me the next day."],
      ],
      examples: [
        { en: "In stories, reporting clauses with direct speech can be inverted: “Stop!” shouted the officer." },
      ],
    },
    {
      title: "Say, tell, ask; reporting thoughts",
      en: "Tell needs a person object (tell somebody something); say does not (say something to somebody). Ask can be followed by if/whether for yes/no questions. Thoughts are reported in the same way with think, wonder, realise, know.",
      examples: [
        { en: "She told me she was leaving. (not She said me)" },
        { en: "She said to me that she was leaving." },
        { en: "He asked (me) if/whether I was free." },
        { en: "I wondered why she hadn’t called." },
        { en: "I didn’t know that he was married." },
        { en: "Tell is also used with a story, a joke, a lie, the truth, the time." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with say, tell or ask in the correct form." },
      items: [
        { prompt: "She ___ me that she was getting married.", blanks: [["told"]] },
        { prompt: "He ___ that he would be late.", blanks: [["said"]] },
        { prompt: "I ___ him if he wanted a drink.", blanks: [["asked"]] },
        { prompt: "Can you ___ me the time, please?", blanks: [["tell"]] },
        { prompt: "What did she ___ to you?", blanks: [["say"]] },
        { prompt: "They ___ us a very funny story.", blanks: [["told"]] },
        { prompt: "I ___ her where she had bought her dress.", blanks: [["asked"]] },
        { prompt: "Don’t ___ lies!", blanks: [["tell"]] },
        { prompt: "He ___ goodbye and left.", blanks: [["said"]] },
        { prompt: "She ___ me to wait outside.", blanks: [["told", "asked"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He ___ me he was a doctor.", options: ["said", "told", "asked", "spoke"], answer: 1 },
        { prompt: "She ___ that she didn’t feel well.", options: ["told", "said", "told me that", "asked"], answer: 1 },
        { prompt: "I ___ whether the shop was open.", options: ["said", "wondered", "told", "spoke"], answer: 1 },
        { prompt: "“Get out!” ___ the man.", options: ["told", "shouted", "said to", "asked to"], answer: 1 },
        { prompt: "They ___ me what my name was.", options: ["said", "asked", "told", "spoke"], answer: 1 },
        { prompt: "She ___ the truth at last.", options: ["said", "told", "asked", "spoke"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He said me that he was hungry.", answers: ["He told me that he was hungry.", "He said that he was hungry."] },
        { prompt: "She told that she would come.", answers: ["She said that she would come.", "She told me that she would come."] },
        { prompt: "I asked her where did she live.", answers: ["I asked her where she lived."] },
        { prompt: "He said to me to sit down.", answers: ["He told me to sit down."] },
        { prompt: "They asked me that I was ready.", answers: ["They asked me if I was ready.", "They asked me whether I was ready."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Report the sentences." },
      items: [
        { prompt: "“I’m very busy,” said Tom. (Tom said…)", answers: ["Tom said he was very busy.", "Tom said that he was very busy."] },
        { prompt: "“Are you coming?” she asked me. (She asked me…)", answers: ["She asked me if I was coming.", "She asked me whether I was coming."] },
        { prompt: "“I can’t swim,” he told us. (He told us…)", answers: ["He told us he couldn’t swim.", "He told us that he couldn’t swim."] },
        { prompt: "“Where is the station?” I wondered. (I wondered…)", answers: ["I wondered where the station was."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "told", "me", "a", "secret."] },
        { words: ["He", "asked", "if", "I", "was okay."] },
        { words: ["I", "wondered", "why", "she", "was late."] },
        { words: ["They", "said", "they", "were", "sorry."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She told me", "that she had found a new job."],
        ["He asked me", "whether I liked my new school."],
        ["I wondered", "what was going to happen."],
        ["They said", "they would arrive at six."],
        ["“Stand back!”", "shouted the police officer."],
      ],
    },
  ],
})
