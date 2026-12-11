import type { Reading } from '../../schema'

const texts: Reading[] = [
  {
    id: 'B-remote-work',
    level: 'B',
    title: 'Working from the kitchen table',
    text: `When Priya’s company announced that everyone could work from home, she was delighted. No more crowded trains, no more expensive sandwiches, and an extra hour in bed every morning. For the first few weeks, it felt like a holiday.

By the third month, however, things had started to change. She had been answering emails late into the evening, and the line between work and home life had almost disappeared. Her laptop lived on the kitchen table, so she could never really switch off.

Eventually, she decided to set some rules. She turned the spare room into a small office and promised herself that she would close the door at six o’clock. She also started meeting a former colleague for lunch once a week, because she realised she had missed the casual conversations of office life.

“If I had known how hard it would be to separate the two,” she says, “I would have organised things properly from day one. Working from home isn’t easier or harder — it just requires a different kind of discipline.”`,
    questions: [
      { prompt: 'How did Priya feel at first?', options: ['Worried', 'Very pleased', 'Indifferent'], answer: 1 },
      { prompt: 'What problem had appeared by the third month?', options: ['She was working too late.', 'Her internet was too slow.', 'She had lost her job.'], answer: 0 },
      { prompt: 'Why couldn’t she “switch off”?', options: ['Her boss called her at night.', 'Her work was always in the kitchen.', 'She had too many meetings.'], answer: 1 },
      { prompt: 'Why did she start having lunch with a former colleague?', options: ['To find a new job', 'Because she missed informal chats', 'Because her company paid for it'], answer: 1 },
      { prompt: 'What does Priya conclude?', options: ['Working from home is much easier.', 'Offices are always better.', 'Home working needs its own discipline.'], answer: 2 },
      { prompt: 'In the last paragraph, “from day one” means…', options: ['from the very beginning', 'on Mondays', 'one day in the future'], answer: 0 },
    ],
  },
  {
    id: 'B-lost-phone',
    level: 'B',
    title: 'The phone that came home',
    text: `Last summer, Tomás left his phone on a bench in a park in Lisbon. He only noticed it was missing when he got back to his hotel, by which time it was getting dark. He assumed he would never see it again.

The next morning, his sister rang the hotel. A stranger had called her — her number was saved as “Sis” on the lock screen — and explained that he had found the phone. He suggested meeting at a café near the park.

The man, a retired teacher called Augusto, refused to accept any money. “Someone returned my wallet in Paris thirty years ago,” he said. “I’ve been waiting for a chance to repay the favour ever since.”

Tomás was so moved that he wrote about the experience online. The post was shared thousands of times, and dozens of people replied with similar stories. Several of them said they had been inspired to do the same if they ever had the chance.`,
    questions: [
      { prompt: 'When did Tomás realise his phone was missing?', options: ['Immediately', 'Back at his hotel', 'The next morning'], answer: 1 },
      { prompt: 'How did the stranger find someone to contact?', options: ['He looked in the phone’s contacts.', 'A number was visible on the lock screen.', 'He called the police.'], answer: 1 },
      { prompt: 'Why did Augusto refuse a reward?', options: ['He was rich.', 'He was repaying an old kindness.', 'He didn’t like Tomás.'], answer: 1 },
      { prompt: 'What happened after Tomás posted the story?', options: ['Nobody noticed it.', 'Many people shared similar experiences.', 'Augusto became famous.'], answer: 1 },
      { prompt: '“To repay the favour” means…', options: ['to give money back', 'to do something kind in return', 'to ask for help'], answer: 1 },
    ],
  },
  {
    id: 'B-four-day-week',
    level: 'B',
    title: 'Is a four-day week the answer?',
    text: `A growing number of companies are experimenting with a four-day working week, with no reduction in pay. Supporters argue that rested employees are more productive, take fewer sick days and are less likely to leave for another job.

In one widely reported trial, most of the participating firms said that their results had stayed the same or even improved. Staff reported lower levels of stress and said they had more time for family, exercise and hobbies.

Critics, however, point out that the model doesn’t suit every sector. Hospitals, schools and shops need people present five or even seven days a week, so reducing hours would mean hiring more staff. Others worry that employees might simply squeeze five days of work into four, which could increase pressure rather than reduce it.

Whatever the outcome, the debate has encouraged many managers to ask a useful question: are we measuring the hours people spend at work, or what they actually achieve?`,
    questions: [
      { prompt: 'According to supporters, rested employees are…', options: ['less productive', 'more productive', 'more expensive'], answer: 1 },
      { prompt: 'What did most firms in the trial report?', options: ['Results fell sharply.', 'Results stayed the same or improved.', 'They stopped the trial early.'], answer: 1 },
      { prompt: 'Why is the model difficult for hospitals?', options: ['Staff don’t want it.', 'They need people every day.', 'It is illegal.'], answer: 1 },
      { prompt: 'What risk do some people mention?', options: ['Work becomes more intense.', 'Salaries go down.', 'People work six days.'], answer: 0 },
      { prompt: 'What question has the debate raised?', options: ['How to reduce salaries', 'Whether to measure hours or results', 'How to close offices'], answer: 1 },
    ],
  },
]

export default texts
