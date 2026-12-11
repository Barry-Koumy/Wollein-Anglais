import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 78,
  title: "Place names with and without the (2)",
  summary: { en: "Learn the rules for streets, buildings, shops, hotels, universities and organisations with and without the." },
  lesson: [
    {
      title: "Streets, squares, airports, stations",
      en: "Most streets, roads, squares and parks have no the. Many airports, stations, universities and buildings named after a person or place also have no the.",
      examples: [
        { en: "The shop is in Oxford Street." },
        { en: "We met in Central Park." },
        { en: "Our flight leaves from Heathrow Airport." },
        { en: "She studied at Cambridge University." },
      ],
    },
    {
      title: "Buildings, hotels, museums, theatres",
      en: "Hotels, restaurants, pubs, cinemas, theatres, museums and galleries usually have the: the Ritz, the Odeon, the British Museum, the Louvre. Names with of take the: the Tower of London, the University of Oxford, the Bank of England.",
      table: [
        ["With the", "Without the"],
        ["the Hilton (hotel)", "Victoria Station"],
        ["the Prado (museum)", "Madison Square"],
        ["the National Theatre", "Edinburgh Castle"],
        ["the University of Tokyo", "Tokyo University"],
      ],
      examples: [
        { en: "Shops and companies named after people use ’s and no the: McDonald’s, Harrods." },
      ],
    },
    {
      title: "Newspapers and organisations",
      en: "Newspapers and many organisations take the: the Guardian, the United Nations, the European Union, the BBC. Some use no article: Amnesty International, Oxfam.",
      examples: [
        { en: "I read about it in the Times." },
        { en: "She works for the World Health Organization." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the or – (no article: type – or 0)." },
      items: [
        { prompt: "We stayed at ___ Grand Hotel.", blanks: [["the"]] },
        { prompt: "The bus goes along ___ Park Road.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I’ve never visited ___ Louvre.", blanks: [["the"]] },
        { prompt: "She works at ___ University of Lisbon.", blanks: [["the"]] },
        { prompt: "Let’s meet outside ___ Central Station.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "They had lunch at ___ McDonald’s.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Have you been to ___ Tate Modern?", blanks: [["the"]] },
        { prompt: "He reads ___ New York Times every day.", blanks: [["the"]] },
        { prompt: "We walked across ___ Trafalgar Square.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "___ European Union has 27 member states.", blanks: [["The"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "We flew from ___ Gatwick Airport.", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "The concert is at ___ Royal Albert Hall.", options: ["–", "the", "a", "an"], answer: 1 },
        { prompt: "She studied at ___ Harvard University.", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "I bought a shirt at ___ Marks & Spencer.", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "Have you visited ___ Tower of London?", options: ["–", "the", "a", "an"], answer: 1 },
        { prompt: "He works for ___ United Nations.", options: ["–", "the", "a", "an"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "We had dinner at the Luigi’s.", answers: ["We had dinner at Luigi’s."] },
        { prompt: "They live in the Baker Street.", answers: ["They live in Baker Street."] },
        { prompt: "I visited British Museum.", answers: ["I visited the British Museum."] },
        { prompt: "She studied at the Oxford University.", answers: ["She studied at Oxford University.", "She studied at the University of Oxford."] },
        { prompt: "Let’s meet at Hilton.", answers: ["Let’s meet at the Hilton."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the University of… or …University as indicated." },
      items: [
        { prompt: "She studies at Edinburgh University. (the University of…)", answers: ["She studies at the University of Edinburgh."] },
        { prompt: "He works at the University of Leeds. (…University)", answers: ["He works at Leeds University."] },
        { prompt: "They teach at Bristol University. (the University of…)", answers: ["They teach at the University of Bristol."] },
        { prompt: "I graduated from the University of Toronto. (…University)", answers: ["I graduated from Toronto University."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "went", "to", "the", "Science Museum."] },
        { words: ["The", "hotel", "is", "in", "Queen Street."] },
        { words: ["She", "works", "for", "the", "BBC."] },
        { words: ["They", "met", "at", "Waterloo Station."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the names with the type of place." },
      pairs: [
        ["the Odeon", "a cinema"],
        ["the Ritz", "a hotel"],
        ["the Prado", "a museum"],
        ["Hyde Park", "a park"],
        ["Heathrow", "an airport"],
      ],
    },
  ],
})
