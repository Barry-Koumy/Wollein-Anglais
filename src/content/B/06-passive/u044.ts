import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 44,
  title: "Passive (3): verbs with two objects; get + past participle",
  summary: { en: "Make passives from verbs with two objects, use get + past participle, and form the passive with born and continuous tenses." },
  lesson: [
    {
      title: "Verbs with two objects",
      en: "Some verbs (give, send, offer, show, tell, ask, pay, teach, promise) can have two objects. Either object can become the subject of a passive sentence; the person is more usual.",
      table: [
        ["Active", "Passive (person)", "Passive (thing)"],
        ["They gave me a present.", "I was given a present.", "A present was given to me."],
        ["They offered her the job.", "She was offered the job.", "The job was offered to her."],
      ],
      examples: [
        { en: "We were shown the new office." },
        { en: "Have you been told about the change?" },
      ],
    },
    {
      title: "I was born / get + past participle",
      en: "We say I was born (not I am born). We can use get instead of be in the passive for things that happen by accident or unexpectedly, mainly in informal speech: get hurt, get damaged, get stolen, get paid, get invited, get married.",
      examples: [
        { en: "Where were you born?" },
        { en: "He got injured in the match." },
        { en: "I don’t get paid very much." },
        { en: "Did you get invited to the party?" },
      ],
    },
    {
      title: "Continuous passive",
      en: "Present continuous: is being done. Past continuous: was being done.",
      examples: [
        { en: "The carpet is being cleaned." },
        { en: "I felt I was being watched." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a passive form of the verb in brackets." },
      items: [
        { prompt: "I ___ (give) a lovely present for my birthday.", blanks: [["was given"]] },
        { prompt: "She ___ (offer) a job in London last week.", blanks: [["was offered"]] },
        { prompt: "We ___ (not / tell) about the delay.", blanks: [["weren’t told", "were not told", "weren't told"]] },
        { prompt: "He ___ (get / injure) playing rugby.", blanks: [["got injured"]] },
        { prompt: "Where ___ you ___ (bear)?", blanks: [["were"], ["born"]] },
        { prompt: "The students ___ (teach) by a native speaker this year.", blanks: [["are being taught", "are taught"]] },
        { prompt: "They ___ (get / marry) last summer.", blanks: [["got married"]] },
        { prompt: "I ___ (pay) twice a month.", blanks: [["am paid", "get paid", "’m paid"]] },
        { prompt: "The children ___ (show) how to make bread.", blanks: [["were shown"]] },
        { prompt: "Our car ___ (get / steal) while we were on holiday.", blanks: [["got stolen"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ a bonus last year.", options: ["gave", "was given", "was give", "given"], answer: 1 },
        { prompt: "Be careful or you’ll ___ hurt.", options: ["be getting", "get", "got", "getting"], answer: 1 },
        { prompt: "She ___ in 1995.", options: ["is born", "was born", "born", "has born"], answer: 1 },
        { prompt: "The hotel ___ at the moment, so it’s closed.", options: ["is renovating", "is being renovated", "renovates", "was renovated by"], answer: 1 },
        { prompt: "We ___ to the wedding.", options: ["didn’t get invite", "didn’t get invited", "didn’t invited", "weren’t invite"], answer: 1 },
        { prompt: "He ___ a new phone by his parents.", options: ["was bought for", "was bought", "bought", "has bought"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I am born in Lyon.", answers: ["I was born in Lyon."] },
        { prompt: "She was offer a better salary.", answers: ["She was offered a better salary."] },
        { prompt: "He got hurt badly when he was fell.", answers: ["He got hurt badly when he fell."] },
        { prompt: "We were showed the way by a policeman.", answers: ["We were shown the way by a policeman."] },
        { prompt: "The room is been cleaned right now.", answers: ["The room is being cleaned right now."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with the person as subject." },
      items: [
        { prompt: "They sent me an invitation.", answers: ["I was sent an invitation."] },
        { prompt: "Someone told us the news.", answers: ["We were told the news."] },
        { prompt: "They paid her 500 euros.", answers: ["She was paid 500 euros."] },
        { prompt: "They asked him a difficult question.", answers: ["He was asked a difficult question."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "was", "given", "a second chance."] },
        { words: ["Where", "were", "you", "born?"] },
        { words: ["He", "got", "caught", "by the police."] },
        { words: ["We", "were", "offered", "free tickets."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Many houses got", "damaged in the storm."],
        ["I was told", "to wait outside."],
        ["She got", "married in June."],
        ["The winners were given", "a gold medal."],
        ["My grandfather was born", "in a small village."],
      ],
    },
  ],
})
