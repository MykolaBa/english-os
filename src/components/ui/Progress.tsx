import { cx } from '@/lib/cx'
import styles from './Progress.module.scss'

const clamp = (v: number) => Math.min(1, Math.max(0, v))

interface ProgressBarProps {
  /** 0..1 */
  value: number
  label: string
  tone?: 'accent' | 'success' | 'warning'
  size?: 'sm' | 'md'
  className?: string
}

export function ProgressBar({
  value,
  label,
  tone = 'accent',
  size = 'md',
  className,
}: ProgressBarProps) {
  const pct = Math.round(clamp(value) * 100)
  return (
    <div
      className={cx(styles.track, styles[size], className)}
      role="progressbar"
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={cx(styles.fill, styles[tone])} style={{ width: `${pct}%` }} />
    </div>
  )
}
