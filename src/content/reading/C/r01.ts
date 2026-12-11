import type { Reading } from '../../schema'

const texts: Reading[] = [
  {
    id: 'C-attention',
    level: 'C',
    title: 'The economy of attention',
    text: `Rarely has a resource been so valuable and so poorly protected as human attention. Every app on our phones is engineered, often with remarkable sophistication, to capture as much of it as possible. Notifications, infinite scrolling and personalised recommendations are not accidental features; they are the product of years of research into what keeps us looking.

What makes this particularly insidious is that the cost is largely invisible. Nobody receives a bill for the twenty minutes lost to an aimless scroll, yet those minutes accumulate into hours, and those hours into a substantial portion of a life. Had we been asked to pay for them in cash, we might have thought twice.

Some argue that the solution lies in individual discipline: turning off notifications, setting time limits, leaving the phone in another room. Such measures undoubtedly help. But to place the burden entirely on the user is to overlook the imbalance of power involved. It is one person’s willpower against the combined efforts of thousands of engineers.

Perhaps, then, the more pressing question is not how we resist these systems, but whether they should be designed this way in the first place.`,
    questions: [
      { prompt: 'What is the author’s main point about apps?', options: ['They are deliberately designed to capture attention.', 'They are mostly harmless.', 'They are too expensive.'], answer: 0 },
      { prompt: 'Why is the cost described as “invisible”?', options: ['Apps are free to download.', 'Time lost is not experienced as a payment.', 'Nobody uses apps for long.'], answer: 1 },
      { prompt: 'What is the author’s view of individual discipline?', options: ['It is useless.', 'It helps but is not enough on its own.', 'It is the only solution.'], answer: 1 },
      { prompt: 'The “imbalance of power” refers to…', options: ['users versus large design teams', 'rich versus poor countries', 'parents versus children'], answer: 0 },
      { prompt: '“Rarely has a resource been…” is an example of…', options: ['a passive form', 'negative inversion', 'reported speech'], answer: 1 },
      { prompt: 'What does the final paragraph suggest?', options: ['Users should try harder.', 'The design of these systems should be questioned.', 'Phones should be banned.'], answer: 1 },
    ],
  },
  {
    id: 'C-translation',
    level: 'C',
    title: 'What gets lost — and found — in translation',
    text: `It is often said that something is always lost in translation. The remark is usually made with a sigh, as though translation were an unfortunate necessity, a pale copy of the real thing. Yet anyone who has attempted to render a poem or a joke from one language into another knows that the process is far more creative than that.

Consider the problem of puns. A play on words that works perfectly in one language will almost never survive a literal translation. The translator must therefore decide what matters most: the precise meaning, the rhythm, or the effect on the reader. Opting for the effect, many translators invent an entirely new pun that captures the spirit, if not the letter, of the original.

Seen in this light, translation is less a matter of loss than of transformation. What the reader encounters is neither the original nor a mere copy, but a new text that stands in a particular relationship to its source. Some of the most celebrated works in many literatures are, in fact, translations — read and loved by people who will never encounter the original.`,
    questions: [
      { prompt: 'What common attitude does the author challenge?', options: ['Translation is mainly a loss.', 'Translation is easy.', 'Poetry cannot be translated.'], answer: 0 },
      { prompt: 'Why are puns difficult to translate?', options: ['They are too long.', 'They depend on features of a specific language.', 'They are rarely used.'], answer: 1 },
      { prompt: '“The spirit, if not the letter” means…', options: ['the exact words but not the meaning', 'the intention but not the exact words', 'neither meaning nor words'], answer: 1 },
      { prompt: 'According to the author, a translation is best seen as…', options: ['a copy', 'a transformation', 'a summary'], answer: 1 },
      { prompt: 'What is the tone of the text?', options: ['Reflective and appreciative', 'Angry and critical', 'Humorous and light'], answer: 0 },
    ],
  },
  {
    id: 'C-cities',
    level: 'C',
    title: 'Cities built for cars',
    text: `For much of the twentieth century, urban planners took it for granted that the car represented the future. Motorways were driven through historic neighbourhoods, trams were dismantled and vast car parks replaced public squares. What mattered, it was assumed, was the speed with which vehicles could move through a city.

Only recently has this assumption been seriously questioned. A number of cities have begun reclaiming streets for pedestrians and cyclists, often in the face of fierce opposition. Shopkeepers, in particular, tend to fear that fewer cars will mean fewer customers. Interestingly, studies frequently suggest the opposite: people on foot or on bicycles visit local shops more often, even if they spend less on each visit.

None of this is to suggest that cars will disappear, nor that they should. For many people, especially outside city centres, they remain indispensable. The real shift is one of priority: from designing cities around the needs of vehicles to designing them around the needs of the people who live in them.`,
    questions: [
      { prompt: 'What did twentieth-century planners prioritise?', options: ['Public squares', 'Traffic speed', 'Historic buildings'], answer: 1 },
      { prompt: 'Why do shopkeepers often oppose car-free streets?', options: ['They expect fewer customers.', 'They dislike cyclists.', 'They want more parking fines.'], answer: 0 },
      { prompt: 'What do studies frequently suggest?', options: ['Pedestrians never shop.', 'Pedestrians and cyclists visit shops more often.', 'Car drivers spend nothing.'], answer: 1 },
      { prompt: 'Does the author think cars should disappear?', options: ['Yes, completely.', 'No, the change is about priorities.', 'Only in the countryside.'], answer: 1 },
      { prompt: '“Took it for granted” means…', options: ['assumed without questioning', 'refused to accept', 'paid for'], answer: 0 },
    ],
  },
]

export default texts
