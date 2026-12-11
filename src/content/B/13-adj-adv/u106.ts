import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 106,
  title: "Comparatives (2): much better, any better, the sooner the better",
  summary: { en: "Make comparatives stronger or weaker (much better, a bit cheaper), use any/no + comparative, and double comparatives." },
  lesson: [
    {
      title: "Much, a lot, far, a bit, slightly",
      en: "We can use much / a lot / far (= a big difference) and a bit / a little / slightly (= a small difference) before comparatives. Even makes the comparison stronger.",
      table: [
        ["Big difference", "Small difference"],
        ["much bigger / a lot cheaper / far more expensive", "a bit older / a little faster / slightly better"],
      ],
      examples: [
        { en: "This hotel is much nicer than the last one." },
        { en: "Could you speak a bit more slowly?" },
        { en: "The second film was even better than the first." },
      ],
    },
    {
      title: "Any / no + comparative",
      en: "We use any and no with comparatives, especially any longer, no longer, no better.",
      examples: [
        { en: "I can’t wait any longer." },
        { en: "This one is no better than the other. (= not better at all)" },
        { en: "Is it any easier now?" },
      ],
    },
    {
      title: "Repeated comparatives; the… the…",
      en: "Comparative and comparative = increasing or decreasing continuously. The + comparative, the + comparative = one thing depends on another.",
      examples: [
        { en: "It’s getting colder and colder." },
        { en: "Travel is becoming more and more expensive." },
        { en: "The sooner, the better." },
        { en: "The more you practise, the better you get." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the sentences." },
      items: [
        { prompt: "This one is ___ cheaper — only 10 euros instead of 50.", blanks: [["much", "a lot", "far"]] },
        { prompt: "I’m feeling a ___ better today, thanks.", blanks: [["bit", "little"]] },
        { prompt: "It’s getting ___ and ___ (dark).", blanks: [["darker"], ["darker"]] },
        { prompt: "The ___ you study, the more you learn.", blanks: [["more"]] },
        { prompt: "I can’t stand it any ___.", blanks: [["longer", "more"]] },
        { prompt: "The ___ (soon) we leave, the ___ (early) we’ll arrive.", blanks: [["sooner"], ["earlier"]] },
        { prompt: "His second book was ___ better than his first.", blanks: [["even", "much", "far", "a lot"]] },
        { prompt: "Prices are getting ___ and ___ expensive.", blanks: [["more"], ["more"]] },
        { prompt: "The food here is ___ better than at the other place.", blanks: [["no", "much", "a lot", "far", "slightly"]] },
        { prompt: "Is the exam any ___ (easy) this year?", blanks: [["easier"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "This bag is ___ heavier than that one.", options: ["very", "much", "more", "many"], answer: 1 },
        { prompt: "The ___ I see him, the more I like him.", options: ["much", "more", "most", "many"], answer: 1 },
        { prompt: "My English is getting ___.", options: ["more better and better", "better and better", "best and best", "good and good"], answer: 1 },
        { prompt: "I can’t walk ___. My feet hurt.", options: ["no further", "any further", "any more further", "further any"], answer: 1 },
        { prompt: "It’s ___ more difficult than I thought.", options: ["very", "slightly", "many", "too"], answer: 1 },
        { prompt: "The ___ the better.", options: ["soon", "sooner", "soonest", "more soon"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This car is very cheaper than that one.", answers: ["This car is much cheaper than that one.", "This car is a lot cheaper than that one."] },
        { prompt: "It’s getting more cold and more cold.", answers: ["It’s getting colder and colder."] },
        { prompt: "The more you sleep, the more better you feel.", answers: ["The more you sleep, the better you feel."] },
        { prompt: "I can’t wait no longer.", answers: ["I can’t wait any longer.", "I can wait no longer."] },
        { prompt: "Things are getting more bad.", answers: ["Things are getting worse."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the… the…." },
      items: [
        { prompt: "If you practise more, you play better.", answers: ["The more you practise, the better you play.", "The more you practice, the better you play."] },
        { prompt: "If the room is bigger, it is more expensive.", answers: ["The bigger the room, the more expensive it is."] },
        { prompt: "If you leave earlier, you’ll arrive earlier.", answers: ["The earlier you leave, the earlier you’ll arrive."] },
        { prompt: "When I get older, I get happier.", answers: ["The older I get, the happier I am.", "The older I get, the happier I get."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "getting", "hotter", "and hotter."] },
        { words: ["The", "sooner", "the", "better."] },
        { words: ["She’s", "a", "lot", "taller", "than her brother."] },
        { words: ["I", "don’t", "work", "there", "any longer."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The more you read,", "the more you know."],
        ["The weather got worse", "and worse."],
        ["The train is much", "faster than the bus."],
        ["I’m a bit", "tired, but I’m fine."],
        ["He doesn’t live here", "any more."],
      ],
    },
  ],
})
