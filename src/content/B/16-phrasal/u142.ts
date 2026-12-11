import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 142,
  title: "Phrasal verbs with up and down",
  summary: { en: "Learn phrasal verbs with up and down: sit down, stand up, pick up, put down, turn up/down, slow down, break down, let down." },
  lesson: [
    {
      title: "Up and down: movement",
      en: "Up and down often show movement: stand up / sit down, pick up / put down, go up / come down.",
      table: [
        ["up", "down"],
        ["stand up / get up", "sit down / lie down"],
        ["pick up (from the floor)", "put down"],
        ["turn up (the volume)", "turn down (the volume)"],
      ],
      examples: [
        { en: "Please sit down." },
        { en: "He picked up the baby." },
        { en: "Can you turn the music down? It’s too loud." },
      ],
    },
    {
      title: "Down: less, stop, fail",
      en: "Down can also mean reducing, stopping or failing. Slow down = go slower. Calm down = become calm. Break down = stop working (a car, a machine). Let somebody down = disappoint. Turn something down = refuse. Write down = write on paper. Cut down (on) = reduce.",
      examples: [
        { en: "Slow down! You’re driving too fast." },
        { en: "Our car broke down on the motorway." },
        { en: "I’m counting on you. Don’t let me down." },
        { en: "She was offered the job, but she turned it down." },
        { en: "I’m trying to cut down on sugar." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with up or down." },
      items: [
        { prompt: "Please write ___ your name and address.", blanks: [["down"]] },
        { prompt: "Calm ___! It’s not the end of the world.", blanks: [["down"]] },
        { prompt: "Can you turn ___ the TV? I can’t hear it.", blanks: [["up"]] },
        { prompt: "The bus broke ___ on the way to school.", blanks: [["down"]] },
        { prompt: "He picked ___ the phone and called the police.", blanks: [["up"]] },
        { prompt: "I’m trying to cut ___ on coffee.", blanks: [["down"]] },
        { prompt: "She turned ___ the job because the salary was low.", blanks: [["down"]] },
        { prompt: "Please put your bags ___ here.", blanks: [["down"]] },
        { prompt: "Everybody stood ___ when the President came in.", blanks: [["up"]] },
        { prompt: "I trusted you and you let me ___.", blanks: [["down"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The doctor told him to ___ on salt.", options: ["cut up", "cut down", "cut off", "cut out of"], answer: 1 },
        { prompt: "My computer ___ again.", options: ["broke up", "broke down", "broke out", "broke off"], answer: 1 },
        { prompt: "The music is too loud. Can you ___?", options: ["turn it up", "turn it down", "turn down it", "turn up it"], answer: 1 },
        { prompt: "I asked him to the party, but he ___.", options: ["turned me up", "turned me down", "let me up", "broke me down"], answer: 1 },
        { prompt: "You’re going too fast. ___!", options: ["Slow up", "Slow down", "Go down", "Calm up"], answer: 1 },
        { prompt: "I dropped my pen. Can you ___ for me?", options: ["pick up it", "pick it up", "pick it down", "put it up"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Please sit up and make yourself comfortable.", answers: ["Please sit down and make yourself comfortable."] },
        { prompt: "Turn down the volume — I can’t hear anything!", answers: ["Turn up the volume — I can’t hear anything!"] },
        { prompt: "The car broke out on the way home.", answers: ["The car broke down on the way home."] },
        { prompt: "He offered me a job, but I turned up it.", answers: ["He offered me a job, but I turned it down."] },
        { prompt: "Write up this number quickly before you forget.", answers: ["Write down this number quickly before you forget.", "Write this number down quickly before you forget."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with up or down." },
      items: [
        { prompt: "I refused the invitation. (turned)", answers: ["I turned down the invitation.", "I turned the invitation down."] },
        { prompt: "Don’t disappoint me. (let)", answers: ["Don’t let me down."] },
        { prompt: "Please drive more slowly. (slow)", answers: ["Please slow down."] },
        { prompt: "Make the radio louder, please. (turn)", answers: ["Turn up the radio, please.", "Turn the radio up, please."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Please", "calm", "down", "and listen."] },
        { words: ["She", "turned", "the", "offer", "down."] },
        { words: ["Could", "you", "pick", "me", "up?"] },
        { words: ["I", "wrote", "it", "down", "in my notebook."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["let down", "disappoint"],
        ["break down", "stop working (a machine)"],
        ["turn down", "refuse an offer"],
        ["cut down on", "reduce the amount"],
        ["calm down", "become less angry or excited"],
      ],
    },
  ],
})
