import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 2,
  title: "Present simple: habits, facts and routines",
  summary: { en: "Use the present simple for habits, repeated actions, permanent situations and general truths." },
  lesson: [
    {
      title: "Form",
      en: "The present simple uses the base verb, with -s/-es after he/she/it. Negatives and questions use do/does + base verb.",
      table: [
        ["Positive", "Negative", "Question"],
        ["I/we/you/they work", "I don’t work", "Do you work?"],
        ["he/she/it works", "she doesn’t work", "Does he work?"],
      ],
      examples: [
        { en: "My parents live in a small village." },
        { en: "Water boils at 100 degrees Celsius." },
        { en: "Does this bus stop at the station?" },
        { en: "I don’t eat meat." },
      ],
    },
    {
      title: "Use: habits, facts and how often",
      en: "We use it for things that happen again and again, things that are true in general, and permanent situations. It often goes with always, usually, often, sometimes, never, every day.\n\nSpelling of -s: watch → watches, go → goes, study → studies, play → plays. Have → has.",
      examples: [
        { en: "The museum opens at nine and closes at five." },
        { en: "How often do you go to the gym?" },
        { en: "Ben never drinks coffee after lunch." },
        { en: "The Earth goes round the Sun." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present simple of the verb in brackets." },
      items: [
        { prompt: "The shop ___ (close) at 8 p.m. on weekdays.", blanks: [["closes"]] },
        { prompt: "My sister ___ (not / like) horror films.", blanks: [["doesn’t like", "does not like", "doesn't like"]] },
        { prompt: "How often ___ you ___ (see) your cousins?", blanks: [["do"], ["see"]] },
        { prompt: "Rice ___ (grow) in warm, wet climates.", blanks: [["grows"]] },
        { prompt: "Tom ___ (study) every evening after dinner.", blanks: [["studies"]] },
        { prompt: "I ___ (not / understand) this word.", blanks: [["don’t understand", "do not understand", "don't understand"]] },
        { prompt: "What time ___ the film ___ (start)?", blanks: [["does"], ["start"]] },
        { prompt: "Bees ___ (make) honey.", blanks: [["make"]] },
        { prompt: "She ___ (watch) the news every morning.", blanks: [["watches"]] },
        { prompt: "We usually ___ (go) to the coast in August.", blanks: [["go"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "My brother ___ in a bank.", options: ["work", "works", "is work", "working"], answer: 1 },
        { prompt: "___ your flat have a balcony?", options: ["Do", "Does", "Is", "Has"], answer: 1 },
        { prompt: "Cats ___ to sleep a lot.", options: ["tends", "tend", "are tend", "tending"], answer: 1 },
        { prompt: "He ___ speak French, but he understands it.", options: ["isn’t", "doesn’t", "don’t", "not"], answer: 1 },
        { prompt: "What ___ this word mean?", options: ["do", "is", "does", "are"], answer: 2 },
        { prompt: "I ___ to the cinema very often.", options: ["am not going", "doesn’t go", "don’t go", "not go"], answer: 2 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She don’t live here any more.", answers: ["She doesn’t live here any more.", "She does not live here any more."] },
        { prompt: "Does he works on Saturdays?", answers: ["Does he work on Saturdays?"] },
        { prompt: "My father watchs football every weekend.", answers: ["My father watches football every weekend."] },
        { prompt: "The sun rise in the east.", answers: ["The sun rises in the east."] },
        { prompt: "Where you buy your bread?", answers: ["Where do you buy your bread?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make the sentences negative." },
      items: [
        { prompt: "I eat breakfast every day.", answers: ["I don’t eat breakfast every day.", "I do not eat breakfast every day."] },
        { prompt: "Kate plays the guitar.", answers: ["Kate doesn’t play the guitar.", "Kate does not play the guitar."] },
        { prompt: "The train stops here.", answers: ["The train doesn’t stop here.", "The train does not stop here."] },
        { prompt: "They know the answer.", answers: ["They don’t know the answer.", "They do not know the answer."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["How", "often", "do", "you", "check", "your emails?"] },
        { words: ["My grandmother", "never", "uses", "a mobile phone."] },
        { words: ["What", "does", "your brother", "do", "for a living?"] },
        { words: ["We", "usually", "have", "dinner", "at seven."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Do you like jazz?", "Not really. I prefer rock."],
        ["Where does Paola come from?", "She’s from Naples."],
        ["How often do you exercise?", "About three times a week."],
        ["What do you do?", "I’m a nurse."],
        ["Does the shop open on Sundays?", "No, it doesn’t."],
      ],
    },
  ],
})
