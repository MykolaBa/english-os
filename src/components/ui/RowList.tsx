import type { ReactNode } from 'react'
import { CircleCheck } from 'lucide-react'
import { Link } from 'react-router'
import { cx } from '@/lib/cx'
import styles from './RowList.module.scss'

/** One surface with dividers: a list of things to open, not a grid of cards. */
export function RowList({ children }: { children: ReactNode }) {
  return <ul className={styles.list}>{children}</ul>
}

interface RowContent {
  /** A small line above the title: the level badge, a length, a type. */
  meta?: ReactNode
  title: ReactNode
  /** `en`: the title is English content, set in the reading serif. Interface text has none. */
  lang?: 'en'
  /** One muted line under the title. Wrap Ukrainian content in `<span lang="uk">`. */
  text?: ReactNode
  /** Lines under the text, e.g. tags. */
  children?: ReactNode
  /** A decorative icon at the start of the row. */
  icon?: ReactNode
  /** The end of the row: a count, a badge or a `RowStatus`. */
  aside?: ReactNode
}

function RowBody({ meta, title, lang, text, children, icon, aside }: RowContent) {
  return (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden>
          {icon}
        </span>
      )}
      <span className={styles.main}>
        {meta && <span className={styles.meta}>{meta}</span>}
        <span className={cx(styles.title, lang === 'en' && styles.serif)} lang={lang}>
          {title}
        </span>
        {text && <span className={styles.text}>{text}</span>}
        {children}
      </span>
      {aside && <span className={styles.aside}>{aside}</span>}
    </>
  )
}

/** A row that opens a page: the whole row is the link. */
export function RowLink({ to, ...content }: RowContent & { to: string }) {
  return (
    <li>
      <Link to={to} className={styles.row}>
        <RowBody {...content} />
      </Link>
    </li>
  )
}

/** A row that acts on this page, e.g. starts a task. */
export function RowButton({ onClick, ...content }: RowContent & { onClick: () => void }) {
  return (
    <li>
      <button type="button" className={cx(styles.row, styles.button)} onClick={onClick}>
        <RowBody {...content} />
      </button>
    </li>
  )
}

/** The state at the end of a row: a check and the success colour once it's done. */
export function RowStatus({ done, children }: { done: boolean; children: ReactNode }) {
  return (
    <span className={cx(styles.status, done && styles.done)}>
      {done && <CircleCheck aria-hidden />}
      {children}
    </span>
  )
}
