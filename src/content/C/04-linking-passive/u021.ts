import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 21,
  title: "Linking verbs: appear, seem, become, get, grow",
  summary: { en: "Use linking verbs (be, seem, appear, become, get, grow, turn, prove, remain) followed by adjectives or noun phrases." },
  lesson: [
    {
      title: "Linking verbs + adjective",
      en: "Linking verbs connect the subject with a complement that describes it. They are followed by an adjective, not an adverb. Some describe a state (be, seem, appear, look, remain, stay, keep); others describe change (become, get, grow, turn, go, come).",
      table: [
        ["State", "Change"],
        ["She seemed upset.", "The weather turned cold."],
        ["He remained calm.", "Prices are getting higher."],
        ["Stay still!", "The milk has gone sour."],
      ],
      examples: [
        { en: "He grew more and more impatient." },
        { en: "Her dream came true." },
        { en: "Prove can mean “turn out to be”: The task proved (to be) impossible." },
      ],
    },
    {
      title: "Seem, appear + to be / to-infinitive",
      en: "After seem and appear we can use to be before adjectives and nouns; to be is often needed before noun phrases that classify. We can also use other infinitives, and it seems / appears that…",
      examples: [
        { en: "She seems (to be) happy in her new job." },
        { en: "He appears to be a reliable person." },
        { en: "The company appears to have lost a lot of money." },
        { en: "It seems that nobody saw the accident." },
      ],
    },
    {
      title: "Become, get, go, turn, grow",
      en: "Become is more formal than get. Go is used for changes for the worse and colours (go bald, go mad, go red). Turn is used for colours and ages (turn 40). Grow suggests a gradual change (grow old).",
      examples: [
        { en: "It’s getting dark." },
        { en: "He became famous overnight." },
        { en: "My father went grey in his forties." },
        { en: "The leaves are turning brown." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with an appropriate linking verb in the correct form (seem, become, get, go, turn, grow, remain, prove)." },
      items: [
        { prompt: "The music was so loud that he ___ deaf in one ear.", blanks: [["went"]] },
        { prompt: "Please ___ seated until the plane has stopped.", blanks: [["remain", "stay"]] },
        { prompt: "It’s ___ colder. Let’s go in.", blanks: [["getting"]] },
        { prompt: "She ___ a doctor after seven years of study.", blanks: [["became"]] },
        { prompt: "The new plan ___ to be a great success.", blanks: [["proved", "turned out"]] },
        { prompt: "He ___ 30 last week.", blanks: [["turned"]] },
        { prompt: "You ___ worried. Is everything all right?", blanks: [["seem", "look"]] },
        { prompt: "As he ___ older, he became wiser.", blanks: [["grew", "got"]] },
        { prompt: "Her face ___ red with embarrassment.", blanks: [["went", "turned"]] },
        { prompt: "The situation ___ unchanged for months.", blanks: [["remained"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "She looked very ___ when she heard the news.", options: ["sadly", "sad", "sadness", "saddened by"], answer: 1 },
        { prompt: "The weather turned ___ in the afternoon.", options: ["coldly", "cold", "colder than", "coldness"], answer: 1 },
        { prompt: "He ___ bald at a young age.", options: ["became to", "went", "got to", "turned to"], answer: 1 },
        { prompt: "The fish smells ___. Don’t eat it.", options: ["badly", "bad", "worse than", "badness"], answer: 1 },
        { prompt: "The plan appears ___ failed.", options: ["to be", "to have", "having", "of having"], answer: 1 },
        { prompt: "It ___ that the shop has closed.", options: ["seems to", "seems", "is seeming", "appears to be"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She seemed very happily.", answers: ["She seemed very happy."] },
        { prompt: "He became angrily when I told him.", answers: ["He became angry when I told him."] },
        { prompt: "The milk has turned sourly.", answers: ["The milk has turned sour."] },
        { prompt: "It appears that he to be lying.", answers: ["It appears that he is lying.", "He appears to be lying."] },
        { prompt: "She got a famous actress.", answers: ["She became a famous actress."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "It seems that she is ill. (She seems…)", answers: ["She seems to be ill."] },
        { prompt: "The task was more difficult than expected in the end. (proved)", answers: ["The task proved more difficult than expected.", "The task proved to be more difficult than expected."] },
        { prompt: "His hair became grey. (went)", answers: ["His hair went grey.", "He went grey."] },
        { prompt: "It appears that they have left. (They appear…)", answers: ["They appear to have left."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "leaves", "are", "turning", "red."] },
        { words: ["She", "remained", "calm", "during", "the crisis."] },
        { words: ["It’s", "getting", "late,", "let’s", "go."] },
        { words: ["He", "seems", "to", "be", "a nice man."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["As the evening went on,", "the guests grew tired."],
        ["Their dream of a house by the sea", "finally came true."],
        ["The rumour proved", "to be false."],
        ["She went pale", "when she saw the letter."],
        ["Despite the noise,", "the baby stayed asleep."],
      ],
    },
  ],
})
