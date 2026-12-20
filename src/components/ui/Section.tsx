import { useId, type ReactNode } from 'react'
import styles from './Section.module.scss'

interface SectionProps {
  title: string
  /** One line about what the section holds. */
  description?: ReactNode
  children: ReactNode
}

/** A titled part of an overview page: a heading, a line about it, then its content. */
export function Section({ title, description, children }: SectionProps) {
  const titleId = useId()
  return (
    <section aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </section>
  )
}

/** Sections side by side on wide screens, one after another on phones. */
export function SectionGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid}>{children}</div>
}
