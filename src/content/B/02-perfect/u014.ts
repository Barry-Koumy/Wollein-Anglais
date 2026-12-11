import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 14,
  title: "Present perfect or past simple? (2)",
  summary: { en: "Use the present perfect with time periods that continue to now (today, this year) and the past simple with finished periods." },
  lesson: [
    {
      title: "Unfinished and finished periods",
      en: "With today, this morning, this week, this year we can use the present perfect if the period is not finished, and the past simple if it is finished.",
      table: [
        ["Present perfect (period not finished)", "Past simple (period finished)"],
        ["I’ve drunk four coffees today.", "I drank four coffees yesterday."],
        ["Have you had a holiday this year?", "Did you have a holiday last year?"],
        ["I haven’t seen Tom this morning. (It is still morning.)", "I didn’t see Tom this morning. (It is now afternoon.)"],
      ],
      examples: [
        { en: "It has been very cold this winter. (winter is not over)" },
        { en: "It was very cold last winter." },
      ],
    },
    {
      title: "Life experience and the present perfect with numbers",
      en: "We use the present perfect to talk about the number of times something has happened up to now. If the person is dead or the period is finished, use the past simple.",
      examples: [
        { en: "Daniel has run five marathons. (He is still running.)" },
        { en: "My grandmother ran five marathons. (She is no longer alive.)" },
        { en: "I’ve read that book three times." },
        { en: "Have you ever been in a hot-air balloon? — Yes, I went in one last year." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the present perfect or past simple." },
      items: [
        { prompt: "I ___ (not / see) Kate this week. Is she ill?", blanks: [["haven’t seen", "have not seen", "haven't seen"]] },
        { prompt: "I ___ (not / see) Kate last week.", blanks: [["didn’t see", "did not see", "didn't see"]] },
        { prompt: "How many matches ___ the team ___ (win) this season?", blanks: [["has"], ["won"]] },
        { prompt: "We ___ (have) a lot of rain last month.", blanks: [["had"]] },
        { prompt: "I ___ (be) to Morocco three times.", blanks: [["have been", "’ve been", "'ve been"]] },
        { prompt: "My great-grandfather ___ (travel) all over the world.", blanks: [["travelled", "traveled"]] },
        { prompt: "___ you ___ (speak) to the manager this morning? It’s only 10 a.m.", blanks: [["Have"], ["spoken"]] },
        { prompt: "It’s 6 p.m. ___ you ___ (speak) to the manager this morning?", blanks: [["Did"], ["speak"]] },
        { prompt: "She ___ (write) four books so far.", blanks: [["has written", "’s written"]] },
        { prompt: "The weather ___ (be) terrible this summer.", blanks: [["has been", "’s been"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ much this week — I’m too busy.", options: ["didn’t sleep", "haven’t slept", "don’t sleep", "wasn’t sleeping"], answer: 1 },
        { prompt: "Last year we ___ to Turkey.", options: ["have been", "went", "have gone", "were going"], answer: 1 },
        { prompt: "It’s 8 p.m. I ___ a lot of work today.", options: ["did", "’ve done", "do", "was doing"], answer: 1 },
        { prompt: "My uncle ___ the guitar for fifty years. He died last year.", options: ["has played", "played", "plays", "has been playing"], answer: 1 },
        { prompt: "___ a holiday this year?", options: ["Did you have", "Have you had", "Do you have", "Were you having"], answer: 1 },
        { prompt: "I ___ my parents twice last month.", options: ["have visited", "visited", "visit", "’ve been visiting"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have seen a great film last night.", answers: ["I saw a great film last night."] },
        { prompt: "Did you see my sister today? She was looking for you. It’s only 11 a.m.", answers: ["Have you seen my sister today? She was looking for you. It’s only 11 a.m."] },
        { prompt: "She has died in 1998.", answers: ["She died in 1998."] },
        { prompt: "We have had a test last Monday.", answers: ["We had a test last Monday."] },
        { prompt: "I didn’t have any messages this week so far.", answers: ["I haven’t had any messages this week so far.", "I have not had any messages this week so far."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Answer with the present perfect and the number given." },
      items: [
        { prompt: "How many times have you been to New York? (twice)", answers: ["I have been to New York twice.", "I’ve been to New York twice."] },
        { prompt: "How many cakes has she made today? (three)", answers: ["She has made three cakes today.", "She’s made three cakes today."] },
        { prompt: "How many films have you seen this month? (five)", answers: ["I have seen five films this month.", "I’ve seen five films this month."] },
        { prompt: "How many emails have you written this morning? (ten)", answers: ["I have written ten emails this morning.", "I’ve written ten emails this morning."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "haven’t", "done", "much", "today."] },
        { words: ["Did", "you", "enjoy", "your holiday", "last year?"] },
        { words: ["She’s", "visited", "Japan", "three times."] },
        { words: ["It", "rained", "a lot", "last week."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Have you seen Tom today?", "No, not yet. I’ll call him later."],
        ["Did you see Tom yesterday?", "Yes, at the gym."],
        ["How many times have you flown?", "About twenty times."],
        ["Did your grandfather fly a lot?", "Yes, he was a pilot."],
        ["Has it been a good year for you?", "Yes, so far it’s been great."],
      ],
    },
  ],
})
