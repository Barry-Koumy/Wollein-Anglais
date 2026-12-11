import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 11,
  title: "How long have you (been)…?",
  summary: { en: "Ask and answer how long questions with the present perfect (continuous) for situations that are still true now." },
  lesson: [
    {
      title: "How long have you (been)…?",
      en: "When we talk about a situation that started in the past and continues now, we use the present perfect (continuous), not the present simple.",
      table: [
        ["Wrong", "Right"],
        ["I know her for years.", "I’ve known her for years."],
        ["How long are you here?", "How long have you been here?"],
        ["She works here since May.", "She’s been working here since May."],
      ],
      examples: [
        { en: "How long have you been waiting? — For twenty minutes." },
        { en: "We’ve been married for fifteen years." },
        { en: "It’s been raining since lunchtime." },
      ],
    },
    {
      title: "Simple or continuous? Negatives",
      en: "Use the continuous for actions (wait, learn, work, live). Use the simple with state verbs (be, know, have, like). Live and work can take either form. In the negative, the present perfect simple says how long since something last happened.",
      examples: [
        { en: "I’ve lived / I’ve been living here all my life." },
        { en: "How long have you had this car?" },
        { en: "I haven’t seen Marco for two months. (The last time I saw him was two months ago.)" },
        { en: "She hasn’t eaten anything since yesterday." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the sentences." },
      items: [
        { prompt: "I ___ (know) Anna for twenty years.", blanks: [["have known", "’ve known", "'ve known"]] },
        { prompt: "How long ___ you ___ (be) a teacher?", blanks: [["have"], ["been"]] },
        { prompt: "He ___ (live) in this flat since 2018.", blanks: [["has lived", "has been living", "’s lived", "’s been living"]] },
        { prompt: "They ___ (not / speak) to each other for weeks.", blanks: [["haven’t spoken", "have not spoken", "haven't spoken"]] },
        { prompt: "How long ___ it ___ (rain)?", blanks: [["has"], ["been raining"]] },
        { prompt: "We ___ (have) this dog for six years.", blanks: [["have had", "’ve had", "'ve had"]] },
        { prompt: "I ___ (not / have) a holiday since last summer.", blanks: [["haven’t had", "have not had", "haven't had"]] },
        { prompt: "How long ___ she ___ (learn) the piano?", blanks: [["has"], ["been learning"]] },
        { prompt: "Our neighbours ___ (be) away since Friday.", blanks: [["have been", "’ve been"]] },
        { prompt: "She ___ (wait) for this moment all her life.", blanks: [["has been waiting", "’s been waiting"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "How long ___ in this town?", options: ["do you live", "have you lived", "are you living", "you live"], answer: 1 },
        { prompt: "I ___ him since he was a baby.", options: ["know", "’ve known", "’m knowing", "’ve been knowing"], answer: 1 },
        { prompt: "We ___ each other for ages.", options: ["don’t see", "haven’t seen", "didn’t see", "aren’t seeing"], answer: 1 },
        { prompt: "How long ___ that coat?", options: ["do you have", "have you had", "are you having", "you have"], answer: 1 },
        { prompt: "She ___ since she started her new diet.", options: ["doesn’t eat meat", "hasn’t eaten meat", "isn’t eating meat", "didn’t eat meat"], answer: 1 },
        { prompt: "They ___ for an hour and they’re still not ready.", options: ["get ready", "’ve been getting ready", "are getting ready", "got ready"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "How long are you married?", answers: ["How long have you been married?"] },
        { prompt: "I am here since ten o’clock.", answers: ["I have been here since ten o’clock.", "I’ve been here since ten o’clock."] },
        { prompt: "She has this job for three years.", answers: ["She has had this job for three years.", "She’s had this job for three years."] },
        { prompt: "I don’t see Paul since Christmas.", answers: ["I haven’t seen Paul since Christmas.", "I have not seen Paul since Christmas."] },
        { prompt: "How long do you learn English?", answers: ["How long have you been learning English?", "How long have you learned English?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write how long questions." },
      items: [
        { prompt: "You are waiting for the bus.", answers: ["How long have you been waiting for the bus?"] },
        { prompt: "She knows Tom.", answers: ["How long has she known Tom?"] },
        { prompt: "They live in Lisbon.", answers: ["How long have they lived in Lisbon?", "How long have they been living in Lisbon?"] },
        { prompt: "You have a motorbike.", answers: ["How long have you had a motorbike?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["How", "long", "have", "you", "known", "each other?"] },
        { words: ["I", "haven’t", "had", "a cigarette", "for a year."] },
        { words: ["She’s", "been", "working", "here", "since January."] },
        { words: ["How", "long", "has", "your brother", "been", "ill?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’ve known Sam", "since we were at school."],
        ["We’ve had this sofa", "for ten years."],
        ["He hasn’t phoned me", "since last week."],
        ["They’ve been playing", "for two hours."],
        ["She’s been a vet", "since 2015."],
      ],
    },
  ],
})
