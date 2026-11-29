import type { CheatLine } from '@/content/grammar'
import styles from '../Grammar.module.scss'

/** A lesson in a few lines: the rule (Ukrainian) over a model sentence (English). */
export function CheatSheet({ lines }: { lines: readonly CheatLine[] }) {
  return (
    <ul className={styles.cheatList}>
      {lines.map((line) => (
        <li key={line.rule}>
          <p className={styles.cheatRule}>{line.rule}</p>
          <p className={styles.cheatExample} lang="en">
            {line.example}
          </p>
        </li>
      ))}
    </ul>
  )
}
