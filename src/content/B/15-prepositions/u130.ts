import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 130,
  title: "Adjective + preposition (1)",
  summary: { en: "Learn adjectives followed by of, to, about, with: nice of you, kind to her, angry about, angry with." },
  lesson: [
    {
      title: "It’s nice of you / be nice to",
      en: "We say it’s + adjective + of somebody to do something (nice, kind, stupid, silly, careless, generous, polite, mean). We say be + adjective + to somebody for behaviour towards someone (nice, kind, good, polite, rude, friendly, mean).",
      examples: [
        { en: "It was very kind of you to help me." },
        { en: "It was silly of me to forget my keys." },
        { en: "She was very nice to me when I was ill." },
        { en: "Why are you always so rude to your sister?" },
      ],
    },
    {
      title: "Angry, upset, excited…",
      en: "Adjectives of feeling take about for things and with for people. Some adjectives take at or by.",
      table: [
        ["about (a situation)", "with (a person)", "at / by"],
        ["angry / upset / worried about", "angry / annoyed / furious with", "surprised / shocked at / by"],
        ["excited / nervous about", "pleased / delighted with", "amazed / astonished at / by"],
      ],
      examples: [
        { en: "Are you excited about your trip?" },
        { en: "I’m angry with him about what he said." },
        { en: "We were shocked by the news." },
        { en: "Pleased with also works for things: I’m very pleased with my new car." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with of, to, about, with, at or by." },
      items: [
        { prompt: "It was very generous ___ you to pay for dinner.", blanks: [["of"]] },
        { prompt: "Why are you so unkind ___ your brother?", blanks: [["to"]] },
        { prompt: "She’s very nervous ___ her exam tomorrow.", blanks: [["about"]] },
        { prompt: "I’m angry ___ you. You lied to me!", blanks: [["with"]] },
        { prompt: "We were all amazed ___ his talent.", blanks: [["at", "by"]] },
        { prompt: "I’m really pleased ___ my results.", blanks: [["with"]] },
        { prompt: "It was careless ___ me to leave the door open.", blanks: [["of"]] },
        { prompt: "He’s always polite ___ customers.", blanks: [["to"]] },
        { prompt: "I’m worried ___ my grandmother. She’s ill.", blanks: [["about"]] },
        { prompt: "Everyone was shocked ___ the price.", blanks: [["at", "by"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It was nice ___ them to invite us.", options: ["to", "of", "for", "with"], answer: 1 },
        { prompt: "She is always very kind ___ animals.", options: ["of", "to", "with", "about"], answer: 1 },
        { prompt: "Are you excited ___ the holiday?", options: ["with", "about", "of", "to"], answer: 1 },
        { prompt: "The teacher was furious ___ the students.", options: ["about", "with", "of", "to"], answer: 1 },
        { prompt: "I was surprised ___ how big the city was.", options: ["of", "by", "with", "to"], answer: 1 },
        { prompt: "Don’t be rude ___ the waiter.", options: ["with", "to", "of", "about"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It was very kind for you to help.", answers: ["It was very kind of you to help."] },
        { prompt: "I’m very angry on him.", answers: ["I’m very angry with him."] },
        { prompt: "She’s worried for the test.", answers: ["She’s worried about the test."] },
        { prompt: "He was very friendly with me. He smiled and said hello.", answers: ["He was very friendly to me. He smiled and said hello."] },
        { prompt: "We were surprised of the result.", answers: ["We were surprised by the result.", "We were surprised at the result."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "You helped me. That was very nice. (It was nice of…)", answers: ["It was nice of you to help me."] },
        { prompt: "He shouted at his colleague. That wasn’t polite. (He was rude…)", answers: ["He was rude to his colleague."] },
        { prompt: "The news shocked us. (We were shocked…)", answers: ["We were shocked by the news.", "We were shocked at the news."] },
        { prompt: "I feel happy with my exam results. (pleased)", answers: ["I’m pleased with my exam results.", "I am pleased with my exam results."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It", "was", "stupid", "of", "me to say that."] },
        { words: ["She’s", "very", "nice", "to", "everyone."] },
        { words: ["Are", "you", "angry", "with", "me?"] },
        { words: ["I’m", "excited", "about", "the", "concert."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["It was generous", "of him to lend us his car."],
        ["The nurse was very kind", "to my mother."],
        ["I’m a bit nervous", "about my driving test."],
        ["She was furious", "with her boyfriend."],
        ["We were amazed", "at how quickly she learned."],
      ],
    },
  ],
})
