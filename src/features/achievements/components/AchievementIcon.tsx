import {
  BookOpenText,
  BookPlus,
  BrainCircuit,
  CalendarDays,
  CircleHelp,
  Code,
  Compass,
  Flame,
  Headphones,
  Mic,
  PenLine,
  Repeat,
  Sparkles,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { cx } from '@/lib/cx'
import type { AchievementId } from '../achievements'
import styles from '../Achievements.module.scss'

const ICONS: Record<AchievementId, LucideIcon> = {
  streak: Flame,
  studyDays: CalendarDays,
  xp: Sparkles,
  bestDay: Zap,
  allRounder: Compass,
  wordsAdded: BookPlus,
  reviews: Repeat,
  grammar: BrainCircuit,
  quizzes: CircleHelp,
  perfectQuiz: Target,
  itEnglish: Code,
  reading: BookOpenText,
  listening: Headphones,
  speaking: Mic,
  writing: PenLine,
}

/** The achievement's emblem: quiet until the first level is earned. */
export function AchievementIcon({
  id,
  earned,
  large,
}: {
  id: AchievementId
  earned: boolean
  large?: boolean
}) {
  const Icon = ICONS[id]
  return (
    <span
      className={cx(styles.emblem, earned && styles.emblemOn, large && styles.emblemLarge)}
      aria-hidden
    >
      <Icon />
    </span>
  )
}
