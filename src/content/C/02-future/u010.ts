import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 10,
  title: "Present simple and continuous for future arrangements",
  summary: { en: "Use the present continuous for fixed personal arrangements and the present simple for timetables, schedules and in time clauses." },
  lesson: [
    {
      title: "Present continuous for arrangements",
      en: "We use the present continuous for future arrangements that have been planned with other people, often with a time expression.",
      examples: [
        { en: "I’m meeting Sarah for lunch tomorrow." },
        { en: "We’re flying to Rome on Friday." },
        { en: "What are you doing this weekend?" },
        { en: "Compare: I’m going to see the doctor (intention) / I’m seeing the doctor at 4 (fixed appointment)." },
      ],
    },
    {
      title: "Present simple for timetables and programmes",
      en: "We use the present simple for events on official timetables or schedules (transport, programmes, cinemas, term dates).",
      examples: [
        { en: "The train leaves at 6.45 tomorrow morning." },
        { en: "The exhibition opens on 3 May." },
        { en: "What time does the film start?" },
        { en: "The present simple is not used for personal plans: I’m having a party on Saturday. (not I have a party)" },
      ],
    },
    {
      title: "Present tenses in time and conditional clauses",
      en: "After when, before, after, until, as soon as, once, if, unless, in case, we use a present tense (not will) to refer to the future. The present perfect emphasises completion.",
      table: [
        ["Future meaning", "Example"],
        ["when + present simple", "I’ll call you when I get home."],
        ["as soon as + present perfect", "I’ll tell you as soon as I’ve finished."],
        ["until + present", "Wait here until I come back."],
      ],
      examples: [
        { en: "Once you’ve tried it, you’ll love it." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present simple or present continuous of the verb in brackets." },
      items: [
        { prompt: "I ___ (have) dinner with my boss on Thursday.", blanks: [["’m having", "am having"]] },
        { prompt: "The plane ___ (land) at 9.30 tomorrow morning.", blanks: [["lands"]] },
        { prompt: "What time ___ the concert ___ (finish) tonight?", blanks: [["does"], ["finish"]] },
        { prompt: "We ___ (go) to a wedding next weekend.", blanks: [["’re going", "are going"]] },
        { prompt: "I’ll phone you when I ___ (arrive).", blanks: [["arrive"]] },
        { prompt: "Term ___ (start) on 5 September.", blanks: [["starts"]] },
        { prompt: "She ___ (play) tennis with Tom after work.", blanks: [["’s playing", "is playing"]] },
        { prompt: "Don’t leave until I ___ (come) back.", blanks: [["come"]] },
        { prompt: "We’ll have dinner as soon as Dad ___ (get) home.", blanks: [["gets"]] },
        { prompt: "I can’t meet you on Monday. I ___ (fly) to Madrid.", blanks: [["’m flying", "am flying"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "The museum ___ at 9 a.m. on weekdays.", options: ["is opening", "opens", "will be open it", "open"], answer: 1 },
        { prompt: "I ___ my cousin at the airport tonight.", options: ["meet", "’m meeting", "will meeting", "met"], answer: 1 },
        { prompt: "Let me know when you ___ ready.", options: ["will be", "are", "would be", "are being"], answer: 1 },
        { prompt: "Once I ___ this email, I’ll join you.", options: ["will finish", "’ve finished", "finished", "had finished"], answer: 1 },
        { prompt: "What ___ tomorrow evening? Do you want to go out?", options: ["do you do", "are you doing", "will you doing", "you are doing"], answer: 1 },
        { prompt: "The last bus ___ at midnight.", options: ["is leaving it", "leaves", "leave", "will leaving"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ll call you when I will get home.", answers: ["I’ll call you when I get home."] },
        { prompt: "I have a meeting with the director tomorrow at three, I arrange it.", answers: ["I’m having a meeting with the director tomorrow at three.", "I have a meeting with the director tomorrow at three."] },
        { prompt: "The train is leaving at 7.15 every morning.", answers: ["The train leaves at 7.15 every morning."] },
        { prompt: "We wait here until the rain will stop.", answers: ["We’ll wait here until the rain stops."] },
        { prompt: "As soon as I will have finished, I’ll call you.", answers: ["As soon as I’ve finished, I’ll call you.", "As soon as I have finished, I’ll call you."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a present tense for the future." },
      items: [
        { prompt: "My plan with Anna is lunch at one tomorrow. (I’m…)", answers: ["I’m having lunch with Anna at one tomorrow.", "I’m meeting Anna for lunch at one tomorrow."] },
        { prompt: "According to the timetable, the ferry departs at 8. (The ferry…)", answers: ["The ferry departs at 8.", "The ferry leaves at 8."] },
        { prompt: "I’ll finish this. Then I’ll help you. (as soon as)", answers: ["I’ll help you as soon as I’ve finished this.", "I’ll help you as soon as I finish this."] },
        { prompt: "You will arrive. Then call me. (when)", answers: ["Call me when you arrive."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We’re", "having", "a", "party", "on Saturday."] },
        { words: ["The", "film", "starts", "at", "eight."] },
        { words: ["I’ll", "text", "you", "when", "I land."] },
        { words: ["What", "are", "you", "doing", "tonight?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The conference begins", "on Monday at 9 a.m."],
        ["I’m seeing the dentist", "tomorrow afternoon."],
        ["I’ll wait", "until you’re ready."],
        ["Once you’ve signed the contract,", "you can start work."],
        ["We’re driving to the coast", "this weekend."],
      ],
    },
  ],
})
