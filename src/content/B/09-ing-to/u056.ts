import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 56,
  title: "Verb + -ing or to (1): remember, regret, forget",
  summary: { en: "Some verbs (remember, forget, regret, stop, go on) can be followed by -ing or to-infinitive with a different meaning." },
  lesson: [
    {
      title: "Remember, forget, regret",
      en: "Remember / forget + -ing = a memory of something done before. Remember / forget + to-infinitive = an action you need to do. Regret + -ing = be sorry about something done; regret + to (say/tell/inform) = be sorry to give bad news.",
      table: [
        ["+ -ing (before)", "+ to-infinitive (after / necessary)"],
        ["I remember locking the door. (I locked it — I remember it.)", "Remember to lock the door. (Don’t forget to do it.)"],
        ["I’ll never forget meeting her.", "Don’t forget to call me."],
        ["I regret saying that.", "We regret to inform you that the flight is cancelled."],
      ],
      examples: [
      ],
    },
    {
      title: "Stop, go on, try",
      en: "Stop + -ing = no longer do something. Stop + to = stop in order to do something. Go on + -ing = continue the same action; go on + to = do something new next.",
      examples: [
        { en: "He stopped smoking. (He doesn’t smoke now.)" },
        { en: "He stopped to smoke. (He stopped walking so that he could smoke.)" },
        { en: "She went on talking for an hour." },
        { en: "After university, she went on to become a lawyer." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form or the to-infinitive." },
      items: [
        { prompt: "Did you remember ___ (post) the letter?", blanks: [["to post"]] },
        { prompt: "I remember ___ (go) to the zoo when I was little.", blanks: [["going"]] },
        { prompt: "I’ll never forget ___ (see) the sea for the first time.", blanks: [["seeing"]] },
        { prompt: "Don’t forget ___ (feed) the cat.", blanks: [["to feed"]] },
        { prompt: "I regret ___ (not / study) harder at school.", blanks: [["not studying", "not having studied"]] },
        { prompt: "We regret ___ (tell) you that the course is full.", blanks: [["to tell"]] },
        { prompt: "He stopped ___ (drink) coffee because it kept him awake.", blanks: [["drinking"]] },
        { prompt: "On the way home we stopped ___ (buy) some bread.", blanks: [["to buy"]] },
        { prompt: "She went on ___ (talk) even though nobody was listening.", blanks: [["talking"]] },
        { prompt: "After the introduction, the speaker went on ___ (explain) the plan.", blanks: [["to explain"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I remember ___ her at a party years ago.", options: ["to meet", "meeting", "meet", "met"], answer: 1 },
        { prompt: "Please remember ___ the windows before you leave.", options: ["closing", "to close", "close", "closed"], answer: 1 },
        { prompt: "We stopped ___ a photo of the view.", options: ["taking", "to take", "take", "took"], answer: 1 },
        { prompt: "I regret ___ him my password.", options: ["to give", "giving", "give", "gave"], answer: 1 },
        { prompt: "He forgot ___ the tickets, so we couldn’t get in.", options: ["bringing", "to bring", "bring", "brought"], answer: 1 },
        { prompt: "After leaving school, she went on ___ a famous writer.", options: ["becoming", "to become", "become", "became"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I remember to visit this place as a child.", answers: ["I remember visiting this place as a child."] },
        { prompt: "Don’t forget locking the door.", answers: ["Don’t forget to lock the door."] },
        { prompt: "She stopped to eat meat ten years ago.", answers: ["She stopped eating meat ten years ago."] },
        { prompt: "I regret to lie to you yesterday.", answers: ["I regret lying to you yesterday.", "I regret having lied to you yesterday."] },
        { prompt: "He went on to work until midnight. (= continued)", answers: ["He went on working until midnight."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "I locked the door. I can remember it. (remember)", answers: ["I remember locking the door."] },
        { prompt: "I must buy milk. I mustn’t forget. (forget)", answers: ["I mustn’t forget to buy milk.", "Don’t forget to buy milk."] },
        { prompt: "I’m sorry I sold my old car. (regret)", answers: ["I regret selling my old car.", "I regret having sold my old car."] },
        { prompt: "He doesn’t eat sweets any more. (stop)", answers: ["He has stopped eating sweets.", "He stopped eating sweets.", "He’s stopped eating sweets."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "remember", "saying", "that."] },
        { words: ["Remember", "to", "switch off", "the lights."] },
        { words: ["We", "stopped", "to", "ask", "for directions."] },
        { words: ["She", "went", "on", "to", "win the final."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentences with their meanings." },
      pairs: [
        ["I stopped smoking.", "I don’t smoke any more."],
        ["I stopped to smoke.", "I paused in order to smoke."],
        ["I remember phoning her.", "I phoned her and I recall it."],
        ["I remembered to phone her.", "I didn’t forget to phone her."],
        ["I regret to tell you this.", "I’m sorry, but I have bad news."],
      ],
    },
  ],
})
