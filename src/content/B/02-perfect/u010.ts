import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 10,
  title: "Present perfect continuous or simple?",
  summary: { en: "Compare the present perfect continuous (activity, how long) with the present perfect simple (result, how much / how many)." },
  lesson: [
    {
      title: "Activity or result?",
      en: "The present perfect continuous focuses on the activity itself; it may or may not be finished. The present perfect simple focuses on the completed result.",
      table: [
        ["Continuous (activity)", "Simple (result)"],
        ["I’ve been painting the kitchen. (not finished?)", "I’ve painted the kitchen. (it’s finished)"],
        ["She’s been writing emails all morning.", "She’s written ten emails."],
        ["How long have you been reading?", "How many pages have you read?"],
      ],
      examples: [
        { en: "My hands are covered in paint because I’ve been painting." },
        { en: "The kitchen looks lovely. I’ve painted it blue." },
      ],
    },
    {
      title: "How long or how many?",
      en: "Use the continuous with how long, for and since for a continuing activity. Use the simple to say how much, how many or how many times.",
      examples: [
        { en: "They’ve been playing tennis for two hours." },
        { en: "They’ve played three matches today." },
        { en: "Some verbs (know, like, believe, own…) are not used in the continuous: I’ve known her for years." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the present perfect simple or continuous." },
      items: [
        { prompt: "I ___ (read) your book. It’s great — I’m on chapter five.", blanks: [["have been reading", "’ve been reading", "'ve been reading"]] },
        { prompt: "I ___ (read) your book. Here it is — thanks for lending it to me.", blanks: [["have read", "’ve read", "'ve read"]] },
        { prompt: "She ___ (write) three letters this morning.", blanks: [["has written", "’s written"]] },
        { prompt: "She ___ (write) letters all morning.", blanks: [["has been writing", "’s been writing"]] },
        { prompt: "How many times ___ you ___ (fail) your driving test?", blanks: [["have"], ["failed"]] },
        { prompt: "How long ___ you ___ (learn) to drive?", blanks: [["have"], ["been learning"]] },
        { prompt: "I ___ (know) Jack since we were children.", blanks: [["have known", "’ve known", "'ve known"]] },
        { prompt: "We ___ (walk) for hours. Can we stop?", blanks: [["have been walking", "’ve been walking"]] },
        { prompt: "They ___ (sell) 500 copies so far.", blanks: [["have sold", "’ve sold"]] },
        { prompt: "It ___ (rain) all day.", blanks: [["has been raining", "’s been raining"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ six cups of coffee today.", options: ["’ve been drinking", "’ve drunk", "drink", "’m drinking"], answer: 1 },
        { prompt: "Sorry I’m late. ___ long?", options: ["Have you waited", "Have you been waiting", "Did you wait", "Are you waiting"], answer: 1 },
        { prompt: "I ___ this phone for three years.", options: ["’ve been having", "’ve had", "have", "had been"], answer: 1 },
        { prompt: "She ___ all her exams. She’s so happy!", options: ["’s been passing", "’s passed", "passes", "is passing"], answer: 1 },
        { prompt: "Look at your face! ___ chocolate?", options: ["Have you eaten", "Have you been eating", "Did you eat", "Are you eating"], answer: 1 },
        { prompt: "He ___ to fix the TV for hours, but it still doesn’t work.", options: ["has tried", "has been trying", "tries", "tried"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ve been knowing her for ten years.", answers: ["I’ve known her for ten years.", "I have known her for ten years."] },
        { prompt: "She’s been reading four books this month.", answers: ["She’s read four books this month.", "She has read four books this month."] },
        { prompt: "How many kilometres have you been running today?", answers: ["How many kilometres have you run today?"] },
        { prompt: "I’ve cleaned all morning and I’m tired.", answers: ["I’ve been cleaning all morning and I’m tired.", "I have been cleaning all morning and I’m tired."] },
        { prompt: "We’ve been owning this car since 2015.", answers: ["We’ve owned this car since 2015.", "We have owned this car since 2015."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with the word in brackets, choosing the simple or the continuous." },
      items: [
        { prompt: "Ben is still repairing the roof. He started this morning. (repair / since)", answers: ["Ben has been repairing the roof since this morning.", "Ben’s been repairing the roof since this morning."] },
        { prompt: "I finished the book. (read)", answers: ["I have read the book.", "I’ve read the book."] },
        { prompt: "Lucy started learning Chinese two years ago. She’s still learning. (for)", answers: ["Lucy has been learning Chinese for two years.", "Lucy’s been learning Chinese for two years."] },
        { prompt: "I made four cakes. (bake)", answers: ["I have baked four cakes.", "I’ve baked four cakes."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["How", "many", "emails", "have", "you", "sent?"] },
        { words: ["How", "long", "have", "you", "been", "working", "here?"] },
        { words: ["I’ve", "been", "cleaning", "the house", "all day."] },
        { words: ["She’s", "already", "cleaned", "three rooms."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions with the best answers." },
      pairs: [
        ["How long have you been driving?", "For about three hours."],
        ["How many kilometres have you driven?", "About 300."],
        ["What have you been doing?", "Gardening — look at my hands!"],
        ["Have you finished the report?", "Yes, I’ve just sent it."],
        ["Have you been crying?", "Yes, I’ve been watching a sad film."],
      ],
    },
  ],
})
