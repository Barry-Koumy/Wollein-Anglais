import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 49,
  title: "No, none (of) and not any",
  summary: { en: "Use no, none (of) and not any correctly, including in formal and emphatic styles, and agreement after none of." },
  lesson: [
    {
      title: "No and not any",
      en: "No + noun is more emphatic or formal than not any. No is also used in notices and in front of a noun subject at the start of a sentence (not any cannot start a sentence).",
      table: [
        ["not any", "no"],
        ["There isn’t any milk.", "There’s no milk."],
        ["We haven’t got any time.", "We have no time."],
        ["(not possible at start)", "No students were present. (not Not any students)"],
      ],
      examples: [
        { en: "NO SMOKING / No entry / No parking" },
        { en: "No can also come before comparatives and different: It’s no better. / The new one is no different." },
      ],
    },
    {
      title: "None (of)",
      en: "None is used as a pronoun (alone) or with of + the/my/these/them. After none of + plural noun, the verb can be singular (more formal) or plural (more common).",
      examples: [
        { en: "“How much money have you got?” “None.”" },
        { en: "None of the students has / have finished." },
        { en: "None of the food was eaten. (uncountable: singular verb)" },
        { en: "None at all and not one are emphatic: None of them knew — not one!" },
        { en: "We use none of + pronoun (none of us/them), not no of." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with no, none, none of or any." },
      items: [
        { prompt: "There’s ___ point in waiting. The shop is closed.", blanks: [["no"]] },
        { prompt: "“How many tickets are left?” “___ at all.”", blanks: [["None"]] },
        { prompt: "___ the guests arrived on time.", blanks: [["None of"]] },
        { prompt: "I haven’t got ___ cash on me.", blanks: [["any"]] },
        { prompt: "___ students may enter the staff room.", blanks: [["No"]] },
        { prompt: "___ us knew what to say.", blanks: [["None of"]] },
        { prompt: "This plan is ___ better than the last one.", blanks: [["no"]] },
        { prompt: "I looked for apples, but there were ___ left.", blanks: [["none"]] },
        { prompt: "We have ___ choice. We must accept the offer.", blanks: [["no"]] },
        { prompt: "She didn’t give me ___ explanation.", blanks: [["any"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ of my friends could come.", options: ["No", "None", "Not any", "Nobody"], answer: 1 },
        { prompt: "___ dogs are allowed in the restaurant.", options: ["Not any", "No", "None", "None of"], answer: 1 },
        { prompt: "There’s ___ sugar left.", options: ["none", "no", "not any", "none of"], answer: 1 },
        { prompt: "I didn’t receive ___ messages.", options: ["no", "any", "none", "none of"], answer: 1 },
        { prompt: "None of the information ___ correct.", options: ["were", "was", "are", "have been"], answer: 1 },
        { prompt: "I want to buy some bread, but there’s ___ left.", options: ["no", "none", "not any", "nothing of"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Not any people came to the meeting.", answers: ["No people came to the meeting.", "Nobody came to the meeting."] },
        { prompt: "None my friends were there.", answers: ["None of my friends were there.", "None of my friends was there."] },
        { prompt: "There is none water in the bottle.", answers: ["There is no water in the bottle.", "There isn’t any water in the bottle."] },
        { prompt: "No of them understood.", answers: ["None of them understood."] },
        { prompt: "I don’t have no money.", answers: ["I don’t have any money.", "I have no money."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using no or none." },
      items: [
        { prompt: "There aren’t any eggs.", answers: ["There are no eggs."] },
        { prompt: "Not one of the answers was right.", answers: ["None of the answers was right.", "None of the answers were right."] },
        { prompt: "She didn’t show any interest.", answers: ["She showed no interest."] },
        { prompt: "We didn’t get any replies at all. (None at all)", answers: ["We got none at all.", "None at all."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["None", "of", "us", "was", "ready."] },
        { words: ["There’s", "no", "need", "to", "hurry."] },
        { words: ["I", "have", "none", "left", "at all."] },
        { words: ["No", "visitors", "are", "allowed", "after 8 p.m."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["None of the passengers", "were injured."],
        ["No news", "is good news."],
        ["I wanted some cake,", "but there was none left."],
        ["There’s no reason", "to be afraid."],
        ["This method is no different", "from the old one."],
      ],
    },
  ],
})
