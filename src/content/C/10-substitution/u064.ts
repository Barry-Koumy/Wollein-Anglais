import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 64,
  title: "Leaving out words after auxiliary verbs",
  summary: { en: "Leave out words after auxiliary verbs to avoid repetition (I haven’t finished, but I will), including in short answers and with be and have." },
  lesson: [
    {
      title: "Ellipsis after auxiliaries",
      en: "We can leave out a verb phrase after an auxiliary (be, have, do, can, will, should, etc.) when the meaning is clear from what was said before.",
      examples: [
        { en: "“Have you finished?” “No, but I will soon.” (= will finish)" },
        { en: "I can’t swim, but my sister can." },
        { en: "She said she would call me, and she did." },
        { en: "“Are you coming?” “Yes, I am.”" },
        { en: "If there are two auxiliaries, we can keep one or both: “Has the parcel been sent?” “Yes, it has (been).”" },
      ],
    },
    {
      title: "Be and have",
      en: "After be as a main verb, we keep be. When the second clause has a different tense, we change the auxiliary or keep be/been.",
      table: [
        ["Full form", "With ellipsis"],
        ["I was tired, and Tom was tired too.", "I was tired, and so was Tom."],
        ["She isn’t ready, but I am ready.", "She isn’t ready, but I am."],
        ["I haven’t seen it, but I would like to see it.", "I haven’t seen it, but I’d like to."],
      ],
      examples: [
        { en: "After modals, be can be kept or omitted: “Is he angry?” “He might be.”" },
        { en: "In comparisons: He works harder than I do. / She’s taller than her brother is." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable auxiliary verb." },
      items: [
        { prompt: "I don’t like coffee, but my husband ___.", blanks: [["does"]] },
        { prompt: "“Have you been to Japan?” “No, but my brother ___.”", blanks: [["has"]] },
        { prompt: "She can play the guitar, and her brother ___ too.", blanks: [["can"]] },
        { prompt: "“Are you hungry?” “Yes, I ___.”", blanks: [["am"]] },
        { prompt: "He said he would help, but he ___.", blanks: [["didn’t", "did not", "hasn’t"]] },
        { prompt: "I’ve never been skiing, but my sister ___.", blanks: [["has"]] },
        { prompt: "“Will you be at the party?” “I might ___.”", blanks: [["be"]] },
        { prompt: "She speaks French better than I ___.", blanks: [["do"]] },
        { prompt: "“Did you lock the door?” “Yes, I ___.”", blanks: [["did"]] },
        { prompt: "“Is it raining?” “It ___ be. Take an umbrella.”", blanks: [["may", "might", "could"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I haven’t read the book yet, but I ___ soon.", options: ["will read it it", "will", "am", "will to"], answer: 1 },
        { prompt: "“Can you help me?” “Of course I ___.”", options: ["help", "can", "do", "will help"], answer: 1 },
        { prompt: "He isn’t at home, but his wife ___.", options: ["does", "is", "has", "at home"], answer: 1 },
        { prompt: "I wanted to call you, and I ___.", options: ["have called", "did", "did call to", "did it call"], answer: 1 },
        { prompt: "“Has the letter arrived?” “Yes, it ___.”", options: ["did", "has", "arrived", "does"], answer: 1 },
        { prompt: "She works longer hours than I ___.", options: ["work it", "do", "am", "did work"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I don’t eat meat, but my brother eats.", answers: ["I don’t eat meat, but my brother does."] },
        { prompt: "“Is she coming?” “Yes, she comes.”", answers: ["“Is she coming?” “Yes, she is.”"] },
        { prompt: "She can’t drive, but I can drive it.", answers: ["She can’t drive, but I can."] },
        { prompt: "“Did you finish?” “Yes, I finished it did.”", answers: ["“Did you finish?” “Yes, I did.”"] },
        { prompt: "He has never been to Paris, but I been.", answers: ["He has never been to Paris, but I have."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite to avoid repeating the verb phrase." },
      items: [
        { prompt: "I haven’t finished my essay, but I will finish it tomorrow.", answers: ["I haven’t finished my essay, but I will tomorrow."] },
        { prompt: "She can speak Russian, and her mother can speak Russian too.", answers: ["She can speak Russian, and so can her mother.", "She can speak Russian, and her mother can too."] },
        { prompt: "He didn’t pass, but his friend passed.", answers: ["He didn’t pass, but his friend did."] },
        { prompt: "I’m not going to the party, but my sister is going to the party.", answers: ["I’m not going to the party, but my sister is."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "can’t", "dance,", "but", "she can."] },
        { words: ["He", "said", "he’d", "come,", "and he did."] },
        { words: ["“Are", "you", "ready?”", "“Yes,", "I am.”"] },
        { words: ["She", "runs", "faster", "than", "I do."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I don’t smoke,", "but my parents do."],
        ["She hasn’t called yet,", "but she will."],
        ["“Is he a doctor?”", "“I think he is.”"],
        ["I wanted to go,", "but I couldn’t."],
        ["He earns more than", "his boss does."],
      ],
    },
  ],
})
