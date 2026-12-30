'use client';

/* أيقونات الواجهة في مكان واحد: مقاس واحد وسمك خط واحد لكل الأيقونات.
   الإيموجي بتفضل في محتوى الأنشطة والألعاب، والأيقونات دي للكروم بس. */

import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Gamepad2,
  Home,
  Languages,
  Map,
  Pencil,
  Lock,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { forwardRef } from 'react';

export const ICON_SIZE = 18;
export const ICON_STROKE = 2.5;

const ICONS = {
  home: Home,
  arabic: BookOpen,
  english: Languages,
  games: Gamepad2,
  path: Map,
  back: ArrowLeft,
  forward: ArrowRight,
  star: Star,
  parents: Users,
  sound: Volume2,
  soundOff: VolumeX,
  trace: Pencil,
  trophy: Trophy,
  sparkle: Sparkles,
  lock: Lock,
  target: Target,
  close: X,
};

export function Icon({ name, size = ICON_SIZE, className = '', strokeWidth = ICON_STROKE }) {
  const Comp = ICONS[name] || Sparkles;
  return <Comp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
