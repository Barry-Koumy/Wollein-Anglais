import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 140,
  title: "Phrasal verbs with on and off (1)",
  summary: { en: "Learn phrasal verbs with on and off for clothes, machines and starting or stopping: put on, take off, turn on/off, go off." },
  lesson: [
    {
      title: "Clothes and machines",
      en: "On and off are used for clothes (put on, take off, try on) and for machines and lights (turn / switch on, turn / switch off).",
      table: [
        ["on", "off"],
        ["put on (clothes) / try on", "take off (clothes, shoes)"],
        ["turn on / switch on (the TV)", "turn off / switch off"],
        ["get on (a bus, train)", "get off"],
      ],
      examples: [
        { en: "Put on a warm coat. / Put a warm coat on." },
        { en: "Can I try these jeans on?" },
        { en: "Switch off your phone during the exam." },
        { en: "We got off the bus at the market." },
      ],
    },
    {
      title: "Starting and stopping",
      en: "Go on = continue or happen. Go off = explode, ring (an alarm), or become bad (food). Call off = cancel. Put off = delay. Take off = leave the ground (a plane), or become successful.",
      examples: [
        { en: "What’s going on? (happening)" },
        { en: "The alarm went off at six." },
        { en: "The match was called off because of the rain." },
        { en: "Don’t put off your homework until tomorrow." },
        { en: "Her career really took off after that film." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with on or off." },
      items: [
        { prompt: "Can I try ___ these shoes?", blanks: [["on"]] },
        { prompt: "Please take ___ your coat and sit down.", blanks: [["off"]] },
        { prompt: "Turn ___ the light — it’s dark in here.", blanks: [["on"]] },
        { prompt: "The bomb went ___ in an empty building.", blanks: [["off"]] },
        { prompt: "We got ___ the train at the wrong station.", blanks: [["off"]] },
        { prompt: "The meeting has been called ___.", blanks: [["off"]] },
        { prompt: "What’s going ___ here? Why are you shouting?", blanks: [["on"]] },
        { prompt: "Don’t forget to switch ___ the oven when you go out.", blanks: [["off"]] },
        { prompt: "Please go ___ — I’m listening.", blanks: [["on"]] },
        { prompt: "The milk smells bad. It’s gone ___.", blanks: [["off"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Let’s ___ the trip until next month.", options: ["put on", "put off", "take off", "call on"], answer: 1 },
        { prompt: "My alarm ___ at 6 every morning.", options: ["goes on", "goes off", "takes off", "gets off"], answer: 1 },
        { prompt: "The plane ___ an hour late.", options: ["took on", "took off", "put off", "went off"], answer: 1 },
        { prompt: "It’s cold. ___ your jacket.", options: ["Put off", "Put on", "Take off", "Turn on"], answer: 1 },
        { prompt: "They ___ the wedding because the bride was ill.", options: ["called on", "called off", "put on", "turned off"], answer: 1 },
        { prompt: "Can you ___ the radio? I want to hear the news.", options: ["turn off", "turn on", "take on", "put off"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Please put off your shoes before you come in.", answers: ["Please take off your shoes before you come in.", "Please take your shoes off before you come in."] },
        { prompt: "I put on the meeting until next week.", answers: ["I put off the meeting until next week.", "I put the meeting off until next week."] },
        { prompt: "Switch on it, please.", answers: ["Switch it on, please."] },
        { prompt: "We got out of the bus at the station.", answers: ["We got off the bus at the station."] },
        { prompt: "The alarm went on at midnight and woke everyone.", answers: ["The alarm went off at midnight and woke everyone."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with on or off." },
      items: [
        { prompt: "The concert was cancelled. (called)", answers: ["The concert was called off."] },
        { prompt: "Please continue with your story. (go)", answers: ["Please go on with your story."] },
        { prompt: "I’ll delay my decision until tomorrow. (put)", answers: ["I’ll put off my decision until tomorrow.", "I’ll put my decision off until tomorrow."] },
        { prompt: "Remove your coat and relax. (take)", answers: ["Take off your coat and relax.", "Take your coat off and relax."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Can", "I", "try", "it", "on?"] },
        { words: ["Switch", "your", "phones", "off,", "please."] },
        { words: ["The", "match", "was", "called", "off."] },
        { words: ["What’s", "going", "on", "in there?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["call off", "cancel"],
        ["put off", "delay or postpone"],
        ["go on", "continue"],
        ["try on", "wear clothes to see if they fit"],
        ["go off", "explode or ring"],
      ],
    },
  ],
})
