import type { CourseContent } from "../types";
import gendersLesson from "./grammar/01_genders.json";
import articlesLesson from "./grammar/02_articles.json";
import serLesson from "./grammar/03_ser.json";
import estarLesson from "./grammar/04_estar.json";
import presentArLesson from "./grammar/05_present_ar.json";
import presentErIrLesson from "./grammar/06_present_er_ir.json";
import tenerLesson from "./grammar/07_tener.json";
import negationLesson from "./grammar/08_negation.json";
import questionsLesson from "./grammar/09_questions.json";
import possessivesLesson from "./grammar/10_possessives.json";
import adjectivesLesson from "./grammar/11_adjectives.json";
import gustarLesson from "./grammar/12_gustar.json";
import goingToLesson from "./grammar/13_going_to.json";
import thereIsLesson from "./grammar/14_there_is.json";
import stemChangeLesson from "./grammar/15_stem_change.json";
import irregularYoLesson from "./grammar/16_irregular_yo.json";
import reflexiveLesson from "./grammar/17_reflexive.json";
import preteriteLesson from "./grammar/18_preterite.json";
import irregularPreteriteLesson from "./grammar/19_irregular_preterite.json";
import imperfectLesson from "./grammar/20_imperfect.json";
import twoPastsLesson from "./grammar/21_two_pasts.json";
import directObjectLesson from "./grammar/22_direct_object.json";
import indirectObjectLesson from "./grammar/23_indirect_object.json";
import porParaLesson from "./grammar/24_por_para.json";
import comparisonLesson from "./grammar/25_comparison.json";
import progressiveLesson from "./grammar/26_progressive.json";
import commandsLesson from "./grammar/27_commands.json";
import knowLesson from "./grammar/28_know.json";
import perfectLesson from "./grammar/29_perfect.json";
import futureLesson from "./grammar/30_future.json";
import subjunctiveLesson from "./grammar/31_subjunctive.json";
import feelingsDoubtLesson from "./grammar/32_feelings_doubt.json";
import whenUntilLesson from "./grammar/33_when_until.json";
import ifSentencesLesson from "./grammar/34_if_sentences.json";
import pastPerfectLesson from "./grammar/35_past_perfect.json";
import relativeLesson from "./grammar/36_relative.json";
import seLesson from "./grammar/37_se.json";
import doublePronounsLesson from "./grammar/38_double_pronouns.json";
import sinceLesson from "./grammar/39_since.json";
import connectorsLesson from "./grammar/40_connectors.json";
import speakingSentences from "./speaking_sentences.json";
import vocabulary from "./vocabulary.json";

export default {
  vocabulary,
  speakingSentences,
  /** In the order they are taught. */
  grammar: [
    gendersLesson,
    articlesLesson,
    serLesson,
    estarLesson,
    presentArLesson,
    presentErIrLesson,
    tenerLesson,
    negationLesson,
    questionsLesson,
    possessivesLesson,
    adjectivesLesson,
    gustarLesson,
    goingToLesson,
    thereIsLesson,
    stemChangeLesson,
    irregularYoLesson,
    reflexiveLesson,
    preteriteLesson,
    irregularPreteriteLesson,
    imperfectLesson,
    twoPastsLesson,
    directObjectLesson,
    indirectObjectLesson,
    porParaLesson,
    comparisonLesson,
    progressiveLesson,
    commandsLesson,
    knowLesson,
    perfectLesson,
    futureLesson,
    subjunctiveLesson,
    feelingsDoubtLesson,
    whenUntilLesson,
    ifSentencesLesson,
    pastPerfectLesson,
    relativeLesson,
    seLesson,
    doublePronounsLesson,
    sinceLesson,
    connectorsLesson,
  ],
} as CourseContent;
