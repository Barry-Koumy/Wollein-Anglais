import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 134,
  title: "Verb + preposition (3): about or of?",
  summary: { en: "Know the difference between hear about / hear of / hear from, think about / think of, dream about / dream of, remind about / remind of." },
  lesson: [
    {
      title: "Hear about, hear of, hear from",
      en: "Hear about = be told about something. Hear of = know that somebody or something exists. Hear from = receive news from somebody.",
      table: [
        ["Verb", "Meaning", "Example"],
        ["hear about", "get information", "Did you hear about the fire?"],
        ["hear of", "know it exists", "Have you heard of this singer?"],
        ["hear from", "get a message / call", "Have you heard from Tom recently?"],
      ],
      examples: [
        { en: "I’ve never heard of that town. Where is it?" },
      ],
    },
    {
      title: "Think about, think of",
      en: "Think about = consider, have in your mind. Think of = have an idea, remember, or have an opinion. Both are possible for considering a plan: I’m thinking of/about moving.",
      examples: [
        { en: "I often think about my childhood." },
        { en: "Who thought of this idea?" },
        { en: "What did you think of the film? (opinion)" },
        { en: "I can’t think of her name. (remember)" },
      ],
    },
    {
      title: "Remind about / remind of; dream about / dream of",
      en: "Remind somebody about = tell them not to forget. Remind somebody of = make them think of something similar. Dream about = when you sleep; dream of = imagine, want.",
      examples: [
        { en: "Please remind me about the meeting." },
        { en: "This song reminds me of our holiday." },
        { en: "I dreamt about you last night." },
        { en: "She dreams of becoming a singer. (She would love to.)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with about, of or from." },
      items: [
        { prompt: "Have you ever heard ___ a place called Hope Valley?", blanks: [["of"]] },
        { prompt: "I haven’t heard ___ my brother for months.", blanks: [["from"]] },
        { prompt: "Did you hear ___ the election results?", blanks: [["about"]] },
        { prompt: "What do you think ___ my new haircut?", blanks: [["of"]] },
        { prompt: "I’m thinking ___ buying a new car.", blanks: [["of", "about"]] },
        { prompt: "Please remind me ___ the dentist appointment.", blanks: [["about"]] },
        { prompt: "You remind me ___ your father.", blanks: [["of"]] },
        { prompt: "I dreamt ___ a big black dog last night.", blanks: [["about"]] },
        { prompt: "I wouldn’t dream ___ asking him for money.", blanks: [["of"]] },
        { prompt: "I can’t think ___ the word.", blanks: [["of"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Have you heard ___ Anna since she moved?", options: ["about", "from", "of", "to"], answer: 1 },
        { prompt: "This photo reminds me ___ my grandmother.", options: ["about", "of", "from", "for"], answer: 1 },
        { prompt: "I’ve never heard ___ that band.", options: ["from", "of", "about them", "to"], answer: 1 },
        { prompt: "What did you think ___ the meal?", options: ["about it", "of", "from", "for"], answer: 1 },
        { prompt: "I need to remind Tom ___ the party.", options: ["of", "about", "from", "for"], answer: 1 },
        { prompt: "I was thinking ___ you yesterday.", options: ["from", "about", "at", "to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Have you heard about Sam lately? He hasn’t called me.", answers: ["Have you heard from Sam lately? He hasn’t called me."] },
        { prompt: "This smell reminds me about the sea.", answers: ["This smell reminds me of the sea."] },
        { prompt: "What do you think about my idea? I want your opinion.", answers: ["What do you think of my idea? I want your opinion."] },
        { prompt: "I heard from the accident on the news.", answers: ["I heard about the accident on the news."] },
        { prompt: "She dreams about to be a doctor.", answers: ["She dreams of being a doctor."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb + preposition in brackets." },
      items: [
        { prompt: "Do you know that writer? (heard of)", answers: ["Have you heard of that writer?"] },
        { prompt: "Has Maria written to you? (heard from)", answers: ["Have you heard from Maria?"] },
        { prompt: "Don’t let me forget to call Mum. (remind about)", answers: ["Remind me about calling Mum.", "Remind me about the call to Mum."] },
        { prompt: "This place makes me think of Italy. (remind of)", answers: ["This place reminds me of Italy."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ve", "never", "heard", "of", "him."] },
        { words: ["Have", "you", "heard", "from", "your sister?"] },
        { words: ["She", "reminds", "me", "of", "my aunt."] },
        { words: ["What", "do", "you", "think", "of it?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I haven’t heard from Lucy", "since she went abroad."],
        ["Have you heard about", "the new rules?"],
        ["I’ve never heard of", "that restaurant."],
        ["He reminded me about", "the meeting at 3."],
        ["That song always reminds me of", "my first summer job."],
      ],
    },
  ],
})
