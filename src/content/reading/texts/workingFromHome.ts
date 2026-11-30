import type { ReadingText } from '../types'

export const workingFromHome: ReadingText = {
  id: 'working-from-home',
  title: 'A day working from home',
  level: 'A2',
  topic: 'work',
  summary: 'Розробник описує свій звичайний день на віддаленій роботі та як він не втрачає фокус.',
  paragraphs: [
    'I work from home three days a week. I usually start at nine, but first I make a coffee and check my messages. At half past nine our team has a short video call to plan the day.',
    'After the call I put on my headphones and focus on my tasks. I try not to look at my phone, because it’s easy to get distracted at home. At one o’clock I have lunch and go for a short walk. Fresh air helps me think.',
    'In the afternoon I often have meetings or help my colleagues with their questions. I finish at about half past five and close my laptop. That’s important: when you work at home, you need a clear end to the working day.',
  ],
  glossary: [
    { term: 'work from home', translation: 'працювати з дому', partOfSpeech: 'phrase' },
    { term: 'check messages', form: 'check my messages', translation: 'перевіряти повідомлення', partOfSpeech: 'phrase' },
    { term: 'video call', translation: 'відеодзвінок', partOfSpeech: 'noun' },
    { term: 'put on', translation: 'надягати', partOfSpeech: 'phrasal verb' },
    { term: 'focus on', translation: 'зосереджуватися на', partOfSpeech: 'phrasal verb' },
    { term: 'get distracted', translation: 'відволікатися', partOfSpeech: 'phrase' },
    { term: 'go for a walk', form: 'go for a short walk', translation: 'піти на прогулянку', partOfSpeech: 'phrase' },
    { term: 'colleague', form: 'colleagues', translation: 'колега', partOfSpeech: 'noun' },
    { term: 'working day', translation: 'робочий день', partOfSpeech: 'noun' },
  ],
  questions: [
    { id: 'working-from-home:q1', type: 'choice', prompt: 'How often does he work from home?', options: ['Every day', 'Three days a week', 'Once a week', 'Only on Fridays'], answer: 1, explanation: '«I work from home three days a week.»' },
    { id: 'working-from-home:q2', type: 'choice', prompt: 'What happens at half past nine?', options: ['He has lunch.', 'He goes for a walk.', 'The team has a video call.', 'He finishes work.'], answer: 2, explanation: '«At half past nine our team has a short video call.»' },
    { id: 'working-from-home:q3', type: 'choice', prompt: 'Why does he try not to look at his phone?', options: ['It is easy to get distracted at home.', 'His phone is broken.', 'His manager doesn’t allow it.', 'He has no messages.'], answer: 0, explanation: '«It’s easy to get distracted at home.»' },
    { id: 'working-from-home:q4', type: 'choice', prompt: 'According to him, what do you need when you work at home?', options: ['A big office', 'A lot of meetings', 'A clear end to the working day', 'A second laptop'], answer: 2, explanation: '«You need a clear end to the working day.»' },
  ],
}
