import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 1,
  title: "Present continuous: what is happening now",
  summary: { en: "Use the present continuous (am/is/are + -ing) for actions in progress now or around now, and for changing situations." },
  lesson: [
    {
      title: "Form and main use",
      en: "The present continuous is am/is/are + verb-ing. We use it for something that is happening at the moment of speaking: the action has started but has not finished.",
      table: [
        ["Positive", "Negative", "Question"],
        ["I am (I’m) working", "I’m not working", "Am I working?"],
        ["he/she/it is working", "he isn’t working", "Is she working?"],
        ["we/you/they are working", "they aren’t working", "Are you working?"],
      ],
      examples: [
        { en: "Please be quiet — the baby is sleeping." },
        { en: "“Where’s Leo?” “He’s having a shower.”" },
        { en: "It isn’t raining any more, so we can go out." },
      ],
    },
    {
      title: "Around now, temporary situations and change",
      en: "We also use it for actions in progress around now, even if not at this exact moment, and for temporary situations. With words like getting, changing, rising, improving it describes a situation that is changing.\n\nSpelling: write → writing (drop -e), stop → stopping (double the consonant after one short stressed vowel), lie → lying.",
      examples: [
        { en: "I’m reading a great novel at the moment. (not necessarily right now)" },
        { en: "Mia is living with her aunt until she finds a flat." },
        { en: "The climate is getting warmer." },
        { en: "Prices are rising faster than wages this year." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present continuous of the verb in brackets." },
      items: [
        { prompt: "Can you turn the music down? I ___ (try) to concentrate.", blanks: [["am trying", "’m trying", "'m trying"]] },
        { prompt: "Look! Those two dogs ___ (fight) again.", blanks: [["are fighting", "’re fighting"]] },
        { prompt: "Sam can’t come to the phone — he ___ (have) lunch.", blanks: [["is having", "’s having"]] },
        { prompt: "We ___ (not / watch) this programme. Switch it off.", blanks: [["are not watching", "aren’t watching", "aren't watching", "’re not watching"]] },
        { prompt: "Why ___ you ___ (smile)? What’s funny?", blanks: [["are"], ["smiling"]] },
        { prompt: "The population of the town ___ (grow) quickly.", blanks: [["is growing", "’s growing"]] },
        { prompt: "I ___ (not / work) this week — I’m on holiday.", blanks: [["am not working", "’m not working", "'m not working"]] },
        { prompt: "___ it still ___ (snow) outside?", blanks: [["Is"], ["snowing"]] },
        { prompt: "Your English ___ (get) much better.", blanks: [["is getting", "’s getting"]] },
        { prompt: "They ___ (build) a new bridge across the river.", blanks: [["are building", "’re building"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Hurry up! Everybody ___ for you.", options: ["waits", "is waiting", "wait", "waiting"], answer: 1 },
        { prompt: "Shh! I ___ to the news.", options: ["’m listening", "listen", "listening", "am listen"], answer: 0 },
        { prompt: "The number of electric cars ___ every year.", options: ["increase", "is increasing", "are increasing", "increasing"], answer: 1 },
        { prompt: "“What ___?” “A letter to my grandmother.”", options: ["do you write", "are you writing", "you are writing", "you write"], answer: 1 },
        { prompt: "She ___ at a hotel this month while her house is being repaired.", options: ["stays", "is staying", "stay", "is stay"], answer: 1 },
        { prompt: "Be careful! You ___ coffee on the carpet.", options: ["spill", "spills", "are spilling", "is spilling"], answer: 2 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Look, it rains again.", answers: ["Look, it’s raining again.", "Look, it is raining again."] },
        { prompt: "I am siting next to the window.", answers: ["I am sitting next to the window.", "I’m sitting next to the window."] },
        { prompt: "Is your sister work today?", answers: ["Is your sister working today?"] },
        { prompt: "They’re makeing too much noise.", answers: ["They’re making too much noise.", "They are making too much noise."] },
        { prompt: "We not are going out tonight.", answers: ["We are not going out tonight.", "We aren’t going out tonight.", "We’re not going out tonight."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make questions in the present continuous." },
      items: [
        { prompt: "you / enjoy / the party", answers: ["Are you enjoying the party?"] },
        { prompt: "what / Anna / cook", answers: ["What is Anna cooking?", "What’s Anna cooking?"] },
        { prompt: "why / they / laugh", answers: ["Why are they laughing?"] },
        { prompt: "who / you / wait for", answers: ["Who are you waiting for?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "situation", "is", "getting", "worse", "every day."] },
        { words: ["I’m", "not", "feeling", "very well", "today."] },
        { words: ["Who", "is", "Laura", "talking", "to?"] },
        { words: ["More and more people", "are", "working", "from home."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Turn the oven off —", "the cake is burning."],
        ["My brother is studying law", "at university this year."],
        ["Can I call you back?", "I’m driving at the moment."],
        ["The days are getting longer", "now that it’s spring."],
        ["Don’t make a noise —", "the children are sleeping."],
      ],
    },
  ],
})
