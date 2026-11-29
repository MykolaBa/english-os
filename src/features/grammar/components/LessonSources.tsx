import { ExternalLink } from 'lucide-react'
import type { Source } from '@/content/grammar'
import { useT } from '@/i18n'
import styles from '../Grammar.module.scss'

/** Links to the official explanations the lesson follows (fixed content, https only). */
export function LessonSources({ sources }: { sources: readonly Source[] }) {
  const t = useT().grammar.lesson
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{t.sources}</h2>
      <p className={styles.paragraph}>{t.sourcesText}</p>
      <ul className={styles.sources}>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
              <span lang="en">{s.title}</span>
              <ExternalLink aria-hidden />
              <span className="visually-hidden">{t.opensInNewTab}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
