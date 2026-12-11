import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 35,
  title: "Had better; it’s time…",
  summary: { en: "Use had better to give strong advice for a particular situation, and it’s time (for somebody) to do / it’s time somebody did." },
  lesson: [
    {
      title: "Had better",
      en: "I’d better do something = it is advisable; if I don’t, there may be a problem. The form is always had (not have), followed by the base verb. The negative is had better not.",
      table: [
        ["Had better", "Should"],
        ["for a particular situation now", "for general advice too"],
        ["You’d better hurry. The train leaves in five minutes.", "You should exercise more."],
      ],
      examples: [
        { en: "It’s going to rain. We’d better take an umbrella." },
        { en: "You’d better not be late again, or you’ll lose your job." },
        { en: "I’d better go now. My parents are waiting." },
        { en: "Had better refers to the present or future, not the past." },
      ],
    },
    {
      title: "It’s time…",
      en: "It’s time to do something / It’s time for somebody to do something. It’s time + past simple means “it should have happened already”: the past form has a present meaning. We can say it’s high time / it’s about time to make it stronger.",
      examples: [
        { en: "It’s time to go home." },
        { en: "It’s time for the children to go to bed." },
        { en: "It’s late. It’s time we left." },
        { en: "You’re 30! It’s about time you learned to cook." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with had better (not), or it’s time + the correct form of the verb." },
      items: [
        { prompt: "It’s cold outside. You ___ (wear) a coat.", blanks: [["had better wear", "’d better wear", "'d better wear"]] },
        { prompt: "The baby is sleeping. We ___ (make) any noise.", blanks: [["had better not make", "’d better not make"]] },
        { prompt: "It’s 11 o’clock. It’s time we ___ (go) to bed.", blanks: [["went"]] },
        { prompt: "It’s time ___ (start) the meeting.", blanks: [["to start"]] },
        { prompt: "I ___ (check) the train times before we leave.", blanks: [["had better check", "’d better check", "'d better check"]] },
        { prompt: "You ___ (tell) Mum about the broken vase. She’ll be furious.", blanks: [["had better not tell", "’d better not tell"]] },
        { prompt: "It’s about time you ___ (get) a job.", blanks: [["got"]] },
        { prompt: "We ___ (hurry). The shop closes in ten minutes.", blanks: [["had better hurry", "’d better hurry"]] },
        { prompt: "It’s time for the children ___ (have) a bath.", blanks: [["to have"]] },
        { prompt: "It’s high time the government ___ (do) something about it.", blanks: [["did"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "You’d better ___ to the doctor.", options: ["to go", "go", "going", "went"], answer: 1 },
        { prompt: "It’s time we ___ home.", options: ["go", "went", "will go", "going"], answer: 1 },
        { prompt: "We ___ leave now, or we’ll miss the plane.", options: ["have better", "had better", "would better", "better had"], answer: 1 },
        { prompt: "You’d better ___ late.", options: ["don’t be", "not be", "not to be", "no be"], answer: 1 },
        { prompt: "It’s time ___ a decision.", options: ["making", "to make", "we make", "made"], answer: 1 },
        { prompt: "It’s about time she ___ her room.", options: ["tidies", "tidied", "tidy", "tidying"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You have better phone her.", answers: ["You had better phone her.", "You’d better phone her."] },
        { prompt: "We’d better to leave now.", answers: ["We’d better leave now.", "We had better leave now."] },
        { prompt: "It’s time we go home.", answers: ["It’s time we went home.", "It’s time to go home."] },
        { prompt: "You’d not better be late.", answers: ["You’d better not be late.", "You had better not be late."] },
        { prompt: "It’s time for you leaving.", answers: ["It’s time for you to leave."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "I think you should take a taxi; otherwise you’ll be late. (had better)", answers: ["You’d better take a taxi.", "You had better take a taxi."] },
        { prompt: "We should go to bed now. It’s late. (It’s time we)", answers: ["It’s time we went to bed."] },
        { prompt: "Don’t touch that — it’s hot! (had better not)", answers: ["You’d better not touch that.", "You had better not touch that."] },
        { prompt: "You should have a holiday — you’ve worked so hard. (It’s time you)", answers: ["It’s time you had a holiday."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We’d", "better", "book", "a table."] },
        { words: ["It’s", "time", "we", "went", "home."] },
        { words: ["You’d", "better", "not", "forget."] },
        { words: ["It’s", "time", "for", "us", "to go."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the situations with the advice." },
      pairs: [
        ["The film starts in five minutes.", "We’d better hurry."],
        ["You’re 35 and still live with your parents.", "It’s time you found your own place."],
        ["The road is icy.", "You’d better drive slowly."],
        ["It’s midnight.", "It’s time to go to bed."],
        ["The boss is in a bad mood.", "You’d better not ask for a raise today."],
      ],
    },
  ],
})
