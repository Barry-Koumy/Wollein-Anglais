import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 48,
  title: "Some and any: beyond the basics",
  summary: { en: "Use some and any beyond the basics: some in questions and offers, any in positive sentences, and stressed some/any for emphasis." },
  lesson: [
    {
      title: "Some and any: meaning, not just grammar",
      en: "Some suggests a limited or particular quantity and a positive idea; any suggests “no limit” or “it doesn’t matter which”. So some is used in questions that expect yes, and any can appear in positive sentences.",
      table: [
        ["some", "any"],
        ["Would you like some tea? (offer, expect yes)", "Have you got any tea? (real question)"],
        ["Could I have some help? (request)", "You can take any seat you like."],
        ["Some people disagree. (a certain number)", "Any child could do that. (every child, no matter which)"],
      ],
      examples: [
        { en: "After words with a negative meaning, we use any: She rarely says anything. / I refused to give him any money. / He left without any explanation." },
        { en: "If-clauses often use any, but some is possible when we expect yes: If you need any help… / If you need some help…" },
      ],
    },
    {
      title: "Some with singular nouns and numbers; stressed forms",
      en: "Some + singular countable noun means a person or thing that we don’t know or don’t care about. Some + number means “approximately”. Stressed SOME can express admiration or criticism.",
      examples: [
        { en: "Some idiot has scratched my car!" },
        { en: "Some woman called for you, but she didn’t leave a name." },
        { en: "Some 500 people attended the meeting. (approximately)" },
        { en: "That was SOME party! (an amazing party)" },
        { en: "Stressed ANY = no matter which: ANY doctor will tell you the same." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with some or any." },
      items: [
        { prompt: "Would you like ___ more cake?", blanks: [["some"]] },
        { prompt: "She left the house without ___ money.", blanks: [["any"]] },
        { prompt: "___ fool left the gate open!", blanks: [["Some"]] },
        { prompt: "You can call me at ___ time, day or night.", blanks: [["any"]] },
        { prompt: "There were ___ 200 people at the concert.", blanks: [["some"]] },
        { prompt: "I hardly have ___ free time these days.", blanks: [["any"]] },
        { prompt: "Could you give me ___ advice?", blanks: [["some"]] },
        { prompt: "If you have ___ problems, let me know.", blanks: [["any", "some"]] },
        { prompt: "I’ve never met ___ of his friends.", blanks: [["any"]] },
        { prompt: "___ person could do this job — it’s easy.", blanks: [["Any"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "Can I have ___ water, please?", options: ["any", "some", "no", "none"], answer: 1 },
        { prompt: "___ man phoned while you were out.", options: ["Any", "Some", "No", "None"], answer: 1 },
        { prompt: "He refused to answer ___ questions.", options: ["some", "any", "no", "none"], answer: 1 },
        { prompt: "It happened ___ twenty years ago.", options: ["any", "some", "none", "no"], answer: 1 },
        { prompt: "___ student who wants to apply should see me.", options: ["Some", "Any", "No", "None"], answer: 1 },
        { prompt: "I seldom get ___ mail these days.", options: ["some", "any", "no", "none"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Would you like any biscuits? I’ve just baked them.", answers: ["Would you like some biscuits? I’ve just baked them."] },
        { prompt: "She left without saying something.", answers: ["She left without saying anything."] },
        { prompt: "Any guy stole my bike!", answers: ["Some guy stole my bike!"] },
        { prompt: "I hardly know some people here.", answers: ["I hardly know any people here.", "I hardly know anyone here."] },
        { prompt: "There were any 300 guests at the wedding.", answers: ["There were some 300 guests at the wedding."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using some or any." },
      items: [
        { prompt: "There were approximately 50 people there. (some)", answers: ["There were some 50 people there."] },
        { prompt: "It doesn’t matter which bus you take. They all go to the centre. (any)", answers: ["You can take any bus. They all go to the centre."] },
        { prompt: "A person whose name I don’t know left a message. (some)", answers: ["Some person left a message.", "Someone left a message."] },
        { prompt: "She didn’t give me a reason at all. (without any)", answers: ["She left without giving me any reason.", "She did it without any reason."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Could", "I", "have", "some", "more tea?"] },
        { words: ["He", "left", "without", "any", "explanation."] },
        { words: ["Some", "idiot", "took", "my parking space."] },
        { words: ["You", "can", "come", "any", "day."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Any doctor", "will tell you to stop smoking."],
        ["Some stranger", "stopped me in the street."],
        ["Would you like", "some help with that?"],
        ["She barely ate", "any of her dinner."],
        ["The castle was built", "some 800 years ago."],
      ],
    },
  ],
})
