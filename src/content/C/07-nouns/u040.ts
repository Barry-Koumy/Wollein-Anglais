import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 40,
  title: "Subject–verb agreement (1): collective nouns",
  summary: { en: "Use singular or plural verbs after collective nouns (team, government, family, staff) and after the names of organisations." },
  lesson: [
    {
      title: "Collective nouns",
      en: "Nouns that refer to a group of people (audience, class, committee, family, government, staff, team, public, police) can take a singular verb when we think of the group as a unit, or a plural verb when we think of the members as individuals (common in British English).",
      table: [
        ["Singular (group as a unit)", "Plural (individual members)"],
        ["The committee has made its decision.", "The committee are discussing the issue among themselves."],
        ["The team is top of the league.", "The team are all wearing new shirts."],
      ],
      examples: [
        { en: "Pronouns and possessives should match: The family has its own room / The family have their own rooms." },
        { en: "In American English, singular verbs are usual: The team is playing well." },
      ],
    },
    {
      title: "Always plural; names of organisations",
      en: "Police, people, cattle and staff (meaning employees) normally take a plural verb. Names of companies, shops and sports teams can take singular or plural in British English.",
      examples: [
        { en: "The police are investigating the robbery. (not is)" },
        { en: "Many people were injured." },
        { en: "Microsoft has announced new software. / Microsoft have announced…" },
        { en: "England are playing France tonight. (team)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with is or are, has or have." },
      items: [
        { prompt: "The police ___ looking for a missing child.", blanks: [["are"]] },
        { prompt: "The government ___ announced new measures.", blanks: [["has", "have"]] },
        { prompt: "My family ___ very important to me.", blanks: [["is"]] },
        { prompt: "The staff ___ all very friendly.", blanks: [["are"]] },
        { prompt: "People ___ getting more interested in green energy.", blanks: [["are"]] },
        { prompt: "The audience ___ clapping and cheering.", blanks: [["are", "is"]] },
        { prompt: "The committee ___ meet once a month.", blanks: [["meets", "meet"]] },
        { prompt: "Cattle ___ grazing in the field.", blanks: [["are"]] },
        { prompt: "The class ___ going on a trip tomorrow.", blanks: [["is", "are"]] },
        { prompt: "Our team ___ won every match this season.", blanks: [["has", "have"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The police ___ arrested two men.", options: ["has", "have", "is", "was"], answer: 1 },
        { prompt: "The jury ___ still discussing the case.", options: ["is being", "are", "has", "have been"], answer: 1 },
        { prompt: "Everyone in my family ___ tall.", options: ["are", "is", "have", "were"], answer: 1 },
        { prompt: "The public ___ the right to know.", options: ["has having", "has", "is", "are having"], answer: 1 },
        { prompt: "Cattle ___ in the barn during winter.", options: ["is kept", "are kept", "keeps", "has kept"], answer: 1 },
        { prompt: "The company ___ its headquarters in London.", options: ["have it", "has", "are", "is having"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The police is investigating the crime.", answers: ["The police are investigating the crime."] },
        { prompt: "People is worried about the economy.", answers: ["People are worried about the economy."] },
        { prompt: "The team have won its last five games.", answers: ["The team has won its last five games.", "The team have won their last five games."] },
        { prompt: "The staff is arguing among themselves.", answers: ["The staff are arguing among themselves."] },
        { prompt: "The family have its own garden.", answers: ["The family has its own garden.", "The family have their own garden."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a plural verb to emphasise the individuals." },
      items: [
        { prompt: "The team is preparing for the final. (are)", answers: ["The team are preparing for the final."] },
        { prompt: "The committee has different opinions. (have)", answers: ["The committee have different opinions."] },
        { prompt: "The class is doing different projects. (are)", answers: ["The class are doing different projects."] },
        { prompt: "The audience was arriving one by one. (were)", answers: ["The audience were arriving one by one."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "police", "are", "on", "their way."] },
        { words: ["The", "committee", "has", "reached", "a decision."] },
        { words: ["My", "family", "are", "all", "musicians."] },
        { words: ["People", "are", "waiting", "outside."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The government has", "announced an election."],
        ["The police are", "questioning a suspect."],
        ["The orchestra are", "tuning their instruments."],
        ["The public is", "invited to the opening."],
        ["Many people were", "trapped in the building."],
      ],
    },
  ],
})
