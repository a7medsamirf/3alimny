'use client';

/* أيقونات الواجهة في مكان واحد: مقاس واحد وسمك خط واحد لكل الأيقونات.
   الإيموجي بتفضل في محتوى الأنشطة والألعاب، والأيقونات دي للكروم بس. */

import {
  ArrowRight,
  BookOpen,
  Gamepad2,
  Home,
  Languages,
  Map,
  Pencil,
  Sparkles,
  Star,
  Trophy,
  Users,
  Volume2,
} from 'lucide-react';

export const ICON_SIZE = 18;
export const ICON_STROKE = 2.5;

const ICONS = {
  home: Home,
  arabic: BookOpen,
  english: Languages,
  games: Gamepad2,
  path: Map,
  back: ArrowRight,
  star: Star,
  parents: Users,
  sound: Volume2,
  trace: Pencil,
  trophy: Trophy,
  sparkle: Sparkles,
};

export function Icon({ name, size = ICON_SIZE, className = '', strokeWidth = ICON_STROKE }) {
  const Comp = ICONS[name] || Sparkles;
  return <Comp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
