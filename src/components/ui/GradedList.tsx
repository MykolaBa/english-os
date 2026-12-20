import type { ReactNode } from 'react'
import { CircleCheck } from 'lucide-react'
import { Link } from 'react-router'
import type { CefrLevel } from '@/lib/db/types'
import { Badge } from './Badge'
import styles from './GradedList.module.scss'

/** A table of contents for graded content (reading texts, listening episodes). */
export function GradedList({ children }: { children: ReactNode }) {
  return <ul className={styles.list}>{children}</ul>
}

interface GradedRowProps {
  to: string
  level: CefrLevel
  /** What follows the level badge: the topic and the length. */
  meta: string
  title: string
  /** A Ukrainian line about the text (content summaries are always Ukrainian). */
  summary: string
  done: boolean
  /** "Read, best 80%" or "Not read yet". */
  status: string
}

/** One row of a `GradedList`: the whole row is the link. */
export function GradedRow({ to, level, meta, title, summary, done, status }: GradedRowProps) {
  return (
    <li>
      <Link to={to} className={styles.row}>
        <div className={styles.main}>
          <div className={styles.meta}>
            <Badge tone="accent">{level}</Badge>
            <span>{meta}</span>
          </div>
          <h2 className={styles.title} lang="en">
            {title}
          </h2>
          <p className={styles.summary} lang="uk">
            {summary}
          </p>
        </div>
        <span className={done ? styles.done : styles.todo}>
          {done && <CircleCheck aria-hidden />}
          {status}
        </span>
      </Link>
    </li>
  )
}
