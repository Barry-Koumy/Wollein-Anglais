import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 74,
  title: "The (2): school or the school?",
  summary: { en: "Learn when to use the with school, hospital, prison, church, university, bed, work and home." },
  lesson: [
    {
      title: "School or the school?",
      en: "With school, college, university, hospital, prison, church we don’t use the when we think of the main purpose of the place. We use the when we mean the building itself.",
      table: [
        ["Purpose (no the)", "Building (the)"],
        ["Children go to school to learn.", "Mum went to the school to meet the teacher."],
        ["He’s in hospital. (He’s a patient.)", "I went to the hospital to visit him."],
        ["She was sent to prison.", "Her father visited the prison."],
        ["They go to church every Sunday. (to pray)", "Workers repaired the church roof."],
      ],
      examples: [
        { en: "My sister is at university. (She’s a student.)" },
      ],
    },
    {
      title: "Bed, work, home",
      en: "We say go to bed, be in bed (without the), but sit on the bed. We say go to work, be at work, start/finish work (without the). We say go home, be at home, stay at home, leave home (without to or the).",
      examples: [
        { en: "I’m tired. I’m going to bed." },
        { en: "What time do you finish work?" },
        { en: "Let’s go home. (not go to home)" },
        { en: "She left home when she was eighteen." },
        { en: "Sea: go to sea / be at sea = as a sailor; go to the sea = to the beach area." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the or – (no article: type – or 0)." },
      items: [
        { prompt: "My little brother started ___ school last week.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I went to ___ school to talk to my son’s teacher.", blanks: [["the"]] },
        { prompt: "She’s in ___ hospital with a broken leg.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I need to go to ___ hospital to visit my aunt.", blanks: [["the"]] },
        { prompt: "It’s late. I’m going to ___ bed.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "What time do you go to ___ work?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I usually walk ___ home.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "He was sent to ___ prison for five years.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "They go to ___ church every Sunday morning.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "The tourists visited ___ church in the village square.", blanks: [["the"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Let’s go ___. It’s late.", options: ["to home", "home", "the home", "at home"], answer: 1 },
        { prompt: "She studies law at ___ university.", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "I stayed in ___ all day because I was ill.", options: ["the bed", "bed", "a bed", "beds"], answer: 1 },
        { prompt: "My father goes to ___ at 7 a.m.", options: ["the work", "work", "a work", "works"], answer: 1 },
        { prompt: "The workers are repairing ___ school roof.", options: ["–", "the", "a", "an"], answer: 1 },
        { prompt: "He left ___ when he was seventeen.", options: ["the home", "home", "to home", "at home"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’m going to the bed now.", answers: ["I’m going to bed now."] },
        { prompt: "She’s still at the school. She’s fifteen.", answers: ["She’s still at school. She’s fifteen."] },
        { prompt: "Let’s go to home.", answers: ["Let’s go home."] },
        { prompt: "He’s at the work until six.", answers: ["He’s at work until six.", "He is at work until six."] },
        { prompt: "My grandmother is in the hospital. She’s very ill. (British English)", answers: ["My grandmother is in hospital. She’s very ill."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the noun in brackets with or without the." },
      items: [
        { prompt: "She’s a student. (university)", answers: ["She’s at university.", "She is at university."] },
        { prompt: "He is a patient. (hospital)", answers: ["He’s in hospital.", "He is in hospital."] },
        { prompt: "I visited the building where my brother studies. (school)", answers: ["I went to the school.", "I visited the school."] },
        { prompt: "She is sleeping. (bed)", answers: ["She’s in bed.", "She is in bed."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["What", "time", "do", "you", "finish work?"] },
        { words: ["She", "goes", "to", "church", "on Sundays."] },
        { words: ["I", "went", "to", "the", "prison", "to visit him."] },
        { words: ["We", "stayed", "at", "home", "all weekend."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’m tired,", "so I’m going to bed."],
        ["My cousin is", "at university in Edinburgh."],
        ["He broke his leg and is now", "in hospital."],
        ["I went to the hospital", "to see my friend."],
        ["She usually gets home", "at six."],
      ],
    },
  ],
})
