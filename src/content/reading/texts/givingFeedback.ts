import type { ReadingText } from '../types'

export const givingFeedback: ReadingText = {
  id: 'giving-feedback',
  title: 'Feedback that actually helps',
  level: 'B2',
  topic: 'work',
  summary: 'Як давати колегам зворотний зв’язок, який справді допомагає: конкретно, вчасно, про поведінку.',
  paragraphs: [
    'Most of us have received feedback that was either too vague to be useful or so harsh that we stopped listening halfway through. Giving feedback well is a skill, and like any skill, it can be learned.',
    'Good feedback is specific and timely. “Great job on the presentation” feels nice but doesn’t tell anyone what to repeat. Compare it with “Starting with the customer’s problem made the demo easy to follow.” Likewise, a comment made the same week is far more useful than one saved up for an annual review, when nobody remembers the details.',
    'It also helps to describe behaviour and its impact rather than judging the person. “You interrupted Anna twice, and she didn’t get to finish her point” is something a colleague can act on; “You’re rude in meetings” mostly makes people defensive. Finally, make it a conversation: ask how they see the situation. You may be missing part of the picture.',
  ],
  glossary: [
    { term: 'vague', translation: 'розмитий, нечіткий', partOfSpeech: 'adjective' },
    { term: 'harsh', translation: 'різкий, суворий', partOfSpeech: 'adjective' },
    { term: 'halfway through', translation: 'на півдорозі, посередині', partOfSpeech: 'phrase' },
    { term: 'timely', translation: 'своєчасний', partOfSpeech: 'adjective' },
    { term: 'easy to follow', translation: 'легкий для сприйняття', partOfSpeech: 'phrase' },
    { term: 'annual review', translation: 'щорічна оцінка роботи', partOfSpeech: 'noun' },
    { term: 'impact', translation: 'вплив, наслідок', partOfSpeech: 'noun' },
    { term: 'act on', translation: 'діяти відповідно до (порад)', partOfSpeech: 'phrasal verb' },
    { term: 'defensive', translation: 'схильний оборонятися', partOfSpeech: 'adjective' },
  ],
  questions: [
    { id: 'giving-feedback:q1', type: 'choice', prompt: 'What is wrong with “Great job on the presentation”?', options: ['It is too harsh.', 'It doesn’t say what to repeat.', 'It is too long.', 'It comes too late.'], answer: 1, explanation: '«…doesn’t tell anyone what to repeat.»' },
    { id: 'giving-feedback:q2', type: 'choice', prompt: 'Why is feedback in the same week better than in an annual review?', options: ['People still remember the details.', 'It is shorter.', 'Managers are less busy.', 'It is more formal.'], answer: 0, explanation: 'На щорічній оцінці «nobody remembers the details».' },
    { id: 'giving-feedback:q3', type: 'choice', prompt: 'Which comment describes behaviour and impact?', options: ['“You’re rude in meetings.”', '“You’re not a team player.”', '“You interrupted Anna twice, and she didn’t get to finish her point.”', '“Be nicer.”'], answer: 2, explanation: 'Конкретна поведінка (interrupted twice) і її наслідок (didn’t finish).' },
    { id: 'giving-feedback:q4', type: 'choice', prompt: 'Why should feedback be a conversation?', options: ['To make it longer', 'You may be missing part of the picture', 'To avoid writing it down', 'Because it is required'], answer: 1, explanation: '«You may be missing part of the picture.»' },
  ],
}
