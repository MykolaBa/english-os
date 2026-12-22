import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useT } from '@/i18n'
import { cx } from '@/lib/cx'
import type { CefrLevel, PartOfSpeech } from '@/lib/db/types'
import { SpeakButton } from './SpeakButton'
import styles from './Entry.module.scss'

/**
 * The dictionary entry is the app's most characteristic object, so it is set the same way
 * everywhere: the headword in Literata with its speak button, then a grammar line with the
 * IPA, the part of speech in italics and the CEFR level.
 */

interface EntryHeadwordProps {
  term: string
  /** The headword's element: a page's h1, a section's h2, or plain text on a card. */
  as?: 'h1' | 'h2' | 'p'
  /** `display` for the main word of a screen, `title` for a side panel. */
  size?: 'display' | 'title'
  /** Makes the headword a link, e.g. to the word's page. */
  to?: string
  /** Runs the marker over the word, as on the launch screen. Only for a screen's one word. */
  highlighted?: boolean
  id?: string
  className?: string
  /** More controls at the end of the row, e.g. a close button. */
  children?: ReactNode
}

export function EntryHeadword({
  term,
  as: Tag = 'p',
  size = 'display',
  to,
  highlighted,
  id,
  className,
  children,
}: EntryHeadwordProps) {
  const word = highlighted ? <mark className={styles.marker}>{term}</mark> : term
  return (
    <div className={cx(styles.row, className)}>
      <Tag id={id} className={cx(styles.headword, styles[size])} lang="en">
        {to ? <Link to={to}>{word}</Link> : word}
      </Tag>
      <SpeakButton text={term} size={size === 'display' ? 'md' : 'sm'} />
      {children}
    </div>
  )
}

interface EntryGrammarProps {
  phonetic?: string
  partOfSpeech?: PartOfSpeech
  level?: CefrLevel
  /** `md` under a big headword, `sm` in a list row or a side panel. */
  size?: 'md' | 'sm'
  className?: string
}

/** IPA, part of speech in italics and level: whichever the word has. */
export function EntryGrammar({
  phonetic,
  partOfSpeech,
  level,
  size = 'md',
  className,
}: EntryGrammarProps) {
  const t = useT()
  if (!phonetic && !partOfSpeech && !level) return null
  return (
    <span className={cx(styles.grammar, styles[size], className)}>
      {phonetic && (
        <span className={styles.ipa} lang="en">
          {phonetic}
        </span>
      )}
      {partOfSpeech && <em className={styles.pos}>{t.partOfSpeech[partOfSpeech]}</em>}
      {level && <span className={styles.level}>{level}</span>}
    </span>
  )
}

interface EntryExampleProps {
  example: string
  /** Shown under the example; leave it out when the learner hides translations. */
  translation?: string
  /** Controls after the example, e.g. a speak button. */
  children?: ReactNode
}

/** A usage example as a dictionary prints it: italic serif behind a rule, the translation below. */
export function EntryExample({ example, translation, children }: EntryExampleProps) {
  return (
    <div className={styles.example}>
      <p className={styles.exampleText} lang="en">
        {example}
        {children}
      </p>
      {translation && (
        <p className={styles.exampleTranslation} lang="uk">
          {translation}
        </p>
      )}
    </div>
  )
}
