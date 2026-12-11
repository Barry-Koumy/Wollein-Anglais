import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 9,
  title: "Will or be going to: finer distinctions",
  summary: { en: "Choose between will and be going to for predictions, decisions, and formal or conditional contexts." },
  lesson: [
    {
      title: "Predictions",
      en: "Both will and be going to are used for predictions. Be going to is preferred when there is present evidence that something is about to happen. Will is common for predictions based on opinion or experience, often with think, expect, probably.",
      table: [
        ["be going to (evidence now)", "will (opinion / belief)"],
        ["Look at those clouds — it’s going to rain.", "I think it’ll rain later."],
        ["She’s going to faint! Catch her!", "You’ll love the film — it’s brilliant."],
      ],
      examples: [
        { en: "The economy is going to grow this year — the figures are already strong." },
        { en: "Prices will probably go up again next year." },
      ],
    },
    {
      title: "Decisions and intentions",
      en: "We use will for a decision made at the moment of speaking, offers, promises and threats. We use be going to for a decision already made before speaking.",
      examples: [
        { en: "“The phone’s ringing.” “I’ll get it.” (instant decision)" },
        { en: "I’m going to apply for that job. I decided last night. (plan)" },
        { en: "I’ll help you with that box. (offer)" },
        { en: "I won’t tell anyone, I promise." },
      ],
    },
    {
      title: "Formal contexts and conditionals",
      en: "In formal announcements we usually use will. In the main clause of a conditional, we normally use will; be going to is possible when the result is a firm intention or certain consequence.",
      examples: [
        { en: "The meeting will begin at 10 a.m." },
        { en: "If you press that button, the alarm will go off." },
        { en: "If he says that again, I’m going to leave. (intention)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with will or be going to and the verb in brackets." },
      items: [
        { prompt: "Look out! That ladder ___ (fall)!", blanks: [["is going to fall", "’s going to fall"]] },
        { prompt: "“I’m cold.” “I ___ (close) the window.”", blanks: [["’ll close", "will close"]] },
        { prompt: "We ___ (move) house in June. We’ve already found a buyer.", blanks: [["are going to move", "’re going to move", "are moving"]] },
        { prompt: "I promise I ___ (pay) you back tomorrow.", blanks: [["’ll pay", "will pay"]] },
        { prompt: "The next train ___ (depart) from platform 4.", blanks: [["will depart"]] },
        { prompt: "I think Brazil ___ (win) the next World Cup.", blanks: [["will win", "’ll win"]] },
        { prompt: "She’s pregnant. She ___ (have) a baby in May.", blanks: [["’s going to have", "is going to have", "’s having", "is having"]] },
        { prompt: "“What are your plans for the summer?” “I ___ (work) in a hotel.”", blanks: [["’m going to work", "am going to work", "’m working"]] },
        { prompt: "Don’t worry. I ___ (not / tell) anyone.", blanks: [["won’t tell", "will not tell"]] },
        { prompt: "If you don’t hurry, you ___ (miss) the bus.", blanks: [["’ll miss", "will miss"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "The sky is very dark. It ___.", options: ["will rain", "is going to rain", "rains", "rained"], answer: 1 },
        { prompt: "“There’s no milk.” “Oh, I ___ some.”", options: ["am going to get", "’ll get", "get", "got"], answer: 1 },
        { prompt: "The ceremony ___ at noon.", options: ["is going to start it", "will start", "starts it", "starting"], answer: 1 },
        { prompt: "I’ve decided. I ___ a new car.", options: ["will buy", "’m going to buy", "buy", "bought"], answer: 1 },
        { prompt: "I expect she ___ late again.", options: ["is going to being", "will be", "is", "being"], answer: 1 },
        { prompt: "Careful! You ___ that vase!", options: ["will break", "’re going to break", "break", "broke"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I can’t come tonight. I will visit my grandmother. I arranged it last week.", answers: ["I can’t come tonight. I’m going to visit my grandmother. I arranged it last week.", "I can’t come tonight. I’m visiting my grandmother. I arranged it last week."] },
        { prompt: "“The phone’s ringing.” “I’m going to answer it.” (instant decision)", answers: ["“The phone’s ringing.” “I’ll answer it.”"] },
        { prompt: "Watch out! You will hit that car!", answers: ["Watch out! You’re going to hit that car!"] },
        { prompt: "I think it is raining tomorrow.", answers: ["I think it will rain tomorrow.", "I think it’s going to rain tomorrow."] },
        { prompt: "I’ll to call you later.", answers: ["I’ll call you later."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using will or be going to." },
      items: [
        { prompt: "I plan to study medicine. (going to)", answers: ["I’m going to study medicine.", "I am going to study medicine."] },
        { prompt: "I offer to carry your bag. (I’ll)", answers: ["I’ll carry your bag."] },
        { prompt: "I’m sure you’ll like the hotel. (You will)", answers: ["You will like the hotel.", "You’ll like the hotel."] },
        { prompt: "I can see he’s about to fall asleep. (going to)", answers: ["He’s going to fall asleep.", "He is going to fall asleep."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "give", "you", "a", "lift."] },
        { words: ["It’s", "going", "to", "be", "a hot day."] },
        { words: ["The", "shop", "will", "close", "at six."] },
        { words: ["We’re", "going", "to", "paint", "the kitchen."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’ve bought some paint.", "I’m going to decorate the bedroom."],
        ["“It’s heavy.”", "“I’ll help you carry it.”"],
        ["Look at the traffic!", "We’re going to be late."],
        ["I think the new restaurant", "will be a success."],
        ["Passengers for flight BA 302", "will board at gate 12."],
      ],
    },
  ],
})
