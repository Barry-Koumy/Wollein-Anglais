import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 33,
  title: "Should (1): advice and expectation",
  summary: { en: "Use should to give advice, say what is right, and say what we expect to happen; should have done for past mistakes." },
  lesson: [
    {
      title: "Should for advice and opinions",
      en: "Should + base verb means it is a good thing to do or the right thing to do. We often use I think / I don’t think… should.",
      examples: [
        { en: "You look tired. You should go to bed." },
        { en: "You shouldn’t eat so much sugar." },
        { en: "I don’t think you should buy that car. (more usual than I think you shouldn’t)" },
        { en: "Should we tell her the truth?" },
      ],
    },
    {
      title: "Should for expectation",
      en: "Should can mean that something is probably true or will probably happen, because it is normal or expected.",
      examples: [
        { en: "She’s been studying hard, so she should pass the exam." },
        { en: "The parcel should arrive tomorrow." },
        { en: "There shouldn’t be any problems." },
      ],
    },
    {
      title: "Should have done",
      en: "Should have + past participle = it was a good thing to do, but somebody didn’t do it. Shouldn’t have done = somebody did it, but it was a mistake. Ought to (have) has the same meaning.",
      table: [
        ["Advice now", "About the past"],
        ["You should apologise.", "You should have apologised."],
        ["I shouldn’t say that.", "I shouldn’t have said that."],
      ],
      examples: [
        { en: "I’m sorry I’m late. I should have left earlier." },
        { en: "The train should have arrived by now. Where is it?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with should, shouldn’t, should have or shouldn’t have and the verb in brackets." },
      items: [
        { prompt: "You ___ (see) a doctor about that cough.", blanks: [["should see", "ought to see"]] },
        { prompt: "You ___ (drink) so much coffee. It’s bad for you.", blanks: [["shouldn’t drink", "should not drink", "shouldn't drink"]] },
        { prompt: "I failed the test. I ___ (study) more.", blanks: [["should have studied", "ought to have studied"]] },
        { prompt: "You ___ (shout) at him. He was only trying to help.", blanks: [["shouldn’t have shouted", "should not have shouted"]] },
        { prompt: "The film starts at eight, so it ___ (finish) around ten.", blanks: [["should finish"]] },
        { prompt: "We ___ (book) a table. Now there are no free tables.", blanks: [["should have booked"]] },
        { prompt: "It’s my fault. I ___ (tell) you earlier.", blanks: [["should have told"]] },
        { prompt: "He ___ (be) here by now. He left an hour ago.", blanks: [["should be", "should have arrived"]] },
        { prompt: "I ___ (eat) that last cake. Now I feel sick.", blanks: [["shouldn’t have eaten", "should not have eaten"]] },
        { prompt: "Do you think I ___ (accept) the offer?", blanks: [["should accept"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It’s cold. You ___ wear a coat.", options: ["mustn’t", "should", "shouldn’t", "should have"], answer: 1 },
        { prompt: "I ___ to the party. It was boring.", options: ["shouldn’t go", "shouldn’t have gone", "should went", "shouldn’t gone"], answer: 1 },
        { prompt: "I don’t think you ___ worry.", options: ["shouldn’t", "should", "should have", "ought"], answer: 1 },
        { prompt: "The train ___ at 10, but it was late.", options: ["should arrive", "should have arrived", "should arrived", "must arrive"], answer: 1 },
        { prompt: "Prices ___ come down soon. That’s what the experts say.", options: ["should have", "should", "shouldn’t have", "ought"], answer: 1 },
        { prompt: "You ___ told me you were coming! I’d have cooked.", options: ["should", "should have", "ought", "shouldn’t"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You should to call her.", answers: ["You should call her."] },
        { prompt: "I should have went to bed earlier.", answers: ["I should have gone to bed earlier."] },
        { prompt: "I think you shouldn’t buy it.", answers: ["I don’t think you should buy it."] },
        { prompt: "She should has finished by now.", answers: ["She should have finished by now."] },
        { prompt: "You shouldn’t have tell him.", answers: ["You shouldn’t have told him.", "You should not have told him."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using should have or shouldn’t have." },
      items: [
        { prompt: "I didn’t take an umbrella and I got wet. (I…)", answers: ["I should have taken an umbrella."] },
        { prompt: "He ate too much and felt ill. (He…)", answers: ["He shouldn’t have eaten so much.", "He shouldn’t have eaten too much.", "He should not have eaten so much."] },
        { prompt: "We didn’t leave early and missed the train. (We…)", answers: ["We should have left earlier.", "We should have left early."] },
        { prompt: "She spent all her money. (She…)", answers: ["She shouldn’t have spent all her money.", "She should not have spent all her money."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "should", "try", "this cake."] },
        { words: ["I", "should", "have", "listened", "to you."] },
        { words: ["Where", "should", "we", "meet?"] },
        { words: ["You", "shouldn’t", "have", "said", "that."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the problems with the advice." },
      pairs: [
        ["I’ve got a headache.", "You should take a break from the screen."],
        ["I can’t sleep.", "You shouldn’t drink coffee in the evening."],
        ["I’m always late for work.", "You should get up earlier."],
        ["I missed the bus.", "You should have left home earlier."],
        ["My phone is broken.", "You shouldn’t have dropped it."],
      ],
    },
  ],
})
