import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 37,
  title: "Requests, offers, permission and invitations",
  summary: { en: "Ask people to do things, ask for permission, make offers and invitations with can, could, would, may and shall." },
  lesson: [
    {
      title: "Asking people to do things",
      en: "We use can you…? / could you…? / would you…? and do you think you could…? to ask somebody to do something. Could and would are more polite.",
      examples: [
        { en: "Can you pass me the salt, please?" },
        { en: "Could you open the window?" },
        { en: "Would you mind waiting a moment? (mind + -ing)" },
        { en: "Do you think you could help me with this?" },
      ],
    },
    {
      title: "Asking for things and for permission",
      en: "To ask for something we use Can I have…? / Could I have…? / May I have…? To ask for permission we use Can I…? / Could I…? / May I…? (May is very formal.) We use Do you mind if I…? / Would you mind if I…?",
      table: [
        ["Request", "Possible answer"],
        ["Could I use your phone?", "Of course. / Sure, go ahead."],
        ["May I come in?", "Yes, please do."],
        ["Do you mind if I open the window?", "No, not at all. (= You can.)"],
      ],
      examples: [
        { en: "Could I have the bill, please?" },
      ],
    },
    {
      title: "Offering and inviting",
      en: "To offer something we use Can I…? / Shall I…? / Would you like…? To invite somebody we use Would you like to…? / Would you like…?",
      examples: [
        { en: "Can I get you something to drink?" },
        { en: "Shall I carry that for you?" },
        { en: "Would you like to come to dinner on Friday?" },
        { en: "Note: Would you like…? (offer) is different from Do you like…? (general question)." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with can, could, would, shall or may." },
      items: [
        { prompt: "___ you like a cup of tea?", blanks: [["Would"]] },
        { prompt: "___ I help you with your suitcase?", blanks: [["Shall", "Can"]] },
        { prompt: "___ you possibly lend me your car tomorrow?", blanks: [["Could"]] },
        { prompt: "___ I have a glass of water, please?", blanks: [["Can", "Could", "May"]] },
        { prompt: "Would you ___ closing the door?", blanks: [["mind"]] },
        { prompt: "___ I come in? (very formal)", blanks: [["May"]] },
        { prompt: "Do you ___ if I sit here?", blanks: [["mind"]] },
        { prompt: "___ you tell me the way to the station, please?", blanks: [["Could", "Can", "Would"]] },
        { prompt: "___ you like to come with us to the concert?", blanks: [["Would"]] },
        { prompt: "Do you think you ___ help me move on Saturday?", blanks: [["could"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ you like to join us for lunch?", options: ["Do", "Would", "Will", "Shall"], answer: 1 },
        { prompt: "Would you mind ___ me later?", options: ["to call", "calling", "call", "called"], answer: 1 },
        { prompt: "“Do you mind if I smoke?” “___ I’d prefer it if you didn’t.”", options: ["Not at all.", "Yes, I do.", "Of course.", "Go ahead."], answer: 1 },
        { prompt: "“___ I carry that for you?” “Thanks, that’s kind of you.”", options: ["Will", "Shall", "Would", "Do"], answer: 1 },
        { prompt: "___ I borrow your pen?", options: ["Will", "Could", "Would", "Shall you"], answer: 1 },
        { prompt: "“Could I use your bathroom?” “___”", options: ["Yes, you could.", "Of course. It’s on the left.", "No, you couldn’t.", "Yes, I could."], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Would you mind to open the window?", answers: ["Would you mind opening the window?"] },
        { prompt: "Do you like a cup of coffee? (an offer)", answers: ["Would you like a cup of coffee?"] },
        { prompt: "Shall you help me with this box?", answers: ["Will you help me with this box?", "Could you help me with this box?", "Can you help me with this box?"] },
        { prompt: "Could I to have the menu, please?", answers: ["Could I have the menu, please?"] },
        { prompt: "Would you like come to my party?", answers: ["Would you like to come to my party?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make polite requests or offers with the words in brackets." },
      items: [
        { prompt: "Pass me the sugar. (Could)", answers: ["Could you pass me the sugar?", "Could you pass me the sugar, please?"] },
        { prompt: "I want to use your phone. (Can I)", answers: ["Can I use your phone?", "Can I use your phone, please?"] },
        { prompt: "Turn the music down. (Would you mind)", answers: ["Would you mind turning the music down?"] },
        { prompt: "I can make you a sandwich. (Shall I)", answers: ["Shall I make you a sandwich?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Would", "you", "like", "something", "to eat?"] },
        { words: ["Could", "you", "speak", "more slowly?"] },
        { words: ["Do", "you", "mind", "if", "I", "open the window?"] },
        { words: ["Shall", "I", "call", "you", "a taxi?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Would you like some cake?", "Yes, please. It looks delicious."],
        ["Could you help me?", "Of course. What do you need?"],
        ["Do you mind if I sit here?", "No, not at all."],
        ["Shall I open the window?", "Yes, please. It’s hot in here."],
        ["May I see your passport?", "Certainly. Here it is."],
      ],
    },
  ],
})
