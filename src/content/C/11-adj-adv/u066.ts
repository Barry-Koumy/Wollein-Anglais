import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 66,
  title: "Position of adjectives: before and after the noun",
  summary: { en: "Know which adjectives go only before a noun (main, utter), only after a verb (asleep, alone), and which can follow the noun (the people involved)." },
  lesson: [
    {
      title: "Attributive-only and predicative-only adjectives",
      en: "Most adjectives can go before a noun (attributive) or after a linking verb (predicative). But some adjectives are used only before a noun: chief, main, only, principal, sole, utter, mere, former, elder, eldest. Others, many beginning with a-, are used only after a verb: afraid, alive, alone, asleep, awake, aware, ill (= sick, in British English), well, glad.",
      table: [
        ["Before a noun only", "After a verb only"],
        ["the main reason (not the reason is main)", "The baby is asleep. (not an asleep baby)"],
        ["my elder sister", "She was alone. (not an alone woman)"],
        ["utter nonsense", "Are you awake?"],
      ],
      examples: [
        { en: "Alternatives before a noun: a sleeping baby, a living creature, a frightened child, a lonely man." },
      ],
    },
    {
      title: "Adjectives after the noun",
      en: "Some adjectives can or must follow the noun: with something/anything/nobody etc., in fixed expressions, with measurement, and with adjectives such as involved, concerned, present, responsible, available, possible, which change meaning by position.",
      table: [
        ["Before the noun", "After the noun"],
        ["the concerned parents (worried)", "the parents concerned (the ones affected)"],
        ["the present situation (current)", "the people present (who were there)"],
        ["a responsible person (sensible)", "the person responsible (who caused it)"],
      ],
      examples: [
        { en: "I want something different. / Is there anybody important here?" },
        { en: "a river 100 metres wide / a man six feet tall" },
        { en: "Fixed: the Secretary General, the President elect, the time available" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct adjective (asleep, alive, alone, main, only, elder, responsible, present, involved, available)." },
      items: [
        { prompt: "Be quiet! The baby is ___.", blanks: [["asleep"]] },
        { prompt: "The ___ reason I came was to see you.", blanks: [["main", "only"]] },
        { prompt: "Is the fish still ___?", blanks: [["alive"]] },
        { prompt: "My ___ brother is a pilot.", blanks: [["elder", "older"]] },
        { prompt: "Everyone ___ at the meeting agreed.", blanks: [["present"]] },
        { prompt: "She lives ___ in a big house.", blanks: [["alone"]] },
        { prompt: "The person ___ for the damage must pay.", blanks: [["responsible"]] },
        { prompt: "All the people ___ in the project were praised.", blanks: [["involved"]] },
        { prompt: "Are there any rooms ___ for tonight?", blanks: [["available"]] },
        { prompt: "He’s the ___ person who understands me.", blanks: [["only"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She was ___ during the operation.", options: ["sleeping", "asleep", "sleepy", "slept"], answer: 1 },
        { prompt: "There was a ___ child in the corner.", options: ["afraid", "frightened", "alone", "asleep"], answer: 1 },
        { prompt: "I want to talk to the people ___.", options: ["concerning", "concerned", "concerns", "concern"], answer: 1 },
        { prompt: "The ___ problem is money.", options: ["alone", "main", "asleep", "afraid"], answer: 1 },
        { prompt: "The tree was ten metres ___.", options: ["tallest", "tall", "taller", "in tall"], answer: 1 },
        { prompt: "Is there anything ___ in the paper?", options: ["interesting news", "interesting", "interest", "interested"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "There was an asleep dog on the sofa.", answers: ["There was a sleeping dog on the sofa."] },
        { prompt: "The reason is main.", answers: ["It is the main reason.", "That is the main reason."] },
        { prompt: "She felt very alone woman.", answers: ["She was a very lonely woman.", "She felt very alone."] },
        { prompt: "I want different something.", answers: ["I want something different."] },
        { prompt: "The responsible people for the accident were arrested.", answers: ["The people responsible for the accident were arrested."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the adjective in brackets in the correct position." },
      items: [
        { prompt: "The cat is sleeping. (asleep)", answers: ["The cat is asleep."] },
        { prompt: "Who caused the mistake? (responsible)", answers: ["Who was responsible for the mistake?", "Who is the person responsible?"] },
        { prompt: "Everyone who was there voted. (present)", answers: ["Everyone present voted."] },
        { prompt: "The river is 50 metres across. (wide)", answers: ["The river is 50 metres wide."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "children", "are", "still", "awake."] },
        { words: ["I’d", "like", "something", "cheaper."] },
        { words: ["The", "people", "involved", "were", "questioned."] },
        { words: ["My", "elder", "sister", "lives", "abroad."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Was anyone injured?", "Yes, everyone involved was taken to hospital."],
        ["I’m afraid", "of spiders."],
        ["The main thing", "is to stay calm."],
        ["The President elect", "will take office in January."],
        ["He was the only person", "still awake."],
      ],
    },
  ],
})
