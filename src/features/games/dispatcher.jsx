'use client';

import { DotsActivity, FirstLetterActivity, CountMatchActivity, FindActivity, MatchActivity, MemoryActivity, OddActivity, OrderActivity, TapCountActivity, TraceActivity, WordOrderActivity, ListenActivity, ColorActivity } from '@/features/games/activities';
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
} from '@/features/games/games2';
import { ColorCardsActivity, ColorTrainActivity } from '@/features/colors/ColorsFeature';
import { AnimalSoundActivity, BabyMatchActivity, WildFarmActivity } from '@/features/animals/AnimalsFeature';
import { MusicActivity, PuzzleActivity } from '@/features/games/play';
import { QuizActivity } from '@/features/games/quiz';
import { FirstSoundActivity, SoundHuntActivity } from '@/features/games/phonics';
import { PositionActivity } from '@/features/games/positions';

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
  position: PositionActivity,
};

export function Activity(props) {
  const Comp = REGISTRY[props.level.activity] || DotsActivity;
  return <Comp {...props} />;
}

export const ACTIVITY_KEYS = Object.keys(REGISTRY);
