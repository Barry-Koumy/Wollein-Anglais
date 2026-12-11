import type { ChoiceItem, LevelId } from './schema'

/** Test de niveau : questions originales, de difficulté croissante. */
export const PLACEMENT: (ChoiceItem & { level: LevelId })[] = [
  // --- A ---
  { level: 'A', prompt: 'My sister ___ a nurse.', options: ['am', 'is', 'are', 'be'], answer: 1 },
  { level: 'A', prompt: '___ you hungry?', options: ['Is', 'Am', 'Are', 'Do'], answer: 2 },
  { level: 'A', prompt: 'Tom ___ football every Saturday.', options: ['play', 'plays', 'playing', 'is play'], answer: 1 },
  { level: 'A', prompt: 'I ___ like coffee.', options: ["doesn't", "don't", "isn't", 'not'], answer: 1 },
  { level: 'A', prompt: 'Look! The baby ___.', options: ['sleeps', 'is sleeping', 'sleep', 'sleeping'], answer: 1 },
  { level: 'A', prompt: 'We ___ to Spain last summer.', options: ['go', 'goes', 'went', 'have gone'], answer: 2 },
  { level: 'A', prompt: '___ you see the film yesterday?', options: ['Do', 'Did', 'Were', 'Have'], answer: 1 },
  { level: 'A', prompt: 'There ___ two cats in the garden.', options: ['is', 'be', 'are', 'has'], answer: 2 },
  { level: 'A', prompt: 'I have lived here ___ 2019.', options: ['for', 'since', 'ago', 'from'], answer: 1 },
  { level: 'A', prompt: 'She is ___ than her brother.', options: ['taller', 'more tall', 'tallest', 'the taller'], answer: 0 },
  { level: 'A', prompt: 'Have you ever ___ sushi?', options: ['eat', 'ate', 'eaten', 'eating'], answer: 2 },
  { level: 'A', prompt: 'Is this your bag? — No, it isn’t ___.', options: ['my', 'me', 'mine', 'I'], answer: 2 },
  { level: 'A', prompt: 'I’m going ___ a new phone tomorrow.', options: ['buy', 'to buy', 'buying', 'bought'], answer: 1 },
  { level: 'A', prompt: 'We met ___ Monday morning.', options: ['in', 'at', 'on', 'by'], answer: 2 },
  { level: 'A', prompt: 'If it rains, we ___ at home.', options: ['stay', 'will stay', 'would stay', 'stayed'], answer: 1 },
  // --- B ---
  { level: 'B', prompt: 'I ___ for two hours when she finally called.', options: ['waited', 'have waited', 'had been waiting', 'was waited'], answer: 2 },
  { level: 'B', prompt: 'If I ___ more time, I would learn Japanese.', options: ['have', 'had', 'would have', 'will have'], answer: 1 },
  { level: 'B', prompt: 'The bridge ___ next year.', options: ['will build', 'is building', 'will be built', 'builds'], answer: 2 },
  { level: 'B', prompt: 'She asked me where I ___.', options: ['live', 'lived', 'do I live', 'did I live'], answer: 1 },
  { level: 'B', prompt: 'He must ___ the train — he’s not here yet.', options: ['miss', 'have missed', 'missed', 'be missed'], answer: 1 },
  { level: 'B', prompt: 'I’m not used to ___ up so early.', options: ['get', 'got', 'getting', 'have got'], answer: 2 },
  { level: 'B', prompt: 'The woman ___ car was stolen called the police.', options: ['who', 'which', 'whose', 'that'], answer: 2 },
  { level: 'B', prompt: '___ the rain, we went for a walk.', options: ['Although', 'Despite', 'However', 'Even'], answer: 1 },
  { level: 'B', prompt: 'I wish I ___ so much yesterday.', options: ["didn't eat", "hadn't eaten", "wouldn't eat", "haven't eaten"], answer: 1 },
  { level: 'B', prompt: 'By the time you arrive, we ___ dinner.', options: ['will finish', 'will have finished', 'finish', 'are finishing'], answer: 1 },
  { level: 'B', prompt: 'I’m having my hair ___ tomorrow.', options: ['cut', 'to cut', 'cutting', 'cuts'], answer: 0 },
  { level: 'B', prompt: 'She denied ___ the money.', options: ['to take', 'take', 'taking', 'took'], answer: 2 },
  { level: 'B', prompt: 'If he had studied, he ___ the exam.', options: ['would pass', 'had passed', 'would have passed', 'will pass'], answer: 2 },
  { level: 'B', prompt: 'She plays ___ piano and works as ___ engineer.', options: ['a / an', 'the / an', 'the / the', '– / an'], answer: 1 },
  // --- C ---
  { level: 'C', prompt: 'Never ___ such a beautiful sunset.', options: ['I have seen', 'have I seen', 'I saw', 'did I saw'], answer: 1 },
  { level: 'C', prompt: '___ I known about the problem, I would have acted sooner.', options: ['If', 'Had', 'Have', 'Should'], answer: 1 },
  { level: 'C', prompt: 'The committee recommended that he ___ immediately.', options: ['resigns', 'resign', 'resigned', 'will resign'], answer: 1 },
  { level: 'C', prompt: '___ the report, she realised several figures were wrong.', options: ['Having read', 'Read', 'To have read', 'Being read'], answer: 0 },
  { level: 'C', prompt: 'What I need ___ a long holiday.', options: ['are', 'is', 'be', 'being'], answer: 1 },
  { level: 'C', prompt: 'You ___ have bought milk — we already had some. (but you did)', options: ["didn't need to", "needn't", "mustn't", "couldn't"], answer: 1 },
  { level: 'C', prompt: 'It’s high time we ___ a decision.', options: ['make', 'made', 'will make', 'have made'], answer: 1 },
  { level: 'C', prompt: 'Not only ___ late, but he also forgot the tickets.', options: ['he was', 'was he', 'he is', 'did he'], answer: 1 },
  { level: 'C', prompt: 'Neither the manager nor her assistants ___ aware of the change.', options: ['was', 'were', 'is being', 'has been'], answer: 1 },
  { level: 'C', prompt: 'Little ___ that the house was being watched.', options: ['they knew', 'did they know', 'they did know', 'knew they'], answer: 1 },
  { level: 'C', prompt: 'The proposal, ___ was rejected, will be revised.', options: ['that', 'what', 'which', 'it'], answer: 2 },
]

/** Résultat : A si moins de 70 % au niveau A, sinon B, sinon C. */
export function placementLevel(correctByLevel: Record<LevelId, number>, totals: Record<LevelId, number>): LevelId {
  const r = (l: LevelId) => correctByLevel[l] / totals[l]
  if (r('A') < 0.7) return 'A'
  if (r('B') < 0.6) return 'B'
  return 'C'
}
