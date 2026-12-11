import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 95,
  title: "There is, there was: introducing information",
  summary: { en: "Use there is / there are to introduce new information, with modals and other verbs (there seems to be), and agreement rules." },
  lesson: [
    {
      title: "Introducing new information",
      en: "We use there + be to introduce new information, especially when the subject is indefinite (a, some, no, any, numbers). The verb agrees with the noun that follows.",
      examples: [
        { en: "There’s a problem with the printer." },
        { en: "There were hundreds of people at the airport." },
        { en: "There has been an accident on the motorway." },
        { en: "There will be a meeting at 3 p.m." },
        { en: "Informal speech often uses there’s with plural nouns, but this is avoided in writing: There are two letters for you." },
      ],
    },
    {
      title: "There with modals and other verbs",
      en: "There can be used with modal verbs and with seem, appear, tend, happen, be likely, be bound, be supposed + to be. In formal and literary English, there can also be used with verbs like exist, remain, arise, come, live.",
      table: [
        ["Pattern", "Example"],
        ["modal + be", "There must be a mistake. / There could have been an accident."],
        ["seem / appear + to be", "There seems to be a misunderstanding."],
        ["be likely / bound + to be", "There’s bound to be a delay."],
        ["formal verbs", "There remain several questions. / There once lived a king."],
      ],
      examples: [
        { en: "There is no + -ing = it’s impossible: There’s no denying it. / There’s no knowing what he’ll do." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of there + be (or there + verb)." },
      items: [
        { prompt: "___ a lot of people at the concert last night.", blanks: [["There were"]] },
        { prompt: "___ any milk left?", blanks: [["Is there"]] },
        { prompt: "___ been a big increase in prices this year.", blanks: [["There has"]] },
        { prompt: "___ must be a better way to do this.", blanks: [["There"]] },
        { prompt: "___ seems to be a problem with your account.", blanks: [["There"]] },
        { prompt: "___ will be a party at Anna’s on Saturday.", blanks: [["There"]] },
        { prompt: "___ bound to be traffic at this time of day.", blanks: [["There’s", "There is"]] },
        { prompt: "I think ___ might be a storm tonight.", blanks: [["there"]] },
        { prompt: "___ no point in waiting any longer.", blanks: [["There’s", "There is"]] },
        { prompt: "___ remain several unanswered questions. (formal)", blanks: [["There"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ two new students in our class.", options: ["There’s", "There are", "It is", "They are"], answer: 1 },
        { prompt: "___ appears to be a fault in the system.", options: ["It", "There", "This", "That"], answer: 1 },
        { prompt: "___ been many changes since you left.", options: ["There has", "There have", "It has", "They have"], answer: 1 },
        { prompt: "___ no knowing what will happen.", options: ["It’s", "There’s", "That’s", "This is"], answer: 1 },
        { prompt: "___ could have been an accident.", options: ["It", "There", "That", "They"], answer: 1 },
        { prompt: "___ is a man at the door who wants to see you.", options: ["It", "There", "He", "That"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It is a big problem with this car.", answers: ["There is a big problem with this car.", "There’s a big problem with this car."] },
        { prompt: "There seems be a mistake.", answers: ["There seems to be a mistake."] },
        { prompt: "There is many people waiting.", answers: ["There are many people waiting."] },
        { prompt: "Is it any sugar in the cupboard?", answers: ["Is there any sugar in the cupboard?"] },
        { prompt: "There will being a meeting tomorrow.", answers: ["There will be a meeting tomorrow."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite beginning with There." },
      items: [
        { prompt: "A mistake seems to have been made.", answers: ["There seems to have been a mistake."] },
        { prompt: "Several reasons exist for this decision.", answers: ["There are several reasons for this decision.", "There exist several reasons for this decision."] },
        { prompt: "It is impossible to know what she’s thinking. (no knowing)", answers: ["There’s no knowing what she’s thinking.", "There is no knowing what she’s thinking."] },
        { prompt: "I’m sure the train will be late. (bound to)", answers: ["There’s bound to be a delay.", "The train is bound to be late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["There", "seems", "to", "be", "a problem."] },
        { words: ["There", "must", "be", "a", "mistake."] },
        { words: ["There’s", "no", "point", "in", "arguing."] },
        { words: ["There", "have", "been", "many changes."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["There’s bound to be", "a lot of traffic on Friday evening."],
        ["There seems to have been", "a misunderstanding."],
        ["There’s no denying", "that she’s very talented."],
        ["Once upon a time there lived", "a poor farmer and his wife."],
        ["There are likely to be", "more storms this winter."],
      ],
    },
  ],
})
