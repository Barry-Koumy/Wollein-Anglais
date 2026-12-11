import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 61,
  title: "Be used to / get used to",
  summary: { en: "Use be used to doing (= be familiar with) and get used to doing (= become familiar with); don’t confuse them with used to do." },
  lesson: [
    {
      title: "Be used to / get used to",
      en: "I’m used to something = it is not new or strange for me. I’m getting used to something = it is becoming less strange. In both, to is a preposition, so it is followed by a noun or -ing.",
      table: [
        ["Form", "Meaning", "Example"],
        ["be used to + -ing / noun", "familiar with", "I’m used to driving on the left."],
        ["get used to + -ing / noun", "become familiar with", "It took me a year to get used to the climate."],
        ["used to + base verb", "past habit", "I used to live in Dublin."],
      ],
      examples: [
        { en: "She’s a nurse, so she’s used to working at night." },
        { en: "At first I wasn’t used to the noise, but I got used to it." },
        { en: "You’ll soon get used to living here." },
      ],
    },
    {
      title: "Compare carefully",
      en: "I used to work at night = I worked at night in the past, but I don’t now. I’m used to working at night = working at night is normal for me now. Be/get used to can be in any tense.",
      examples: [
        { en: "When we moved to Canada, we weren’t used to the cold." },
        { en: "He has never got used to getting up early." },
        { en: "Will you ever get used to it?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with be used to, get used to or used to in the correct form." },
      items: [
        { prompt: "I’ve lived here for years, so I ___ the noise.", blanks: [["am used to", "’m used to", "'m used to"]] },
        { prompt: "I ___ play football, but I stopped years ago.", blanks: [["used to"]] },
        { prompt: "Don’t worry, you’ll soon ___ the new system.", blanks: [["get used to"]] },
        { prompt: "She ___ (not) working at weekends, so she finds it hard.", blanks: [["isn’t used to", "is not used to", "isn't used to"]] },
        { prompt: "It took him months to ___ living alone.", blanks: [["get used to"]] },
        { prompt: "When I first came here, I ___ (not) the food.", blanks: [["wasn’t used to", "was not used to", "wasn't used to"]] },
        { prompt: "We ___ live in a small flat, but now we have a house.", blanks: [["used to"]] },
        { prompt: "He’s a farmer, so he ___ getting up early.", blanks: [["is used to", "’s used to"]] },
        { prompt: "I’m slowly ___ my new job.", blanks: [["getting used to"]] },
        { prompt: "Have you ___ driving on the right yet?", blanks: [["got used to", "gotten used to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’m used to ___ in noisy places.", options: ["work", "working", "worked", "to work"], answer: 1 },
        { prompt: "I ___ smoke, but I gave up.", options: ["am used to", "used to", "get used to", "was used to"], answer: 1 },
        { prompt: "It’s hard to ___ a new language at first.", options: ["used to", "get used to", "be use to", "using to"], answer: 1 },
        { prompt: "She isn’t used to ___ so many people.", options: ["meet", "meeting", "met", "to meet"], answer: 1 },
        { prompt: "They ___ live in Paris, didn’t they?", options: ["are used to", "used to", "got used to", "use to"], answer: 1 },
        { prompt: "You’ll ___ it after a few weeks.", options: ["be used", "get used to", "used to", "use to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’m used to get up early.", answers: ["I’m used to getting up early.", "I am used to getting up early."] },
        { prompt: "She used to working nights. Now she works days.", answers: ["She used to work nights. Now she works days."] },
        { prompt: "I can’t get used to live here.", answers: ["I can’t get used to living here."] },
        { prompt: "He is used to drive on the left.", answers: ["He is used to driving on the left.", "He’s used to driving on the left."] },
        { prompt: "We didn’t used to eat spicy food.", answers: ["We didn’t use to eat spicy food."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "Working at night isn’t strange for me. (be used to)", answers: ["I’m used to working at night.", "I am used to working at night."] },
        { prompt: "Living in a city was strange for him at first, but not now. (got used to)", answers: ["He got used to living in a city.", "He has got used to living in a city."] },
        { prompt: "In the past I drank a lot of coffee. (used to)", answers: ["I used to drink a lot of coffee."] },
        { prompt: "Cold weather is new for her. (isn’t used to)", answers: ["She isn’t used to cold weather.", "She is not used to cold weather."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "not", "used", "to", "this heat."] },
        { words: ["You’ll", "get", "used", "to", "it."] },
        { words: ["She", "used", "to", "live", "in Spain."] },
        { words: ["He’s", "getting", "used", "to", "his new school."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I used to", "have long hair."],
        ["I’m used to", "working long hours."],
        ["I can’t get used to", "the food here."],
        ["I’m getting used to", "my new glasses."],
        ["When I lived in Norway, I got used to", "the long winters."],
      ],
    },
  ],
})
