import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 19,
  title: "Present tenses with a future meaning",
  summary: { en: "Use the present continuous for future arrangements and the present simple for timetables and schedules." },
  lesson: [
    {
      title: "Present continuous for arrangements",
      en: "Use the present continuous when you have already decided and arranged to do something: you have made plans with other people, bought tickets, booked a table.",
      examples: [
        { en: "I’m meeting Sophie at the station at six." },
        { en: "We’re flying to Lisbon on Friday." },
        { en: "What are you doing this weekend?" },
        { en: "Ben isn’t coming to the party — he’s working." },
      ],
    },
    {
      title: "Present simple for timetables",
      en: "Use the present simple for future events that are fixed by a timetable or programme: transport, cinema times, courses, opening hours.",
      table: [
        ["Arrangement (personal)", "Timetable (official)"],
        ["I’m leaving at 8 tomorrow.", "The train leaves at 8.15."],
        ["We’re seeing a film tonight.", "The film starts at 9."],
        ["She’s starting a new course in May.", "The course starts on 3 May."],
      ],
      examples: [
        { en: "What time does the concert finish?" },
        { en: "Do not use will for arranged plans: I’m having lunch with Dad tomorrow. (not I will have lunch)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the present continuous or present simple." },
      items: [
        { prompt: "I ___ (see) the dentist on Thursday morning.", blanks: [["am seeing", "’m seeing", "'m seeing"]] },
        { prompt: "Hurry up! The bus ___ (leave) in five minutes.", blanks: [["leaves"]] },
        { prompt: "What ___ you ___ (do) tomorrow evening?", blanks: [["are"], ["doing"]] },
        { prompt: "The museum ___ (open) at 10 tomorrow.", blanks: [["opens"]] },
        { prompt: "We ___ (have) a party on Saturday. Do you want to come?", blanks: [["are having", "’re having"]] },
        { prompt: "My train ___ (arrive) at 6.40.", blanks: [["arrives"]] },
        { prompt: "They ___ (get) married next spring.", blanks: [["are getting", "’re getting"]] },
        { prompt: "I ___ (not / work) tomorrow. It’s my day off.", blanks: [["am not working", "’m not working", "'m not working"]] },
        { prompt: "What time ___ the match ___ (start)?", blanks: [["does"], ["start"]] },
        { prompt: "Lucy ___ (come) to stay with us next week.", blanks: [["is coming", "’s coming"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Are you free tonight?” “No, I ___ my grandparents.”", options: ["visit", "’m visiting", "will visit", "visited"], answer: 1 },
        { prompt: "The flight ___ at 7.20 a.m.", options: ["is landing at", "lands", "land", "will be land"], answer: 1 },
        { prompt: "What time ___ the shop close today?", options: ["is", "does", "will", "do"], answer: 1 },
        { prompt: "I ___ tennis with Joe tomorrow. We’ve booked a court.", options: ["play", "’m playing", "will play", "played"], answer: 1 },
        { prompt: "Term ___ on 5 September.", options: ["is starting at", "starts", "start", "starting"], answer: 1 },
        { prompt: "We ___ for Rome next Monday. Everything is booked.", options: ["leave for sure", "are leaving", "will leaving", "leaves"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I will meet Tom at 6 tonight. We arranged it yesterday.", answers: ["I’m meeting Tom at 6 tonight. We arranged it yesterday.", "I am meeting Tom at 6 tonight. We arranged it yesterday."] },
        { prompt: "What do you do this weekend?", answers: ["What are you doing this weekend?"] },
        { prompt: "The film is starting at 8.30 according to the programme.", answers: ["The film starts at 8.30 according to the programme."] },
        { prompt: "They are get married in June.", answers: ["They are getting married in June.", "They’re getting married in June."] },
        { prompt: "What time is the train arrive?", answers: ["What time does the train arrive?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write sentences about future arrangements using the present continuous." },
      items: [
        { prompt: "I / have dinner with Pat / on Friday", answers: ["I am having dinner with Pat on Friday.", "I’m having dinner with Pat on Friday."] },
        { prompt: "we / move / house / next month", answers: ["We are moving house next month.", "We’re moving house next month."] },
        { prompt: "she / not / come / to the meeting", answers: ["She is not coming to the meeting.", "She isn’t coming to the meeting.", "She’s not coming to the meeting."] },
        { prompt: "what time / you / leave / tomorrow", answers: ["What time are you leaving tomorrow?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["What", "are", "you", "doing", "on Saturday?"] },
        { words: ["The next train", "leaves", "at ten past nine."] },
        { words: ["We’re", "going", "to the theatre", "tonight."] },
        { words: ["When", "does", "the course", "finish?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The flight to Rome", "departs at 15.45."],
        ["I’m meeting my boss", "at nine tomorrow."],
        ["The museum closes", "at 6 on Sundays."],
        ["We’re having friends", "for dinner on Friday."],
        ["The new term starts", "on 8 January."],
      ],
    },
  ],
})
