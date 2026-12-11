import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 88,
  title: "Prepositions of position and movement",
  summary: { en: "Use prepositions of position and movement precisely: above/over, below/under, across/through/along, beside/besides, opposite, among, onto, into." },
  lesson: [
    {
      title: "Position",
      en: "Above and below mean higher or lower than something, without touching. Over and under can mean directly above or below, often touching or covering. Opposite = facing; beside = next to (besides = in addition to).",
      table: [
        ["Preposition", "Example"],
        ["above / below", "The temperature is below zero. / Our flat is above a shop."],
        ["over / under", "She put a blanket over the baby. / The cat is under the table."],
        ["opposite", "The bank is opposite the station."],
        ["beside / next to", "Come and sit beside me."],
      ],
      examples: [
        { en: "Over also means “more than”: over 100 people. Above is used with measurements on a scale: above average." },
      ],
    },
    {
      title: "Movement",
      en: "Across = from one side to the other of a flat surface or line. Through = from one side to the other of a 3D space (forest, tunnel, crowd). Along = following a line (road, river). Onto / into = movement to a surface / inside.",
      table: [
        ["Preposition", "Example"],
        ["across", "We swam across the river."],
        ["through", "The train went through a tunnel."],
        ["along", "We walked along the beach."],
        ["into / onto", "She jumped into the pool. / The cat jumped onto the roof."],
        ["past", "We drove past the old castle."],
      ],
      examples: [
        { en: "Out of / off are the opposites of into / onto." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable preposition." },
      items: [
        { prompt: "The plane flew ___ the clouds.", blanks: [["above", "over"]] },
        { prompt: "We walked ___ the forest for hours.", blanks: [["through"]] },
        { prompt: "The temperature fell ___ freezing last night.", blanks: [["below"]] },
        { prompt: "She hid the key ___ the doormat.", blanks: [["under", "beneath"]] },
        { prompt: "They swam ___ the lake to the other side.", blanks: [["across"]] },
        { prompt: "We cycled ___ the river bank.", blanks: [["along"]] },
        { prompt: "The cat jumped ___ the table.", blanks: [["onto", "on"]] },
        { prompt: "The post office is ___ the supermarket, on the other side of the street.", blanks: [["opposite"]] },
        { prompt: "There were ___ 500 people at the concert.", blanks: [["over"]] },
        { prompt: "___ English, she speaks French and Arabic.", blanks: [["Besides"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "We drove ___ the tunnel.", options: ["across", "through", "along", "over"], answer: 1 },
        { prompt: "Put a blanket ___ the sofa to protect it.", options: ["above", "over", "below", "through"], answer: 1 },
        { prompt: "The village is 500 metres ___ sea level.", options: ["over", "above", "on", "across"], answer: 1 },
        { prompt: "He walked ___ the street to the café on the other side.", options: ["along", "across", "through", "into"], answer: 1 },
        { prompt: "She jumped ___ the swimming pool.", options: ["onto", "into", "on", "at"], answer: 1 },
        { prompt: "We walked ___ the bank without stopping.", options: ["through", "past", "into", "onto"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "We walked across the forest.", answers: ["We walked through the forest."] },
        { prompt: "Beside English, he speaks German.", answers: ["Besides English, he speaks German."] },
        { prompt: "The temperature is under zero.", answers: ["The temperature is below zero."] },
        { prompt: "The cat jumped into the roof.", answers: ["The cat jumped onto the roof."] },
        { prompt: "They walked through the river bank.", answers: ["They walked along the river bank."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the preposition in brackets." },
      items: [
        { prompt: "The café is on the other side of the street, facing the bank. (opposite)", answers: ["The café is opposite the bank."] },
        { prompt: "More than 200 people came. (over)", answers: ["Over 200 people came."] },
        { prompt: "We walked from one side of the park to the other. (across)", answers: ["We walked across the park."] },
        { prompt: "We followed the coast on foot. (along)", answers: ["We walked along the coast."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "walked", "along", "the", "beach."] },
        { words: ["The", "train", "went", "through", "a tunnel."] },
        { words: ["She", "swam", "across", "the", "river."] },
        { words: ["The", "shop", "is", "opposite", "the bank."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The bridge goes over", "the river."],
        ["We drove through", "the city centre."],
        ["The helicopter hovered above", "the building."],
        ["She walked past", "me without saying hello."],
        ["The dog jumped out of", "the car."],
      ],
    },
  ],
})
