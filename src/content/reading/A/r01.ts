import type { Reading } from '../../schema'

const texts: Reading[] = [
  {
    id: 'A-my-new-flat',
    level: 'A',
    title: 'My new flat',
    titleFr: 'Mon nouvel appartement',
    text: `Hi! My name is Nadia and I’m twenty-three. I’m a nurse at a hospital in Bristol. Last month I moved into a new flat in the city centre.

The flat is small but it’s very bright. There is a living room, a kitchen, a bathroom and one bedroom. My favourite room is the kitchen because it has a big window and I can see the river.

I live alone, but I’m not lonely. My neighbour, Mr Patel, is very friendly. He is seventy years old and he has a lovely cat called Biscuit. On Sundays we often drink tea together and talk about books.

The only problem is the noise. There is a café under my flat and it opens at six o’clock in the morning! But the coffee is excellent, so I don’t complain.`,
    glossary: [
      ['nurse', 'infirmier / infirmière'],
      ['bright', 'lumineux'],
      ['alone', 'seul(e)'],
      ['lonely', 'qui se sent seul'],
      ['neighbour', 'voisin(e)'],
      ['noise', 'le bruit'],
      ['to complain', 'se plaindre'],
    ],
    questions: [
      { prompt: 'What is Nadia’s job?', options: ['She’s a teacher.', 'She’s a nurse.', 'She works in a café.'], answer: 1 },
      { prompt: 'How many bedrooms are there in the flat?', options: ['One', 'Two', 'Three'], answer: 0 },
      { prompt: 'Why does Nadia like the kitchen?', options: ['It’s very big.', 'It’s quiet.', 'She can see the river.'], answer: 2 },
      { prompt: 'Who is Biscuit?', options: ['Mr Patel’s cat', 'Nadia’s brother', 'The café owner'], answer: 0 },
      { prompt: 'What is the problem with the flat?', options: ['It’s expensive.', 'It’s noisy in the morning.', 'It’s dark.'], answer: 1 },
      { prompt: 'Does Nadia complain about the café?', options: ['Yes, every day.', 'No, because the coffee is good.', 'The text doesn’t say.'], answer: 1 },
    ],
  },
  {
    id: 'A-a-bad-day',
    level: 'A',
    title: 'A really bad day',
    titleFr: 'Une très mauvaise journée',
    text: `Yesterday was a terrible day for Leo. First, his alarm didn’t ring, so he woke up at half past eight. He had an exam at nine!

He jumped out of bed, put on his clothes and ran to the bus stop. He waited for ten minutes, but the bus didn’t come. So he decided to walk. It started to rain and he didn’t have an umbrella.

He arrived at school at twenty past nine, completely wet. The teacher looked at him and smiled. “Leo, the exam is tomorrow, not today,” she said.

Leo laughed. In the evening he checked his alarm three times before he went to bed.`,
    glossary: [
      ['alarm', 'réveil'],
      ['to ring', 'sonner'],
      ['to wait', 'attendre'],
      ['umbrella', 'parapluie'],
      ['wet', 'mouillé'],
      ['to smile', 'sourire'],
      ['to check', 'vérifier'],
    ],
    questions: [
      { prompt: 'What time did Leo wake up?', options: ['At 8:00', 'At 8:30', 'At 9:00'], answer: 1 },
      { prompt: 'Why did Leo walk to school?', options: ['He likes walking.', 'The bus didn’t come.', 'He missed the train.'], answer: 1 },
      { prompt: 'What was the weather like?', options: ['Sunny', 'Windy', 'Rainy'], answer: 2 },
      { prompt: 'When was the exam really?', options: ['Yesterday', 'The day after', 'Next week'], answer: 1 },
      { prompt: 'What did Leo do in the evening?', options: ['He studied all night.', 'He checked his alarm several times.', 'He bought an umbrella.'], answer: 1 },
    ],
  },
  {
    id: 'A-weekend-plans',
    level: 'A',
    title: 'Plans for the weekend',
    titleFr: 'Projets pour le week-end',
    text: `Message from Sam to Julia:

“Hi Julia! What are you doing this weekend? I’m going to visit my grandparents on Saturday morning. They live in a small village near the sea. In the afternoon I’m going to swim if the weather is good.

On Sunday I’m free. Would you like to go to the cinema? There’s a new comedy at the Odeon. It starts at four o’clock. After the film we can have a pizza.

Text me back!”

Julia’s answer:

“Hi Sam! Sorry, I can’t go to the cinema on Sunday. My cousin is getting married and the whole family is going to be there. But I’m free next Saturday. Can we go then?”`,
    glossary: [
      ['grandparents', 'grands-parents'],
      ['village', 'village'],
      ['free', 'libre'],
      ['Text me back', 'Réponds-moi (par SMS)'],
      ['to get married', 'se marier'],
      ['the whole family', 'toute la famille'],
    ],
    questions: [
      { prompt: 'Where do Sam’s grandparents live?', options: ['In a big city', 'In a village near the sea', 'In the mountains'], answer: 1 },
      { prompt: 'What is Sam going to do on Saturday afternoon?', options: ['Swim', 'Go to the cinema', 'Eat a pizza'], answer: 0 },
      { prompt: 'What time does the film start?', options: ['At 2:00', 'At 4:00', 'At 8:00'], answer: 1 },
      { prompt: 'Why can’t Julia go on Sunday?', options: ['She’s ill.', 'She has to work.', 'There’s a family wedding.'], answer: 2 },
      { prompt: 'What does Julia suggest?', options: ['Going next Saturday', 'Going on Monday', 'Watching a film at home'], answer: 0 },
    ],
  },
  {
    id: 'A-healthy-habits',
    level: 'A',
    title: 'Small changes, big results',
    titleFr: 'Petits changements, grands résultats',
    text: `Two years ago, Marco wasn’t very healthy. He worked in an office all day, he ate a lot of fast food and he slept only five hours a night. He was always tired.

One day his doctor said, “You don’t need to change everything. Start with small things.” So Marco made three simple rules. He walks to work every day. He drinks water instead of soda. And he goes to bed before eleven o’clock.

Now Marco feels much better. He has more energy and he is never ill. He has also started cooking. His favourite dish is a vegetable soup with fresh bread. “It’s easier than I thought,” he says.`,
    glossary: [
      ['healthy', 'en bonne santé, sain'],
      ['tired', 'fatigué'],
      ['rule', 'règle'],
      ['instead of', 'au lieu de'],
      ['ill', 'malade'],
      ['dish', 'plat'],
      ['easier than I thought', 'plus facile que je ne le pensais'],
    ],
    questions: [
      { prompt: 'How many hours did Marco sleep two years ago?', options: ['Five', 'Seven', 'Eleven'], answer: 0 },
      { prompt: 'What did the doctor tell him?', options: ['To change everything at once', 'To start with small changes', 'To stop working'], answer: 1 },
      { prompt: 'How does Marco go to work now?', options: ['By car', 'By bus', 'On foot'], answer: 2 },
      { prompt: 'What does he drink now?', options: ['Soda', 'Water', 'Coffee'], answer: 1 },
      { prompt: 'What is his favourite dish?', options: ['Pizza', 'Vegetable soup', 'Fish and chips'], answer: 1 },
    ],
  },
]

export default texts
