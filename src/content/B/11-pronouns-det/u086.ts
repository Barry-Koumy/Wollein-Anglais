import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 86,
  title: "No, none, any; nothing, nobody",
  summary: { en: "Use no / none / not any, and nothing, nobody, nowhere; know the difference between no and none." },
  lesson: [
    {
      title: "No and none",
      en: "No + noun = not any. We use no before a noun; none without a noun. None of + the/my/those + noun. In formal style, none of can take a singular or plural verb.",
      table: [
        ["no + noun", "none (alone) / none of"],
        ["There’s no milk.", "“How much milk is there?” “None.”"],
        ["I have no time.", "None of the students passed."],
      ],
      examples: [
        { en: "There are no buses after midnight." },
        { en: "“How many emails did you get?” “None.”" },
        { en: "None of my friends live(s) nearby." },
      ],
    },
    {
      title: "Nothing, nobody, no one, nowhere",
      en: "Nothing = not anything, nobody/no one = not anybody, nowhere = not anywhere. We use them with a positive verb. In English we don’t use two negatives together.",
      examples: [
        { en: "I said nothing. / I didn’t say anything. (not I didn’t say nothing)" },
        { en: "Nobody called." },
        { en: "There’s nowhere to sit." },
        { en: "After nobody/no one we often use they: Nobody came, did they?" },
      ],
    },
    {
      title: "Any + negative meaning",
      en: "Any and its compounds can start a sentence with a negative meaning: “Who did you see?” “Nobody.”; “Anybody can do it.” = It’s easy.",
      examples: [
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with no, none, nothing, nobody or nowhere." },
      items: [
        { prompt: "There’s ___ sugar in my coffee.", blanks: [["no"]] },
        { prompt: "“How many tickets are left?” “___.”", blanks: [["None"]] },
        { prompt: "___ answered the phone.", blanks: [["Nobody", "No one"]] },
        { prompt: "There’s ___ to park round here.", blanks: [["nowhere"]] },
        { prompt: "I have ___ idea what you mean.", blanks: [["no"]] },
        { prompt: "___ of my friends could come.", blanks: [["None"]] },
        { prompt: "He said ___ about the accident.", blanks: [["nothing"]] },
        { prompt: "There was ___ in the fridge. It was empty.", blanks: [["nothing"]] },
        { prompt: "We have ___ plans for tonight.", blanks: [["no"]] },
        { prompt: "___ of the shops were open.", blanks: [["None"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’ve got ___ money.", options: ["none", "no", "not", "nothing"], answer: 1 },
        { prompt: "“How much did it cost?” “___. It was free.”", options: ["No", "Nothing", "Nobody", "Nowhere"], answer: 1 },
        { prompt: "There’s ___ to go in this town.", options: ["nothing", "nowhere", "nobody", "no"], answer: 1 },
        { prompt: "___ of us knew the answer.", options: ["No", "None", "Nothing", "Nobody"], answer: 1 },
        { prompt: "I didn’t see ___.", options: ["nobody", "anybody", "no one", "none"], answer: 1 },
        { prompt: "___ wants to work on Sunday.", options: ["No", "Nobody", "None", "Nothing"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I didn’t do nothing wrong.", answers: ["I didn’t do anything wrong.", "I did nothing wrong."] },
        { prompt: "There is none milk.", answers: ["There is no milk.", "There’s no milk."] },
        { prompt: "No of my friends came.", answers: ["None of my friends came."] },
        { prompt: "Nobody didn’t come.", answers: ["Nobody came."] },
        { prompt: "I went nowhere yesterday — I didn’t go nowhere.", answers: ["I didn’t go anywhere."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "There isn’t any bread. (no)", answers: ["There is no bread.", "There’s no bread."] },
        { prompt: "I didn’t speak to anyone. (nobody)", answers: ["I spoke to nobody."] },
        { prompt: "We didn’t go anywhere. (nowhere)", answers: ["We went nowhere."] },
        { prompt: "Not one of the guests stayed late. (none)", answers: ["None of the guests stayed late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["There’s", "nothing", "on", "TV", "tonight."] },
        { words: ["None", "of", "them", "were", "ready."] },
        { words: ["Nobody", "knows", "the answer."] },
        { words: ["I", "have", "no", "time", "today."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Who called?", "Nobody."],
        ["What did you buy?", "Nothing."],
        ["Where did you go?", "Nowhere special."],
        ["How many people came?", "None."],
        ["Is there any milk?", "No, there’s no milk left."],
      ],
    },
  ],
})
