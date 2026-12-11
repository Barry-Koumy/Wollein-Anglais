import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 17,
  title: "Have and have got",
  summary: { en: "Use have or have got for possession, relationships and illness, and have (not have got) for actions like have breakfast." },
  lesson: [
    {
      title: "Have and have got",
      en: "For possession, family, illnesses and appointments we can use have or have got. They mean the same. Have got is more informal and common in British English. In the past, use had (not had got).",
      table: [
        ["have", "have got"],
        ["I have a car. / Do you have a car? / I don’t have a car.", "I’ve got a car. / Have you got a car? / I haven’t got a car."],
        ["She has a cold. / Does she have…?", "She’s got a cold. / Has she got…?"],
      ],
      examples: [
        { en: "We’ve got a meeting at three." },
        { en: "Do you have any brothers or sisters?" },
        { en: "When I was young, I had a bike. (not had got)" },
      ],
    },
    {
      title: "Have for actions",
      en: "We use have (not have got) for many actions and experiences: have breakfast/lunch, have a shower/bath, have a party, have a good time, have a look, have a baby, have a rest, have a chat. In this meaning, it can be continuous and uses do/does/did.",
      examples: [
        { en: "I usually have lunch at one." },
        { en: "We’re having a party on Saturday." },
        { en: "Did you have a good weekend?" },
        { en: "She’s having a baby in June." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of have or have got." },
      items: [
        { prompt: "___ you got a minute? I need to talk to you.", blanks: [["Have"]] },
        { prompt: "We ___ (not / have) a garden, but we’ve got a balcony.", blanks: [["don’t have", "do not have", "don't have"]] },
        { prompt: "She ___ a bad headache this morning.", blanks: [["has", "’s got", "has got"]] },
        { prompt: "I usually ___ a shower before breakfast.", blanks: [["have"]] },
        { prompt: "What time do you ___ dinner?", blanks: [["have"]] },
        { prompt: "They ___ a wonderful time at the festival last week.", blanks: [["had"]] },
        { prompt: "I ___ (not / got) any money on me.", blanks: [["haven’t got", "have not got", "haven't got"]] },
        { prompt: "___ your sister have any children?", blanks: [["Does"]] },
        { prompt: "We ___ a party next Saturday. Can you come?", blanks: [["are having", "’re having"]] },
        { prompt: "When I was a child, I ___ a dog called Max.", blanks: [["had"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ breakfast at 7 every morning.", options: ["have got", "have", "’ve got", "am having got"], answer: 1 },
        { prompt: "___ a pen I can borrow?", options: ["Do you got", "Have you got", "Are you having", "Has you got"], answer: 1 },
        { prompt: "We ___ a great time — thanks for inviting us!", options: ["have got", "had", "had got", "got"], answer: 1 },
        { prompt: "She ___ long hair when she was at school.", options: ["had got", "had", "has got", "was having"], answer: 1 },
        { prompt: "“Where’s Ana?” “She ___ a bath.”", options: ["has", "has got", "’s having", "have"], answer: 2 },
        { prompt: "He ___ a car, so he takes the bus.", options: ["hasn’t", "doesn’t have", "don’t have", "isn’t having"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have got a shower every morning.", answers: ["I have a shower every morning."] },
        { prompt: "Do you have got any pets?", answers: ["Have you got any pets?", "Do you have any pets?"] },
        { prompt: "She hasn’t a sister.", answers: ["She hasn’t got a sister.", "She doesn’t have a sister."] },
        { prompt: "We had got a lovely holiday last year.", answers: ["We had a lovely holiday last year."] },
        { prompt: "Did you got a good time?", answers: ["Did you have a good time?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with have got." },
      items: [
        { prompt: "Do you have a car?", answers: ["Have you got a car?"] },
        { prompt: "She doesn’t have any time.", answers: ["She hasn’t got any time.", "She has not got any time."] },
        { prompt: "They have two cats.", answers: ["They’ve got two cats.", "They have got two cats."] },
        { prompt: "Does he have a job?", answers: ["Has he got a job?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Have", "you", "got", "any", "brothers?"] },
        { words: ["We’re", "having", "a", "barbecue", "tomorrow."] },
        { words: ["I", "didn’t", "have", "time", "to call you."] },
        { words: ["She", "has", "got", "a very bad cold."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the expressions." },
      pairs: [
        ["have a look", "look at something"],
        ["have a rest", "relax for a while"],
        ["have a chat", "talk informally"],
        ["have a go", "try something"],
        ["have a word with someone", "speak to someone briefly"],
      ],
    },
  ],
})
