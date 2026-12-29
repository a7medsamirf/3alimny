'use client';

import { DotsActivity, FirstLetterActivity, CountMatchActivity, FindActivity, MatchActivity, MemoryActivity, OddActivity, OrderActivity, TapCountActivity, TraceActivity, WordOrderActivity, ListenActivity, ColorActivity } from './activities';
import {
  AddActivity,
  BalloonsActivity,
  FindColorActivity,
  MissingActivity,
  MoreLessActivity,
  NumberPadActivity,
  NumTraceActivity,
  PatternActivity,
  SeqActivity,
  ShapesActivity,
  SizeCompareActivity,
  SpellActivity,
  WordPicActivity,
} from './games2';
import { ColorCardsActivity, ColorTrainActivity } from './colors';
import { AnimalSoundActivity, BabyMatchActivity, WildFarmActivity } from './animals';
import { MusicActivity, PuzzleActivity } from './play';
import { QuizActivity } from './quiz';
import { FirstSoundActivity, SoundHuntActivity } from './phonics';

const REGISTRY = {
  trace: TraceActivity,
  match: MatchActivity,
  memory: MemoryActivity,
  odd: OddActivity,
  word: WordOrderActivity,
  listen: ListenActivity,
  color: ColorActivity,
  tapcount: TapCountActivity,
  dots: DotsActivity,
  order: OrderActivity,
  find: FindActivity,
  first: FirstLetterActivity,
  countmatch: CountMatchActivity,
  spell: SpellActivity,
  wordpic: WordPicActivity,
  numpad: NumberPadActivity,
  balloons: BalloonsActivity,
  seq: SeqActivity,
  add: AddActivity,
  moreless: MoreLessActivity,
  patterns: PatternActivity,
  shapes: ShapesActivity,
  findcolor: FindColorActivity,
  sizecmp: SizeCompareActivity,
  missing: MissingActivity,
  ntrace: NumTraceActivity,
  colortrain: ColorTrainActivity,
  colorcards: ColorCardsActivity,
  wildfarm: WildFarmActivity,
  babymatch: BabyMatchActivity,
  animalsound: AnimalSoundActivity,
  puzzle: PuzzleActivity,
  music: MusicActivity,
  quiz: QuizActivity,
  firstsound: FirstSoundActivity,
  soundhunt: SoundHuntActivity,
};

export function Activity(props) {
  const Comp = REGISTRY[props.level.activity] || DotsActivity;
  return <Comp {...props} />;
}

export const ACTIVITY_KEYS = Object.keys(REGISTRY);
