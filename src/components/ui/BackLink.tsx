import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { cx } from '@/lib/cx'
import styles from './BackLink.module.scss'

/** "← All texts": the way back from a detail page to its list. */
export function BackLink({
  to,
  children,
  className,
}: {
  to: string
  children: ReactNode
  className?: string
}) {
  return (
    <Link to={to} className={cx(styles.backLink, className)}>
      <ArrowLeft aria-hidden /> {children}
    </Link>
  )
}

interface BackRowProps {
  to: string
  label: ReactNode
  /** What you can do with the item: a star, Edit, Delete. */
  children?: ReactNode
}

/** The top row of a detail page: the way back, and the item's actions at the other end. */
export function BackRow({ to, label, children }: BackRowProps) {
  return (
    <div className={styles.row}>
      <BackLink to={to}>{label}</BackLink>
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  )
}
