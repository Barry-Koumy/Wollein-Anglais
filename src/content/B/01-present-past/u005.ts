import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 5,
  title: "Past simple: finished actions",
  summary: { en: "Use the past simple for finished actions and situations at a definite time in the past." },
  lesson: [
    {
      title: "Form",
      en: "Regular verbs add -ed (work → worked, live → lived, stop → stopped, study → studied). Many common verbs are irregular (go → went, see → saw). Negatives and questions use did/didn’t + base verb.",
      table: [
        ["Positive", "Negative", "Question"],
        ["I worked / I went", "I didn’t work / go", "Did you work / go?"],
        ["she was / they were", "she wasn’t / they weren’t", "Was she? / Were they?"],
      ],
      examples: [
        { en: "We visited Prague in 2022." },
        { en: "I didn’t sleep well last night." },
        { en: "Did you see the match on Saturday?" },
      ],
    },
    {
      title: "Use",
      en: "Use the past simple when the action or situation is finished and we know or say when it happened: yesterday, last week, in 2010, two days ago, when I was a child. It is also the normal tense for telling a series of events.",
      examples: [
        { en: "Mozart wrote more than 600 pieces of music." },
        { en: "She opened the door, looked around and went in." },
        { en: "When did your grandparents get married?" },
        { en: "The shops were closed, so we came home." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the past simple of the verb in brackets." },
      items: [
        { prompt: "We ___ (spend) two weeks in Greece last summer.", blanks: [["spent"]] },
        { prompt: "I ___ (not / have) time to call you yesterday.", blanks: [["didn’t have", "did not have", "didn't have"]] },
        { prompt: "Where ___ you ___ (buy) that jacket?", blanks: [["did"], ["buy"]] },
        { prompt: "The film ___ (be) really boring.", blanks: [["was"]] },
        { prompt: "They ___ (stop) the car and ___ (ask) for directions.", blanks: [["stopped"], ["asked"]] },
        { prompt: "Shakespeare ___ (write) Hamlet around 1600.", blanks: [["wrote"]] },
        { prompt: "___ the children ___ (enjoy) the trip?", blanks: [["Did"], ["enjoy"]] },
        { prompt: "I ___ (lose) my wallet on the train.", blanks: [["lost"]] },
        { prompt: "We ___ (not / be) at home when you called.", blanks: [["weren’t", "were not", "weren't"]] },
        { prompt: "She ___ (try) to call you three times.", blanks: [["tried"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ him two days ago.", options: ["have seen", "saw", "see", "was seeing"], answer: 1 },
        { prompt: "When ___ the accident happen?", options: ["was", "did", "has", "does"], answer: 1 },
        { prompt: "We ___ the museum because it was closed.", options: ["didn’t visited", "didn’t visit", "not visited", "wasn’t visit"], answer: 1 },
        { prompt: "They ___ very tired after the journey.", options: ["was", "were", "did", "been"], answer: 1 },
        { prompt: "Who ___ the telephone?", options: ["did invent", "invented", "was invent", "invents"], answer: 1 },
        { prompt: "He ___ his leg when he was skiing.", options: ["breaked", "broke", "broken", "has broke"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I didn’t went to work yesterday.", answers: ["I didn’t go to work yesterday.", "I did not go to work yesterday."] },
        { prompt: "Did you saw the news?", answers: ["Did you see the news?"] },
        { prompt: "We was very happy with the hotel.", answers: ["We were very happy with the hotel."] },
        { prompt: "She buyed a new laptop last week.", answers: ["She bought a new laptop last week."] },
        { prompt: "I have met him last year.", answers: ["I met him last year."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write past simple questions." },
      items: [
        { prompt: "you / go out / last night", answers: ["Did you go out last night?"] },
        { prompt: "where / you / stay / in Paris", answers: ["Where did you stay in Paris?"] },
        { prompt: "what time / the train / leave", answers: ["What time did the train leave?"] },
        { prompt: "how much / your phone / cost", answers: ["How much did your phone cost?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "didn’t", "get", "home", "until midnight."] },
        { words: ["When", "did", "you", "start", "learning English?"] },
        { words: ["The weather", "was", "terrible", "last weekend."] },
        { words: ["She", "left", "school", "when she was sixteen."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the verbs with their past forms." },
      pairs: [
        ["think", "thought"],
        ["catch", "caught"],
        ["choose", "chose"],
        ["fall", "fell"],
        ["teach", "taught"],
      ],
    },
  ],
})
