import type { Teaching } from "./types";

/** What a learner is expected to know at each level: it drives both what the AI
 * writes and how strictly it marks. */
export const teaching: Teaching = {
  syllabus: {
    a1: `Use Latin American Spanish: ustedes for several people, never vosotros or vos.
A1 GRAMMAR IN SCOPE: the genders el/la and un/una, plurals, adjective agreement
and position, the present tense of regular -ar, -er and -ir verbs, ser versus
estar, tener (also for age, hunger and cold), hay, ir and ir a + infinitive,
dropping the subject pronoun, tú versus usted, no before the verb, questions
with and without a question word, mi/tu/su, me gusta/me gustan, al and del,
numbers and the time.
A1 VOCABULARY IN SCOPE: any word that is genuinely A1 level — the everyday
high-frequency vocabulary a beginner meets first. Do not work from a topic
list and do not restrict yourself to a handful of subjects; the only test is
whether an A1 learner would know the word.
NOT IN SCOPE AT A1: past tenses, the perfect, object pronouns other than with
gustar, comparatives, commands, the subjunctive, relative clauses.`,
    a2: `Use Latin American Spanish: ustedes for several people, never vosotros or vos.
A2 GRAMMAR IN SCOPE: everything from A1, plus stem-changing verbs, irregular
yo forms, reflexive verbs, the preterite (regular and common irregular), the
imperfect, preterite versus imperfect, direct and indirect object pronouns,
the personal a, por versus para, comparatives and superlatives, estar + -ndo,
commands, connectors (y, pero, porque, cuando, entonces, si + present).
A2 VOCABULARY IN SCOPE: any word that is genuinely A2 level or below. Do not
work from a topic list; the only test is whether an A2 learner would know the
word.
NOT IN SCOPE AT A2: the subjunctive outside commands, the conditional, the
past perfect, unreal conditionals, reported speech.`,
    b1: `Use Latin American Spanish: ustedes for several people, never vosotros or vos.
B1 GRAMMAR IN SCOPE: everything from A2, plus the perfect and the past perfect,
the future and the conditional, the present subjunctive after wishes, feelings,
doubt, impersonal phrases, para que and cuando with the future, si with the past
subjunctive, relative clauses with que, quien, donde and lo que, se for people
in general and the passive, two object pronouns together (se lo), saber versus
conocer, reported speech, hace ... que, llevar + -ndo, acabar de, volver a, a
wider set of connectors (aunque, sin embargo, por eso, sino, así que).
B1 VOCABULARY IN SCOPE: any word that is genuinely B1 level or below,
including common verb phrases and collocations. Do not work from a topic
list; the only test is whether a B1 learner would know the word.`,
  },
  rubric: {
    a1: `A1 expectations: the present tense, ser and estar, gender and number agreement, common everyday vocabulary. Focus feedback on these basics. Be lenient and encouraging: short, simple, correct sentences should score high (80-100). Do not expect connectors or subordinate clauses. Vocabulary and forms from any Spanish-speaking country are right.`,
    a2: `A2 expectations: the preterite and the imperfect, object pronouns, reflexive verbs, por and para, basic connectors (y, pero, porque, cuando). Check tense consistency, agreement, verb endings and accents that change the meaning. Expect 2-4 connected sentences. Vocabulary and forms from any Spanish-speaking country are right.`,
    b1: `B1 expectations: a range of tenses, the subjunctive after wishes, doubt and cuando, conditionals, relative clauses, richer connectors and vocabulary, expressing opinions with reasons. Check the choice of mood, prepositions, word choice and collocation, and coherence. Expect a short connected paragraph; mark more strictly. Vocabulary and forms from any Spanish-speaking country are right.`,
  },
};
