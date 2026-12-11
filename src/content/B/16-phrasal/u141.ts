import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 141,
  title: "Phrasal verbs with on and off (2)",
  summary: { en: "Learn more phrasal verbs with on and off: carry on, get on (with), keep on, drop off, show off, get off, set off, see off." },
  lesson: [
    {
      title: "On = continue",
      en: "On often means continuing. Carry on / go on / keep on = continue. Keep on doing = do something repeatedly. Get on with = continue working at something, or have a good relationship with somebody.",
      table: [
        ["Phrasal verb", "Meaning"],
        ["carry on / go on", "continue"],
        ["keep on (doing)", "continue, repeat"],
        ["get on (with somebody)", "have a good relationship"],
        ["get on with (something)", "continue doing a task"],
      ],
      examples: [
        { en: "Carry on — I didn’t mean to interrupt." },
        { en: "She keeps on asking me questions." },
        { en: "I get on well with my colleagues." },
        { en: "Stop talking and get on with your work!" },
      ],
    },
    {
      title: "Off = leave, separate",
      en: "Set off = start a journey. See somebody off = go to the station / airport to say goodbye. Drop somebody off = take somebody somewhere in a car and leave them. Show off = try to impress people. Doze off = fall asleep.",
      examples: [
        { en: "We set off early to avoid the traffic." },
        { en: "My parents came to the airport to see me off." },
        { en: "Can you drop me off at the station?" },
        { en: "He’s always showing off his new car." },
        { en: "I dozed off during the film." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with on or off." },
      items: [
        { prompt: "We set ___ at dawn.", blanks: [["off"]] },
        { prompt: "Do you get ___ well with your sister?", blanks: [["on"]] },
        { prompt: "Just carry ___ with what you were doing.", blanks: [["on"]] },
        { prompt: "Can you drop me ___ at the corner?", blanks: [["off"]] },
        { prompt: "He keeps ___ calling me at night.", blanks: [["on"]] },
        { prompt: "Stop showing ___! Nobody is impressed.", blanks: [["off"]] },
        { prompt: "I came to the station to see my friend ___.", blanks: [["off"]] },
        { prompt: "Let’s get ___ with the meeting. We’re late.", blanks: [["on"]] },
        { prompt: "I dozed ___ in front of the TV.", blanks: [["off"]] },
        { prompt: "Go ___. What happened next?", blanks: [["on"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I don’t ___ my neighbours. We often argue.", options: ["get off with", "get on with", "get on to", "get off to"], answer: 1 },
        { prompt: "We ___ for the beach at 7 a.m.", options: ["set on", "set off", "took on", "put off"], answer: 1 },
        { prompt: "She ___ making the same mistake.", options: ["keeps off", "keeps on", "carries off", "gets on"], answer: 1 },
        { prompt: "My dad ___ me ___ at school every morning.", options: ["drops / on", "drops / off", "puts / off", "takes / on"], answer: 1 },
        { prompt: "Why does he always ___ in class?", options: ["show on", "show off", "get off", "go off"], answer: 1 },
        { prompt: "Please ___ reading. I’ll wait.", options: ["carry off", "carry on", "set on", "get off"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I get off well with my boss.", answers: ["I get on well with my boss."] },
        { prompt: "We set on at six in the morning.", answers: ["We set off at six in the morning."] },
        { prompt: "Keep off trying — you’ll get it right.", answers: ["Keep on trying — you’ll get it right."] },
        { prompt: "She dropped on me at the airport.", answers: ["She dropped me off at the airport."] },
        { prompt: "Please carry off with your work.", answers: ["Please carry on with your work."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with on or off." },
      items: [
        { prompt: "We have a good relationship. (get on)", answers: ["We get on well.", "We get on well with each other."] },
        { prompt: "Continue walking until you see the bridge. (carry on)", answers: ["Carry on walking until you see the bridge."] },
        { prompt: "We started our journey at 5 a.m. (set off)", answers: ["We set off at 5 a.m."] },
        { prompt: "He fell asleep on the sofa. (doze off)", answers: ["He dozed off on the sofa."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "set", "off", "after breakfast."] },
        { words: ["She", "gets", "on", "with", "everyone."] },
        { words: ["Can", "you", "drop", "me", "off here?"] },
        { words: ["They", "kept", "on", "talking."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["set off", "start a journey"],
        ["see someone off", "say goodbye at the station or airport"],
        ["show off", "try to impress people"],
        ["get on with someone", "have a good relationship"],
        ["keep on", "continue doing something"],
      ],
    },
  ],
})
