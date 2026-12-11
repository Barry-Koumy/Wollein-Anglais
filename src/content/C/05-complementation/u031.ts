import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 31,
  title: "Verb + -ing or infinitive (2): meaning differences",
  summary: { en: "Learn verbs that change meaning with -ing or to-infinitive: remember, forget, stop, try, regret, go on, mean, need." },
  lesson: [
    {
      title: "Remember, forget, regret",
      en: "With -ing, these verbs refer to an action that happened before; with to-infinitive, to an action that follows.",
      table: [
        ["+ -ing (earlier action)", "+ to-infinitive (later action)"],
        ["I remember locking the door. (I locked it and I remember that.)", "Remember to lock the door. (Don’t forget to do it.)"],
        ["I’ll never forget meeting her.", "Don’t forget to call me."],
        ["I regret telling him. (I told him and I’m sorry.)", "We regret to inform you that… (formal: we are sorry to tell you now)"],
      ],
      examples: [
      ],
    },
    {
      title: "Stop, try, go on, mean, need",
      en: "These verbs also change their meaning depending on the form that follows.",
      table: [
        ["Verb", "+ -ing", "+ to-infinitive"],
        ["stop", "stop an activity: He stopped smoking.", "stop in order to: He stopped to smoke a cigarette."],
        ["try", "do it as an experiment: Try adding some salt.", "make an effort: I tried to open the window, but it was stuck."],
        ["go on", "continue the same: She went on talking.", "move to something new: She went on to become a judge."],
        ["mean", "involve: The new job means travelling a lot.", "intend: I didn’t mean to hurt you."],
        ["need", "passive meaning: The car needs washing.", "active: I need to wash the car."],
      ],
      examples: [
        { en: "Verbs of perception (see, hear, watch, feel) + object + -ing = an action in progress; + bare infinitive = the complete action: I saw him crossing the road. / I saw him cross the road." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form or to-infinitive of the verb in brackets." },
      items: [
        { prompt: "Please remember ___ (post) this letter.", blanks: [["to post"]] },
        { prompt: "I remember ___ (see) this film when I was a child.", blanks: [["seeing"]] },
        { prompt: "We stopped ___ (buy) some petrol.", blanks: [["to buy"]] },
        { prompt: "He stopped ___ (work) when he was 65.", blanks: [["working"]] },
        { prompt: "I tried ___ (lift) the box, but it was too heavy.", blanks: [["to lift"]] },
        { prompt: "If you can’t sleep, try ___ (drink) a glass of warm milk.", blanks: [["drinking"]] },
        { prompt: "I regret ___ (not / study) harder at school.", blanks: [["not studying", "not having studied"]] },
        { prompt: "I didn’t mean ___ (upset) you.", blanks: [["to upset"]] },
        { prompt: "After her degree, she went on ___ (do) a PhD.", blanks: [["to do"]] },
        { prompt: "This shirt needs ___ (iron).", blanks: [["ironing", "to be ironed"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’ll never forget ___ the Eiffel Tower for the first time.", options: ["to see", "seeing", "see", "seen"], answer: 1 },
        { prompt: "Don’t forget ___ the lights off.", options: ["turning", "to turn", "turn", "turned"], answer: 1 },
        { prompt: "We regret ___ you that the flight is cancelled.", options: ["informing", "to inform", "inform", "informed"], answer: 1 },
        { prompt: "She went on ___ for hours. Nobody could stop her.", options: ["to talk", "talking", "talk", "talked"], answer: 1 },
        { prompt: "Being a doctor means ___ long hours.", options: ["to work", "working", "work", "worked"], answer: 1 },
        { prompt: "I heard someone ___ the piano as I walked past.", options: ["to play", "playing", "played", "plays"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I remember to meet her at a party years ago.", answers: ["I remember meeting her at a party years ago."] },
        { prompt: "Did you remember locking the car? It’s open.", answers: ["Did you remember to lock the car? It’s open."] },
        { prompt: "I stopped to smoke ten years ago. I don’t smoke now.", answers: ["I stopped smoking ten years ago. I don’t smoke now."] },
        { prompt: "I didn’t mean hurting you.", answers: ["I didn’t mean to hurt you."] },
        { prompt: "The windows need to clean.", answers: ["The windows need cleaning.", "The windows need to be cleaned."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "I’m sorry I said that. (regret)", answers: ["I regret saying that.", "I regret having said that."] },
        { prompt: "He paused his walk so that he could talk to me. (stopped)", answers: ["He stopped to talk to me."] },
        { prompt: "She continued working without a break. (went on)", answers: ["She went on working without a break."] },
        { prompt: "Don’t forget: call the bank tomorrow. (remember)", answers: ["Remember to call the bank tomorrow."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "remember", "locking", "the door."] },
        { words: ["Try", "turning", "it", "off", "and on again."] },
        { words: ["She", "stopped", "to", "tie", "her shoelace."] },
        { words: ["I", "regret", "not", "telling", "her."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I tried to call you,", "but your phone was off."],
        ["If the door won’t open,", "try pushing it harder."],
        ["I’ll never forget", "winning my first race."],
        ["Remember to take", "your keys with you."],
        ["Taking the job would mean", "moving to another city."],
      ],
    },
  ],
})
