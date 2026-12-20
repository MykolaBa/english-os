import type { ReactNode } from 'react'
import styles from './DetailHero.module.scss'

interface DetailHeroProps {
  /** One line above the title: the level badge, the topic, the length. */
  meta?: ReactNode
  /** English content (a text, a task, a question): set in the reading serif. */
  title: string
  /** Sits next to the title, e.g. a Listen button for a question. */
  titleAction?: ReactNode
  /** A line about the item. Content summaries are always Ukrainian. */
  summary?: string
  /** Under the summary: tags, actions. */
  children?: ReactNode
}

/** The top of a detail page (a text, an episode, a task): what it is, then what to do. */
export function DetailHero({ meta, title, titleAction, summary, children }: DetailHeroProps) {
  const heading = (
    <h1 className={styles.title} lang="en">
      {title}
    </h1>
  )
  return (
    <header className={styles.hero}>
      {meta && <div className={styles.meta}>{meta}</div>}
      {titleAction ? (
        <div className={styles.titleLine}>
          {heading}
          {titleAction}
        </div>
      ) : (
        heading
      )}
      {summary && (
        <p className={styles.summary} lang="uk">
          {summary}
        </p>
      )}
      {children}
    </header>
  )
}
