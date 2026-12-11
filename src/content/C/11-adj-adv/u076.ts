import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 76,
  title: "Adverbs of place, direction, frequency and time",
  summary: { en: "Use adverbs of place and direction (upstairs, abroad, here/there), frequency (hourly, every so often) and time (lately, ever since, from now on)." },
  lesson: [
    {
      title: "Place and direction",
      en: "Adverbs of place and direction usually go at the end. Some words are both adverbs and prepositions (inside, outside, above, below). Note: we don’t use to before home, abroad, upstairs, downstairs, here, there, somewhere.",
      examples: [
        { en: "Let’s go upstairs." },
        { en: "She lives abroad. (not lives in abroad)" },
        { en: "Here comes the bus! / There goes my bonus! (inversion with here/there + noun)" },
        { en: "Here it is. / There she is. (no inversion with pronouns)" },
      ],
    },
    {
      title: "Frequency",
      en: "Frequency adverbs include definite frequency (daily, weekly, hourly, every two weeks, twice a year), usually at the end, and indefinite frequency (always, often, now and then, from time to time, every so often).",
      table: [
        ["Definite (end position)", "Indefinite"],
        ["The magazine comes out monthly.", "We meet now and then."],
        ["I check my email twice a day.", "I go there from time to time."],
        ["Trains run every 15 minutes.", "Every so often, she calls me."],
      ],
      examples: [
      ],
    },
    {
      title: "Time",
      en: "Some time adverbs refer to a specific time (yesterday, now, then, tonight); others express duration or a relation to now (lately, recently, ever since, so far, from now on, by then, in the meantime).",
      examples: [
        { en: "I haven’t seen him lately." },
        { en: "From now on, I’ll be more careful." },
        { en: "She moved to Rome in 2015 and has lived there ever since." },
        { en: "The film starts at 8. In the meantime, let’s have dinner." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable adverb or phrase (abroad, upstairs, home, here, daily, now and then, lately, ever since, from now on, in the meantime)." },
      items: [
        { prompt: "She studied ___ for a year, in Japan.", blanks: [["abroad"]] },
        { prompt: "The bedrooms are ___.", blanks: [["upstairs"]] },
        { prompt: "___ comes the train!", blanks: [["Here"]] },
        { prompt: "The newspaper is published ___.", blanks: [["daily"]] },
        { prompt: "We go out for dinner ___ — not very often.", blanks: [["now and then", "from time to time", "every so often"]] },
        { prompt: "I’ve been really busy ___.", blanks: [["lately", "recently"]] },
        { prompt: "___, I’ll arrive on time. I promise.", blanks: [["From now on"]] },
        { prompt: "The doctor will see you in ten minutes. ___, please take a seat.", blanks: [["In the meantime", "Meanwhile"]] },
        { prompt: "They met in 2010 and have been friends ___.", blanks: [["ever since"]] },
        { prompt: "I went ___ early because I was tired.", blanks: [["home"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She works ___.", options: ["in abroad", "abroad", "to abroad", "at abroad"], answer: 1 },
        { prompt: "___ she is! I was looking for her.", options: ["Here is", "There", "There is", "Is there"], answer: 1 },
        { prompt: "I get paid ___.", options: ["month", "monthly", "monthlies", "in month"], answer: 1 },
        { prompt: "Haven’t you seen Tom ___?", options: ["late", "lately", "latest", "later"], answer: 1 },
        { prompt: "I go to the theatre ___ — maybe twice a year.", options: ["always", "from time to time", "daily", "constantly"], answer: 1 },
        { prompt: "___ now on, things will be different.", options: ["Since", "From", "By", "Of"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "We went to home after the film.", answers: ["We went home after the film."] },
        { prompt: "Here the bus comes!", answers: ["Here comes the bus!"] },
        { prompt: "I haven’t seen her late.", answers: ["I haven’t seen her lately."] },
        { prompt: "She lives in abroad.", answers: ["She lives abroad."] },
        { prompt: "Here is she!", answers: ["Here she is!"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "The magazine is published every week. (weekly)", answers: ["The magazine is published weekly."] },
        { prompt: "Occasionally, we go fishing. (from time to time)", answers: ["We go fishing from time to time.", "From time to time, we go fishing."] },
        { prompt: "Starting today, I’ll exercise every day. (From now on)", answers: ["From now on, I’ll exercise every day."] },
        { prompt: "He left school in 2015 and has worked here since that time. (ever since)", answers: ["He left school in 2015 and has worked here ever since."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["There", "goes", "the", "last", "bus."] },
        { words: ["I", "haven’t", "slept", "well", "lately."] },
        { words: ["They", "live", "and", "work", "abroad."] },
        { words: ["Every", "so", "often", "we", "eat out."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The buses run", "every ten minutes."],
        ["She moved to Spain in 2010 and", "has lived there ever since."],
        ["From now on,", "all staff must wear badges."],
        ["I haven’t been feeling well", "lately."],
        ["Here comes", "the bride!"],
      ],
    },
  ],
})
