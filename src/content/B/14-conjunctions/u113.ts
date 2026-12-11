import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 113,
  title: "Although, though, even though, in spite of, despite",
  summary: { en: "Express contrast with although, though, even though (+ clause) and in spite of, despite (+ noun or -ing)." },
  lesson: [
    {
      title: "Although, though, even though",
      en: "After although / even though we use a subject + verb. Even though is stronger. Though can also come at the end of a sentence in informal speech (= however).",
      examples: [
        { en: "Although it rained, we enjoyed the trip." },
        { en: "Even though he was tired, he couldn’t sleep." },
        { en: "The hotel was nice. The food wasn’t great, though." },
      ],
    },
    {
      title: "In spite of and despite",
      en: "After in spite of / despite we use a noun, a pronoun or -ing (not a clause). Despite has no of. We can say in spite of the fact (that) + clause.",
      table: [
        ["+ clause", "+ noun / -ing"],
        ["Although it rained, we went out.", "In spite of the rain, we went out."],
        ["Although she was ill, she came.", "Despite being ill, she came."],
        ["Although he is rich, he’s unhappy.", "Despite the fact that he is rich, he’s unhappy."],
      ],
      examples: [
        { en: "In spite of / despite is not followed by of in despite: despite the weather (not despite of)" },
        { en: "Compare with but: It rained, but we went out." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with although, in spite of or despite." },
      items: [
        { prompt: "___ the traffic, we arrived on time.", blanks: [["In spite of", "Despite"]] },
        { prompt: "___ it was late, she kept working.", blanks: [["Although", "Even though", "Though"]] },
        { prompt: "We enjoyed the holiday ___ the bad weather.", blanks: [["in spite of", "despite"]] },
        { prompt: "___ being very tired, I couldn’t sleep.", blanks: [["Despite", "In spite of"]] },
        { prompt: "I went to work ___ I felt ill.", blanks: [["although", "even though", "though"]] },
        { prompt: "She passed the exam ___ not studying much.", blanks: [["despite", "in spite of"]] },
        { prompt: "___ he’s 80, he still runs every day.", blanks: [["Although", "Even though", "Though"]] },
        { prompt: "They lost the match ___ playing well.", blanks: [["despite", "in spite of"]] },
        { prompt: "___ the fact that it was cold, we swam.", blanks: [["Despite", "In spite of"]] },
        { prompt: "The film was good. It was a bit long, ___.", blanks: [["though"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ the rain, the match continued.", options: ["Although", "Despite", "Even though", "Despite of"], answer: 1 },
        { prompt: "___ she is young, she is very wise.", options: ["In spite of", "Although", "Despite", "In spite"], answer: 1 },
        { prompt: "He went out ___ having a cold.", options: ["although", "in spite of", "even though", "despite of"], answer: 1 },
        { prompt: "___ it was expensive, I bought it.", options: ["Despite", "Even though", "In spite of", "Despite of"], answer: 1 },
        { prompt: "I didn’t get the job ___ my qualifications.", options: ["although", "in spite of", "though", "even"], answer: 1 },
        { prompt: "___ working hard, he didn’t pass.", options: ["Although", "Despite", "Even though", "Though"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Despite of the weather, we went out.", answers: ["Despite the weather, we went out.", "In spite of the weather, we went out."] },
        { prompt: "Although the rain, we played tennis.", answers: ["Although it was raining, we played tennis.", "Despite the rain, we played tennis."] },
        { prompt: "In spite of she was tired, she went to the party.", answers: ["Although she was tired, she went to the party.", "In spite of being tired, she went to the party."] },
        { prompt: "Even though of the noise, I slept well.", answers: ["Despite the noise, I slept well.", "In spite of the noise, I slept well."] },
        { prompt: "Despite he is rich, he is not happy.", answers: ["Although he is rich, he is not happy.", "Despite being rich, he is not happy."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "Although it was cold, we went for a walk. (in spite of)", answers: ["In spite of the cold, we went for a walk."] },
        { prompt: "Although he was injured, he finished the race. (despite being)", answers: ["Despite being injured, he finished the race."] },
        { prompt: "She went to work despite feeling ill. (although)", answers: ["She went to work although she felt ill.", "Although she felt ill, she went to work."] },
        { prompt: "In spite of the noise, the baby slept. (even though)", answers: ["Even though it was noisy, the baby slept.", "The baby slept even though it was noisy."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Despite", "the", "rain,", "we", "had fun."] },
        { words: ["Although", "I", "was", "tired,", "I went out."] },
        { words: ["In spite", "of", "his age,", "he’s very fit."] },
        { words: ["She", "smiled", "even though", "she", "was sad."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Although the hotel was expensive,", "the rooms were small."],
        ["Despite the delay,", "we arrived in time."],
        ["Even though I set an alarm,", "I overslept."],
        ["In spite of feeling nervous,", "she gave a great speech."],
        ["I liked the film.", "The ending was a bit sad, though."],
      ],
    },
  ],
})
