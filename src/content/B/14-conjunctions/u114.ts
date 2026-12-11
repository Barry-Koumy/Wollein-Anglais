import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 114,
  title: "In case",
  summary: { en: "Use in case to talk about doing something as a precaution because something might happen." },
  lesson: [
    {
      title: "In case",
      en: "We do something in case something happens = because it might happen. After in case we use the present for the future. We use in case + past for past situations.",
      examples: [
        { en: "Take an umbrella in case it rains." },
        { en: "I’ll write down the address in case I forget it." },
        { en: "I took my phone charger in case my battery died." },
        { en: "In case is different from if: Take an umbrella in case it rains (do it now). / Take an umbrella if it rains (only if it is raining)." },
      ],
    },
    {
      title: "In case of",
      en: "In case of + noun is used mainly on signs and notices, meaning “if there is…”. Just in case = as a precaution, without a clause.",
      table: [
        ["Structure", "Example"],
        ["in case + clause", "Leave a key in case you get locked out."],
        ["in case of + noun", "In case of fire, use the stairs."],
        ["just in case", "I don’t think it’ll rain, but I’ll take a coat just in case."],
      ],
      examples: [
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in case or if." },
      items: [
        { prompt: "I’ll take some sandwiches ___ we get hungry.", blanks: [["in case"]] },
        { prompt: "Call me ___ you need any help.", blanks: [["if"]] },
        { prompt: "Write down my number ___ you lose your phone.", blanks: [["in case"]] },
        { prompt: "___ of emergency, break the glass.", blanks: [["In case"]] },
        { prompt: "I bought extra bread ___ friends come for dinner.", blanks: [["in case"]] },
        { prompt: "We’ll stay at home ___ it rains. (only when it rains)", blanks: [["if"]] },
        { prompt: "Take your passport ___ they ask for ID.", blanks: [["in case"]] },
        { prompt: "I’ll give you my email ___ you have any questions later.", blanks: [["in case"]] },
        { prompt: "I’ll lend you some money ___ you need it. (you need it now? I’ll give it)", blanks: [["if"]] },
        { prompt: "I always carry a map, just ___ case.", blanks: [["in"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Take a jumper ___ it gets cold.", options: ["if", "in case", "in case of", "unless"], answer: 1 },
        { prompt: "___ fire, do not use the lift.", options: ["In case", "In case of", "If", "Just in case"], answer: 1 },
        { prompt: "I’ll take my phone ___ I need to call you.", options: ["in case of", "in case", "if not", "unless"], answer: 1 },
        { prompt: "I don’t think we’ll need it, but bring it ___.", options: ["if", "just in case", "in case of", "unless"], answer: 1 },
        { prompt: "I made a copy of the file ___ the computer crashed.", options: ["if", "in case", "in case of", "unless"], answer: 1 },
        { prompt: "We’ll start without him ___ he’s late.", options: ["in case of", "if", "just in case", "in case if"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Take an umbrella in case it will rain.", answers: ["Take an umbrella in case it rains."] },
        { prompt: "In case fire, call 112.", answers: ["In case of fire, call 112."] },
        { prompt: "I took a book in case of I got bored.", answers: ["I took a book in case I got bored."] },
        { prompt: "I’ll buy more milk in case if we run out.", answers: ["I’ll buy more milk in case we run out."] },
        { prompt: "Bring some money just in case of.", answers: ["Bring some money just in case."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using in case." },
      items: [
        { prompt: "It might rain, so take a coat.", answers: ["Take a coat in case it rains."] },
        { prompt: "You might get hungry. Take some food.", answers: ["Take some food in case you get hungry."] },
        { prompt: "I might forget, so I’ll write it down.", answers: ["I’ll write it down in case I forget."] },
        { prompt: "The shops might be closed, so I bought food yesterday.", answers: ["I bought food yesterday in case the shops were closed."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Take", "some", "water", "in case", "you get thirsty."] },
        { words: ["In case", "of", "emergency,", "call this number."] },
        { words: ["I’ll", "bring", "a", "coat", "just in case."] },
        { words: ["She", "left", "early", "in case", "the roads were busy."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Take a torch", "in case it gets dark."],
        ["I saved the document", "in case the computer crashed."],
        ["In case of fire,", "leave the building immediately."],
        ["Keep this number", "in case you need a taxi."],
        ["Buy two tickets", "in case Sam wants to come."],
      ],
    },
  ],
})
