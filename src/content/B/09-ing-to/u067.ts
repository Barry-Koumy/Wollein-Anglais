import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 67,
  title: "See somebody do / see somebody doing",
  summary: { en: "After see, hear, watch, feel, notice we use object + base verb (the complete action) or object + -ing (part of the action)." },
  lesson: [
    {
      title: "See somebody do / see somebody doing",
      en: "After verbs of perception (see, hear, watch, feel, notice, smell, listen to) we use object + base verb when we see the whole action from beginning to end, and object + -ing when we see part of it, in progress.",
      table: [
        ["Whole action", "Part of the action"],
        ["I saw her cross the road. (She crossed; I saw all of it.)", "I saw her crossing the road. (She was crossing.)"],
        ["I heard him close the door.", "I heard him playing the piano."],
        ["We watched them land.", "I felt something crawling up my leg."],
      ],
      examples: [
        { en: "Did you see the accident happen?" },
        { en: "I could smell something burning." },
      ],
    },
    {
      title: "Notes",
      en: "For short actions, both forms are often possible: I heard a dog bark / barking. For long actions in progress, -ing is more natural. In the passive, see/hear + to-infinitive is used: He was seen to leave.",
      examples: [
        { en: "I heard someone shout. (one shout)" },
        { en: "I heard people shouting all night. (continuing)" },
        { en: "I noticed a man standing by the door." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the base verb or the -ing form of the verb in brackets." },
      items: [
        { prompt: "I saw him ___ (get) into a taxi and drive away.", blanks: [["get"]] },
        { prompt: "We watched the children ___ (play) in the park for a while.", blanks: [["playing"]] },
        { prompt: "Did you hear the phone ___ (ring)? It rang twice.", blanks: [["ring"]] },
        { prompt: "I could smell something ___ (burn) in the kitchen.", blanks: [["burning"]] },
        { prompt: "She felt the ground ___ (shake) under her feet.", blanks: [["shake", "shaking"]] },
        { prompt: "I noticed a man ___ (look) at me.", blanks: [["looking"]] },
        { prompt: "We heard the bomb ___ (explode).", blanks: [["explode"]] },
        { prompt: "I heard someone ___ (sing) in the next room.", blanks: [["singing"]] },
        { prompt: "Did you see her ___ (fall)?", blanks: [["fall"]] },
        { prompt: "I watched the sun ___ (set) over the sea.", blanks: [["set", "setting"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I saw the thief ___ out of the window — he climbed out and disappeared.", options: ["to climb", "climb", "climbed", "climbs"], answer: 1 },
        { prompt: "I heard two people ___ outside. They talked for hours.", options: ["to argue", "arguing", "argue at", "argued"], answer: 1 },
        { prompt: "She felt someone ___ her arm.", options: ["to touch", "touch", "touched", "touches"], answer: 1 },
        { prompt: "We could hear the rain ___ on the roof.", options: ["to fall", "falling", "fell", "falls"], answer: 1 },
        { prompt: "He was seen ___ the building at 10 p.m.", options: ["leave", "to leave", "leaving to", "left"], answer: 1 },
        { prompt: "Did you notice anyone ___ near the car?", options: ["to stand", "standing", "stood", "stands"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I saw him to leave the house.", answers: ["I saw him leave the house.", "I saw him leaving the house."] },
        { prompt: "I heard her sings in the shower.", answers: ["I heard her singing in the shower.", "I heard her sing in the shower."] },
        { prompt: "We watched the plane to land.", answers: ["We watched the plane land.", "We watched the plane landing."] },
        { prompt: "I could smell something burnt in the oven right now.", answers: ["I could smell something burning in the oven right now."] },
        { prompt: "She noticed a man stood near the door.", answers: ["She noticed a man standing near the door."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences with the verb in the correct form." },
      items: [
        { prompt: "Tom went out. I saw him. (I saw…)", answers: ["I saw Tom go out.", "I saw Tom going out."] },
        { prompt: "A dog was barking. I heard it. (I heard…)", answers: ["I heard a dog barking."] },
        { prompt: "Something was crawling on my neck. I felt it. (I felt…)", answers: ["I felt something crawling on my neck."] },
        { prompt: "The car crashed into the wall. We saw it. (We saw…)", answers: ["We saw the car crash into the wall."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "heard", "someone", "knocking", "at the door."] },
        { words: ["We", "saw", "him", "score", "the goal."] },
        { words: ["She", "felt", "the baby", "move."] },
        { words: ["I", "watched", "them", "playing", "tennis."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I heard the glass", "break."],
        ["I saw a woman", "waiting at the bus stop."],
        ["We could smell coffee", "brewing in the kitchen."],
        ["I felt my phone", "vibrate in my pocket."],
        ["They watched the team", "win the final."],
      ],
    },
  ],
})
