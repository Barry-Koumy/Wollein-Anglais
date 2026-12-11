import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 2,
  title: "Present tenses in stories, commentaries and instructions",
  summary: { en: "Use present tenses to tell stories and jokes, give live commentaries, summarise plots and give instructions, and with verbs like hear and say for news." },
  lesson: [
    {
      title: "Stories, jokes and plot summaries",
      en: "In informal storytelling and jokes, speakers often use the present simple for the main events and the present continuous for the background. Reviews and plot summaries also use present tenses.",
      examples: [
        { en: "So I’m standing at the bus stop, and this man comes up to me and says…" },
        { en: "A man walks into a café. He’s carrying a huge box…" },
        { en: "In the film, a young doctor moves to a remote village where she discovers a secret." },
        { en: "In chapter three, the hero finally meets his father." },
      ],
    },
    {
      title: "Commentaries and instructions",
      en: "Live sports commentaries use the present simple for quick actions and the continuous for longer ones. Instructions and demonstrations often use the present simple.",
      table: [
        ["Use", "Example"],
        ["commentary", "Silva passes to Martin, Martin shoots — and it’s a goal!"],
        ["demonstration", "First you heat the oil, then you add the onions."],
        ["directions", "You take the second left and the station is on your right."],
      ],
      examples: [
        { en: "Note: in commentaries, the continuous describes background: The crowd is cheering as the players come back." },
      ],
    },
    {
      title: "Present simple with hear, say, tell, gather",
      en: "With verbs like hear, gather, see (in the paper), tell, say, we can use the present simple to report news that we received recently.",
      examples: [
        { en: "I hear you’re getting married. Congratulations!" },
        { en: "I gather the meeting has been cancelled." },
        { en: "The paper says there’ll be a strike next week." },
        { en: "Tom tells me you’re moving to Spain." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present simple or continuous of the verb in brackets." },
      items: [
        { prompt: "So, last week I’m sitting in a café and suddenly a famous actor ___ (walk) in.", blanks: [["walks"]] },
        { prompt: "In the novel, the heroine ___ (leave) home at sixteen and ___ (move) to Paris.", blanks: [["leaves"], ["moves"]] },
        { prompt: "Ramos ___ (pass) to Lopez, who ___ (shoot)… and it’s in!", blanks: [["passes"], ["shoots"]] },
        { prompt: "First you ___ (mix) the flour and the eggs.", blanks: [["mix"]] },
        { prompt: "I ___ (hear) you’ve found a new job.", blanks: [["hear"]] },
        { prompt: "The fans ___ (sing) loudly as the teams come out.", blanks: [["are singing", "’re singing"]] },
        { prompt: "My neighbour ___ (tell) me you’re thinking of selling your house.", blanks: [["tells"]] },
        { prompt: "In the last scene, the two brothers finally ___ (forgive) each other.", blanks: [["forgive"]] },
        { prompt: "You ___ (go) straight on until you reach the bridge.", blanks: [["go"]] },
        { prompt: "I ___ (gather) you didn’t enjoy the conference.", blanks: [["gather"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "A woman ___ into a pet shop and asks for a talking parrot.", options: ["walked in", "walks", "is walk", "has walk"], answer: 1 },
        { prompt: "In the play, Hamlet ___ his uncle killed his father.", options: ["is discovering", "discovers", "discover", "discovered it"], answer: 1 },
        { prompt: "I ___ you’ve been promoted. Well done!", options: ["am hearing", "hear", "heard of", "have hear"], answer: 1 },
        { prompt: "And the runners ___ the final bend now.", options: ["approach it", "are approaching", "approaches", "approached"], answer: 1 },
        { prompt: "You ___ the lid, then you press the red button.", options: ["are opening", "open", "opened", "opening"], answer: 1 },
        { prompt: "The newspaper ___ that taxes will rise.", options: ["is saying it", "says", "say", "is say"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I am hearing you’ve bought a new house.", answers: ["I hear you’ve bought a new house.", "I hear you have bought a new house."] },
        { prompt: "In the book, the detective is solving the case in the last chapter.", answers: ["In the book, the detective solves the case in the last chapter."] },
        { prompt: "First, you are cutting the bread into slices.", answers: ["First, you cut the bread into slices."] },
        { prompt: "The crowd cheer loudly as the players are coming out right now.", answers: ["The crowd is cheering loudly as the players come out.", "The crowd are cheering loudly as the players come out."] },
        { prompt: "Jones is kicking the ball, and it goes into the net!", answers: ["Jones kicks the ball, and it goes into the net!"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite in the present tense, as a story or summary." },
      items: [
        { prompt: "In the film, a boy found a magic key.", answers: ["In the film, a boy finds a magic key."] },
        { prompt: "People have told me that you’re learning Chinese. (I hear)", answers: ["I hear you’re learning Chinese.", "I hear that you’re learning Chinese."] },
        { prompt: "I understand from what people say that the shop is closing. (I gather)", answers: ["I gather the shop is closing.", "I gather that the shop is closing."] },
        { prompt: "Then a man came up to me and asked for directions.", answers: ["Then a man comes up to me and asks for directions."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "hear", "you’re", "moving", "abroad."] },
        { words: ["So", "this", "guy", "walks", "into a bar."] },
        { words: ["The", "story", "takes", "place", "in Venice."] },
        { words: ["You", "turn", "left", "at", "the lights."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I gather", "you’ve had some bad news."],
        ["In the final chapter,", "the hero returns home."],
        ["Garcia takes the ball,", "runs down the wing and crosses."],
        ["To make the sauce,", "you melt the butter first."],
        ["So there I am in the lift,", "and suddenly the lights go out."],
      ],
    },
  ],
})
