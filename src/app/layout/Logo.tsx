import { LogoMark } from './LogoMark'
import styles from './Logo.module.scss'

export function Logo() {
  return (
    <span className={styles.logo}>
      <LogoMark className={styles.mark} />
      <span className={styles.word}>
        English<span>OS</span>
      </span>
    </span>
  )
}
