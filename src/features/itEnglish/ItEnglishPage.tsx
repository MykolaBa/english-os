import { BookOpen, Mic } from 'lucide-react'
import { Link } from 'react-router'
import {
  ButtonLink,
  PageHeader,
  RowLink,
  RowList,
  RowStatus,
  Section,
  SectionGrid,
  Skeleton,
} from '@/components/ui'
import { INTERVIEW_QUESTIONS, PHRASE_SETS } from '@/content/it'
import { useT } from '@/i18n'
import { seedCollectionId } from '@/features/vocabulary/seedIds'
import { useInterviewAnswers } from './hooks'
import styles from './ItEnglish.module.scss'

export default function ItEnglishPage() {
  const s = useT().itEnglish
  const answers = useInterviewAnswers()

  return (
    <>
      <PageHeader title={s.title} description={s.subtitle} />
      <SectionGrid>
        <Section title={s.phrasesTitle} description={s.phrasesText}>
          <RowList>
            {PHRASE_SETS.map((set) => (
              <RowLink
                key={set.id}
                to={`/it-english/phrases/${set.id}`}
                lang="en"
                title={set.title}
                text={<span lang="uk">{set.summary}</span>}
                aside={s.phraseCount(set.phrases.length)}
              />
            ))}
          </RowList>
          <div className={styles.techWords}>
            <BookOpen aria-hidden />
            <div>
              <h3 className={styles.tipTitle}>{s.techWords}</h3>
              <p className={styles.rowText}>{s.techWordsText}</p>
              <Link
                to={`/vocabulary?collection=${encodeURIComponent(seedCollectionId('it'))}`}
                className={styles.inlineLink}
              >
                {s.techWordsLink}
              </Link>
            </div>
          </div>
        </Section>

        <Section title={s.interviewTitle} description={s.interviewText}>
          <div className={styles.mockCta}>
            <div>
              <h3 className={styles.mockCtaTitle}>{s.mock.title}</h3>
              <p className={styles.rowText}>{s.mock.ctaText}</p>
            </div>
            <ButtonLink to="/it-english/mock" variant="primary" icon={<Mic />}>
              {s.mock.cta}
            </ButtonLink>
          </div>
          {answers && (
            <p className={styles.progressLine}>
              {s.progress(
                [...answers.values()].filter((a) => a.status === 'confident').length,
                [...answers.values()].filter((a) => a.answer.trim() !== '').length,
                INTERVIEW_QUESTIONS.length,
              )}
            </p>
          )}
          {!answers ? (
            <Skeleton height={320} />
          ) : (
            <RowList>
              {INTERVIEW_QUESTIONS.map((q) => {
                const status = answers.get(q.id)?.status
                return (
                  <RowLink
                    key={q.id}
                    to={`/it-english/interview/${q.id}`}
                    lang="en"
                    title={q.question}
                    text={s.kinds[q.kind]}
                    aside={
                      <RowStatus done={status === 'confident'}>
                        {s.status[status ?? 'none']}
                      </RowStatus>
                    }
                  />
                )
              })}
            </RowList>
          )}
        </Section>
      </SectionGrid>
    </>
  )
}
