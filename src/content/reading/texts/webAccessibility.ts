import type { ReadingText } from '../types'

export const webAccessibility: ReadingText = {
  id: 'web-accessibility',
  title: 'Why web accessibility matters',
  level: 'B2',
  topic: 'it',
  summary: 'Що таке доступність вебу, кому вона допомагає і з яких простих кроків почати фронтенд-розробнику.',
  paragraphs: [
    'Accessibility means building websites that everyone can use, including people who are blind, have low vision, cannot use a mouse or have difficulty processing information. It is often treated as an extra, but for millions of users it decides whether a site works at all.',
    'The good news is that much of it comes down to using HTML as intended. A real button can be reached with the keyboard and announced by a screen reader; a clickable div cannot, unless you add the missing behaviour yourself. Images need meaningful alternative text, form fields need labels, and text needs enough contrast against its background.',
    'Accessible design also benefits people without a permanent disability: someone holding a baby in one arm, someone reading a phone in bright sunlight, or an older user whose eyesight is getting worse. That is why many teams now check accessibility as part of the definition of done, rather than leaving it until the end of a project.',
  ],
  glossary: [
    { term: 'accessibility', translation: 'доступність (для людей з інвалідністю)', partOfSpeech: 'noun' },
    { term: 'low vision', translation: 'слабкий зір', partOfSpeech: 'noun' },
    { term: 'come down to', form: 'comes down to', translation: 'зводитися до', partOfSpeech: 'phrasal verb' },
    { term: 'as intended', translation: 'за призначенням', partOfSpeech: 'phrase' },
    { term: 'screen reader', translation: 'програма зчитування екрана', partOfSpeech: 'noun' },
    { term: 'alternative text', translation: 'альтернативний текст (alt)', partOfSpeech: 'noun' },
    { term: 'contrast', translation: 'контраст', partOfSpeech: 'noun' },
    { term: 'benefit', form: 'benefits', translation: 'приносити користь', partOfSpeech: 'verb' },
    { term: 'definition of done', translation: 'критерії готовності задачі', partOfSpeech: 'noun' },
  ],
  questions: [
    { id: 'web-accessibility:q1', type: 'choice', prompt: 'What does accessibility mean in the text?', options: ['Making websites load faster', 'Building websites that everyone can use', 'Adding more images', 'Hiding content from robots'], answer: 1, explanation: '«…building websites that everyone can use.»' },
    { id: 'web-accessibility:q2', type: 'choice', prompt: 'Why is a real button better than a clickable div?', options: ['It looks nicer.', 'It is shorter to write.', 'It works with the keyboard and screen readers.', 'It loads faster.'], answer: 2, explanation: 'Справжня кнопка доступна з клавіатури й озвучується screen reader’ом.' },
    { id: 'web-accessibility:q3', type: 'choice', prompt: 'Which person is given as an example of a temporary situation?', options: ['A blind user', 'Someone holding a baby in one arm', 'A developer', 'A designer'], answer: 1, explanation: 'Людина з дитиною на руках тимчасово користується однією рукою.' },
    { id: 'web-accessibility:q4', type: 'choice', prompt: 'When do many teams now check accessibility?', options: ['At the very end of a project', 'Only after complaints', 'As part of the definition of done', 'Once a year'], answer: 2, explanation: '«…as part of the definition of done, rather than leaving it until the end.»' },
  ],
}
