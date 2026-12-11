import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 1,
  title: "Present simple and continuous: subtle uses",
  summary: { en: "Go beyond the basics of present simple and continuous: state verbs used dynamically, always + continuous, and the continuous for temporary or changing situations." },
  lesson: [
    {
      title: "Permanent vs temporary, general vs in progress",
      en: "The present simple describes permanent situations, habits and general truths. The present continuous describes situations in progress, temporary situations and gradual change.",
      table: [
        ["Present simple", "Present continuous"],
        ["She works for a bank. (permanent)", "She’s working from home this month. (temporary)"],
        ["Prices rise when demand grows. (general)", "Prices are rising sharply. (change in progress)"],
        ["I live in Lyon.", "I’m living with my parents until I find a flat."],
      ],
      examples: [
        { en: "The climate is getting warmer every decade." },
        { en: "More and more people are choosing to work remotely." },
      ],
    },
    {
      title: "State verbs with a dynamic meaning",
      en: "Verbs that usually describe states (think, have, see, be, appear, feel, look, measure, weigh, taste) can be used in the continuous when they describe an action or a temporary behaviour.",
      table: [
        ["State (simple)", "Action / temporary (continuous)"],
        ["I think it’s a good idea. (opinion)", "I’m thinking about changing jobs. (mental activity)"],
        ["She has two cars. (possession)", "She’s having lunch. (activity)"],
        ["He is very selfish. (character)", "He’s being very selfish today. (behaviour now)"],
        ["The parcel weighs 3 kilos.", "They’re weighing the luggage."],
      ],
      examples: [
        { en: "I see what you mean. / I’m seeing the dentist on Friday. (meeting)" },
      ],
    },
    {
      title: "Always + continuous; I’m hoping / I was wondering",
      en: "Always / constantly / forever + present continuous describes a repeated action that the speaker finds annoying or surprising. The continuous of hope, wonder, want can make a request more tentative and polite.",
      examples: [
        { en: "He’s always leaving his dirty cups on my desk!" },
        { en: "She’s constantly checking her phone." },
        { en: "I’m hoping you can help me with something." },
        { en: "I was wondering if you could lend me your car." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present simple or present continuous of the verb in brackets." },
      items: [
        { prompt: "Water ___ (boil) at 100°C at sea level.", blanks: [["boils"]] },
        { prompt: "I ___ (stay) at a hotel until my flat is ready.", blanks: [["’m staying", "am staying"]] },
        { prompt: "You ___ (be) very quiet today. Is anything wrong?", blanks: [["’re being", "are being"]] },
        { prompt: "This soup ___ (taste) wonderful.", blanks: [["tastes"]] },
        { prompt: "She ___ (always / borrow) my things without asking!", blanks: [["’s always borrowing", "is always borrowing"]] },
        { prompt: "I ___ (think) of moving to Canada next year.", blanks: [["’m thinking", "am thinking"]] },
        { prompt: "The population of the city ___ (grow) rapidly.", blanks: [["is growing", "’s growing"]] },
        { prompt: "He ___ (own) three restaurants in the city centre.", blanks: [["owns"]] },
        { prompt: "We ___ (have) a party on Saturday. Can you come?", blanks: [["’re having", "are having"]] },
        { prompt: "I ___ (hope) you can give me some advice.", blanks: [["’m hoping", "am hoping"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "I ___ what you mean, but I don’t agree.", options: ["’m seeing", "see", "am see", "seeing"], answer: 1 },
        { prompt: "The doctor ___ a patient at the moment. Can you wait?", options: ["sees", "is seeing", "has seen", "see"], answer: 1 },
        { prompt: "My brother ___ in Berlin, but he’s from Rome.", options: ["is living", "lives", "is live", "living"], answer: 1 },
        { prompt: "Why ___ so rude to our guests tonight?", options: ["are you", "are you being", "do you be", "have you been"], answer: 1 },
        { prompt: "You ___ for ages. Hurry up!", options: ["take", "are taking", "taking", "have take"], answer: 1 },
        { prompt: "Sorry, I ___ a word you’re saying.", options: ["am not understanding", "don’t understand", "am understand not", "not understand"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I am knowing the answer to this question.", answers: ["I know the answer to this question."] },
        { prompt: "She is belonging to a tennis club.", answers: ["She belongs to a tennis club."] },
        { prompt: "Look! It snows.", answers: ["Look! It’s snowing.", "Look! It is snowing."] },
        { prompt: "He always is complaining about his job.", answers: ["He is always complaining about his job.", "He’s always complaining about his job."] },
        { prompt: "These days I work from home while the office is redecorated.", answers: ["These days I’m working from home while the office is being redecorated."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "It annoys me that he interrupts me all the time. (always)", answers: ["He’s always interrupting me.", "He is always interrupting me."] },
        { prompt: "Could you possibly help me? (I was wondering)", answers: ["I was wondering if you could help me."] },
        { prompt: "Is he behaving in a silly way on purpose? (being)", answers: ["Is he being silly on purpose?"] },
        { prompt: "The number of tourists increases each year. (more and more)", answers: ["More and more tourists are coming each year.", "More and more tourists come each year."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She’s", "always", "losing", "her", "keys."] },
        { words: ["I’m", "thinking", "of", "taking", "a gap year."] },
        { words: ["The", "weather", "is", "getting", "worse."] },
        { words: ["This", "bag", "weighs", "about", "ten kilos."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’m seeing the manager", "at three this afternoon."],
        ["Unemployment is falling", "for the third month in a row."],
        ["You’re being", "unusually generous today."],
        ["I’m having", "a few problems with my laptop."],
        ["My sister has", "a very good memory."],
      ],
    },
  ],
})
