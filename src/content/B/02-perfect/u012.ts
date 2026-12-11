import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 12,
  title: "For and since; when…? and how long…?",
  summary: { en: "Use for with a period of time and since with a starting point; compare when…? (past simple) with how long…? (present perfect)." },
  lesson: [
    {
      title: "For and since",
      en: "For + a period of time: for two hours, for ten years, for a long time, for ages. Since + the start of the period: since 8 o’clock, since Monday, since 2010, since I was a child.",
      table: [
        ["for", "since"],
        ["for three days", "since Tuesday"],
        ["for six months", "since January"],
        ["for a long time", "since I left school"],
      ],
      examples: [
        { en: "I’ve lived here for six years. / I’ve lived here since 2019." },
        { en: "For can also be used with other tenses: I stayed in Rome for a week." },
      ],
    },
    {
      title: "When…? and how long…?",
      en: "Use the past simple for when…? and for ago (a time in the past). Use the present perfect for how long…? up to now. We can also say It’s (= It has been) two years since…",
      examples: [
        { en: "“When did you arrive?” “Two weeks ago.”" },
        { en: "“How long have you been here?” “For two weeks.”" },
        { en: "It’s three years since I last went to the theatre." },
        { en: "It’s ages since we saw each other." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with for or since." },
      items: [
        { prompt: "I’ve been waiting ___ 7 o’clock.", blanks: [["since"]] },
        { prompt: "They’ve been married ___ twenty years.", blanks: [["for"]] },
        { prompt: "We haven’t had a holiday ___ ages.", blanks: [["for"]] },
        { prompt: "She’s worked here ___ she left university.", blanks: [["since"]] },
        { prompt: "I stayed in bed ___ three days when I had flu.", blanks: [["for"]] },
        { prompt: "He hasn’t eaten ___ breakfast.", blanks: [["since"]] },
        { prompt: "It’s been raining ___ hours.", blanks: [["for"]] },
        { prompt: "I’ve known her ___ we were ten.", blanks: [["since"]] },
        { prompt: "Nobody has lived in that house ___ 2015.", blanks: [["since"]] },
        { prompt: "We’ve had this TV ___ a long time.", blanks: [["for"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "When ___ to London?", options: ["have you moved", "did you move", "do you move", "you moved"], answer: 1 },
        { prompt: "I bought this jacket three years ___.", options: ["for", "since", "ago", "before"], answer: 2 },
        { prompt: "How long ___ your current job?", options: ["did you have", "have you had", "do you have", "are you having"], answer: 1 },
        { prompt: "It’s two years ___ I last saw her.", options: ["for", "since", "ago", "that"], answer: 1 },
        { prompt: "She has been in hospital ___ Monday.", options: ["for", "since", "from", "ago"], answer: 1 },
        { prompt: "They left ten minutes ___.", options: ["since", "ago", "for", "before"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have lived here since five years.", answers: ["I have lived here for five years.", "I’ve lived here for five years."] },
        { prompt: "When have you arrived?", answers: ["When did you arrive?"] },
        { prompt: "She has started the course two weeks ago.", answers: ["She started the course two weeks ago."] },
        { prompt: "I’ve been waiting since twenty minutes.", answers: ["I’ve been waiting for twenty minutes.", "I have been waiting for twenty minutes."] },
        { prompt: "It’s a long time since I don’t see him.", answers: ["It’s a long time since I saw him.", "It is a long time since I saw him."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite the sentence beginning with the words given." },
      items: [
        { prompt: "I last saw Lisa a year ago. — I haven’t...", answers: ["I haven’t seen Lisa for a year.", "I have not seen Lisa for a year."] },
        { prompt: "I last went swimming in July. — I haven’t...", answers: ["I haven’t been swimming since July.", "I haven’t gone swimming since July."] },
        { prompt: "They got married ten years ago. — They’ve been...", answers: ["They’ve been married for ten years.", "They have been married for ten years."] },
        { prompt: "I haven’t played chess for years. — It’s years since...", answers: ["It’s years since I played chess."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["When", "did", "you", "start", "your new job?"] },
        { words: ["How", "long", "have", "you", "been", "a member?"] },
        { words: ["It’s", "ages", "since", "we", "went out together."] },
        { words: ["I", "haven’t", "spoken", "to him", "since Saturday."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["When did you get here?", "An hour ago."],
        ["How long have you been here?", "For about an hour."],
        ["Since when have you been a vegetarian?", "Since 2020."],
        ["When did you last see a doctor?", "Last spring."],
        ["How long have you had a cold?", "Since the weekend."],
      ],
    },
  ],
})
