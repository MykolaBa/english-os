import { Link } from 'react-router'
import { BackLink, PageHeader } from '@/components/ui'
import { GRAMMAR_LESSONS } from '@/content/grammar'
import { useT } from '@/i18n'
import { CEFR_LEVELS } from '@/lib/db/types'
import { CheatSheet } from './components/CheatSheet'
import styles from './Grammar.module.scss'

const BY_LEVEL = CEFR_LEVELS.map((level) => ({
  level,
  lessons: GRAMMAR_LESSONS.filter((l) => l.level === level),
})).filter((group) => group.lessons.length > 0)

/** Every lesson's cheat sheet on one page, in study order, grouped by level. */
export default function CheatSheetsPage() {
  const t = useT()
  const c = t.grammar.cheatSheets
  return (
    <div className={styles.lesson}>
      <BackLink to="/grammar" className={styles.backSpacing}>
        {c.back}
      </BackLink>
      <PageHeader title={c.title} description={c.subtitle} />
      {BY_LEVEL.map(({ level, lessons }) => (
        <section key={level} className={styles.cheatLevel} aria-labelledby={`cheat-${level}`}>
          <h2 id={`cheat-${level}`} className={styles.levelHeading}>
            {t.grammar.levelHeading(level)}
          </h2>
          {lessons.map((lesson) => (
            <article key={lesson.id} className={styles.cheatCard}>
              <h3 lang="en">
                <Link
                  to={`/grammar/${lesson.id}`}
                  className={styles.cheatTitle}
                  aria-label={c.openLesson(lesson.title)}
                >
                  {lesson.title}
                </Link>
              </h3>
              <CheatSheet lines={lesson.cheatSheet} />
            </article>
          ))}
        </section>
      ))}
    </div>
  )
}
