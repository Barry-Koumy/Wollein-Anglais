import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 7,
  title: "Past perfect continuous, past perfect and past continuous",
  summary: { en: "Distinguish the past perfect continuous (duration up to a past time), the past perfect simple (completed result) and the past continuous (in progress at a past time)." },
  lesson: [
    {
      title: "Past perfect continuous",
      en: "The past perfect continuous (had been + -ing) describes an activity that continued up to a point in the past, or which had just stopped and whose effects were visible then.",
      examples: [
        { en: "When I arrived, she had been waiting for an hour." },
        { en: "His clothes were dirty because he had been working in the garage." },
        { en: "We had been driving for six hours when the car broke down." },
      ],
    },
    {
      title: "Comparing three past forms",
      en: "These three forms all look at the past, but each one has a different focus.",
      table: [
        ["Form", "Focus", "Example"],
        ["past continuous", "in progress at that moment", "At 9 she was studying."],
        ["past perfect continuous", "duration up to then", "By 9 she had been studying for three hours."],
        ["past perfect simple", "completed result before then", "By 9 she had finished the chapter."],
      ],
      examples: [
        { en: "Note: we use the past perfect simple, not continuous, with state verbs and with numbers/quantities: I had known him for years. / She had written six letters." },
        { en: "The past perfect continuous is the past equivalent of the present perfect continuous: I’m tired; I’ve been running. → I was tired; I had been running." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the past continuous, past perfect or past perfect continuous of the verb in brackets." },
      items: [
        { prompt: "The road was wet because it ___ (rain) all night.", blanks: [["had been raining", "’d been raining"]] },
        { prompt: "When I phoned her, she ___ (have) dinner.", blanks: [["was having"]] },
        { prompt: "By the time we got there, they ___ (eat) everything.", blanks: [["had eaten", "’d eaten"]] },
        { prompt: "She ___ (work) at the company for ten years when she was promoted.", blanks: [["had been working", "had worked", "’d been working"]] },
        { prompt: "I ___ (know) him for years before I discovered his secret.", blanks: [["had known", "’d known"]] },
        { prompt: "He was out of breath because he ___ (run).", blanks: [["had been running", "’d been running"]] },
        { prompt: "At midnight, we ___ (still / talk).", blanks: [["were still talking"]] },
        { prompt: "They ___ (look) for the dog for hours before they found it.", blanks: [["had been looking", "’d been looking"]] },
        { prompt: "I ___ (drive) home when I saw the accident.", blanks: [["was driving"]] },
        { prompt: "By Friday she ___ (finish) all her exams.", blanks: [["had finished", "’d finished"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "Her eyes were red. She ___.", options: ["was crying", "had been crying", "had cried it", "cried already"], answer: 1 },
        { prompt: "I ___ for twenty minutes when the bus finally came.", options: ["was waiting", "had been waiting", "have waited", "am waiting"], answer: 1 },
        { prompt: "By 2010, he ___ four novels.", options: ["had been writing", "had written", "was writing", "has written"], answer: 1 },
        { prompt: "When I came in, they ___ about me — they stopped suddenly.", options: ["talked", "had been talking", "have talked", "are talking"], answer: 1 },
        { prompt: "At 6 p.m. yesterday, I ___ the train home.", options: ["had been taking", "was taking", "had taken", "have taken"], answer: 1 },
        { prompt: "She ___ the job for long when she realised she hated it.", options: ["wasn’t doing", "hadn’t been doing", "didn’t do", "hasn’t done"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I had been knowing her for ten years when we got married.", answers: ["I had known her for ten years when we got married."] },
        { prompt: "When I arrived, he had been writing three emails.", answers: ["When I arrived, he had written three emails."] },
        { prompt: "She was tired because she was working all day.", answers: ["She was tired because she had been working all day."] },
        { prompt: "They have been playing for an hour when it started to rain.", answers: ["They had been playing for an hour when it started to rain."] },
        { prompt: "At 9 p.m. I had been having dinner with friends.", answers: ["At 9 p.m. I was having dinner with friends."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the past perfect continuous." },
      items: [
        { prompt: "I was tired. I had studied all night. (been)", answers: ["I was tired because I had been studying all night."] },
        { prompt: "We started waiting at 2. The doctor saw us at 4. (We had…)", answers: ["We had been waiting for two hours when the doctor saw us."] },
        { prompt: "He began playing the piano at 5. By 20, he was a professional. (He had…)", answers: ["He had been playing the piano for fifteen years when he became a professional."] },
        { prompt: "The ground was wet. It rained earlier. (It had…)", answers: ["It had been raining."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "had", "been", "walking", "for hours."] },
        { words: ["She", "was", "reading", "when", "I called."] },
        { words: ["He", "had", "been", "working", "too hard."] },
        { words: ["I", "had", "already", "eaten", "when they arrived."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["He was covered in flour", "because he had been baking."],
        ["They had been travelling for days", "before they reached the border."],
        ["At midnight, I was still", "trying to finish my essay."],
        ["By the end of the day, she had sold", "all her paintings."],
        ["We had been dating for three years", "when he proposed."],
      ],
    },
  ],
})
