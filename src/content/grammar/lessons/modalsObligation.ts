import type { GrammarLesson } from '../types'

export const modalsObligation: GrammarLesson = {
  id: 'must-have-to-should',
  title: 'must, have to, should',
  level: 'A2',
  category: 'modals',
  summary: 'Обов’язок, відсутність потреби, заборона й порада.',
  explanation: [
    'Must і have to означають обов’язок. Must часто звучить як власне рішення мовця чи офіційне правило. Have to — як обов’язок, що йде ззовні: правила, розклад, обставини.',
    'У запереченні вони розходяться. Mustn’t означає заборону: цього робити не можна. Don’t have to означає, що немає потреби: можна, але не обов’язково.',
    'Should — порада або думка про те, як правильно: «тобі варто». Це м’якше за must.',
    'Після модальних дієслів must і should іде дієслово без to і без -s. Have to змінюється за часами й особами: has to, had to, will have to.',
  ],
  simpleEnglish: 'Must and have to: it is necessary. Mustn’t: it is not allowed. Don’t have to: it is not necessary. Should: it is a good idea.',
  forms: [
    { label: 'Обов’язок', formula: 'must + V;  have/has to + V', examples: [
      { en: 'You must wear a helmet on the site.', uk: 'На об’єкті треба носити каску.' },
      { en: 'She has to start work at 8.', uk: 'Їй доводиться починати роботу о 8-й.' },
    ] },
    { label: 'Заборона і відсутність потреби', formula: 'mustn’t + V;  don’t/doesn’t have to + V', examples: [
      { en: 'You mustn’t share your password.', uk: 'Не можна нікому повідомляти свій пароль.' },
      { en: 'You don’t have to come to the office on Fridays.', uk: 'У п’ятницю не обов’язково приходити в офіс.' },
    ] },
    { label: 'Порада', formula: 'should / shouldn’t + V', examples: [
      { en: 'You should take a break.', uk: 'Тобі варто зробити перерву.' },
    ] },
  ],
  usage: [
    { title: 'Правило', example: { en: 'All visitors must sign in at reception.', uk: 'Усі відвідувачі мають зареєструватися на рецепції.' } },
    { title: 'Обов’язок у минулому — тільки had to', example: { en: 'I had to work late yesterday.', uk: 'Учора мені довелося працювати допізна.' } },
    { title: 'Можна, але не треба', example: { en: 'You don’t have to reply today.', uk: 'Не обов’язково відповідати сьогодні.' } },
    { title: 'Порада колезі', example: { en: 'You should write a test for that.', uk: 'Тобі варто написати на це тест.' } },
  ],
  mistakes: [
    { wrong: 'You mustn’t come tomorrow, it’s a holiday.', right: 'You don’t have to come tomorrow, it’s a holiday.', why: 'Немає потреби — don’t have to. Mustn’t означало б заборону.' },
    { wrong: 'I must to go now.', right: 'I must go now.', why: 'Після must — дієслово без to.' },
    { wrong: 'I musted work yesterday.', right: 'I had to work yesterday.', why: 'Must не має минулої форми, вживаємо had to.' },
    { wrong: 'She have to leave early.', right: 'She has to leave early.', why: 'З he/she/it — has to.' },
  ],
  comparison: {
    title: 'Mustn’t чи don’t have to?',
    text: 'Найчастіша пастка. Mustn’t — «не можна», don’t have to — «не обов’язково».',
    examples: [
      { en: 'You mustn’t use your phone during the exam.', uk: 'Під час іспиту не можна користуватися телефоном.' },
      { en: 'You don’t have to bring a laptop, we have spare ones.', uk: 'Ноутбук приносити не обов’язково, у нас є запасні.' },
    ],
  },
  cheatSheet: [
    { rule: 'must / have to + V — треба.', example: 'I must finish this today.' },
    { rule: 'mustn’t — заборона, «не можна».', example: 'You mustn’t smoke here.' },
    { rule: 'don’t have to — «не обов’язково».', example: 'You don’t have to wear a suit.' },
    { rule: 'should + V — порада, «варто».', example: 'You should ask for help.' },
    { rule: 'Минуле обов’язку — had to.', example: 'We had to cancel the meeting.' },
  ],
  sources: [
    { title: 'Must', url: 'https://dictionary.cambridge.org/grammar/british-grammar/must' },
    { title: 'Should', url: 'https://dictionary.cambridge.org/grammar/british-grammar/should' },
  ],
  exercises: [
    { id: 'mod1-1', type: 'choice', prompt: 'You ___ park here. It’s for ambulances only.', options: ['don’t have to', 'mustn’t', 'shouldn’t to'], answer: 1, explanation: 'Заборона — mustn’t.' },
    { id: 'mod1-2', type: 'choice', prompt: 'It’s Saturday, so I ___ get up early.', options: ['mustn’t', 'don’t have to', 'must'], answer: 1, explanation: 'Немає потреби — don’t have to.' },
    { id: 'mod1-3', type: 'gap', prompt: 'Yesterday I ___ (have to) stay late to fix a bug.', answers: ['had to'], explanation: 'Обов’язок у минулому — had to.' },
    { id: 'mod1-4', type: 'choice', prompt: 'You look tired. You ___ go to bed earlier.', options: ['should', 'must to', 'has to'], answer: 0, explanation: 'Порада — should + V.' },
    { id: 'mod1-5', type: 'gap', prompt: 'My brother ___ (have to) wear a uniform at work.', answers: ['has to'], explanation: 'З he — has to.' },
    { id: 'mod1-6', type: 'choice', prompt: 'Passengers ___ fasten their seatbelts.', options: ['must', 'must to', 'are must'], answer: 0, explanation: 'Правило: must + V без to.' },
    { id: 'mod1-7', type: 'transform', instruction: 'Перепиши з don’t have to.', prompt: 'It isn’t necessary to print the tickets.', answers: ['You don’t have to print the tickets.', 'You do not have to print the tickets.', 'We don’t have to print the tickets.', 'I don’t have to print the tickets.'], explanation: 'Немає потреби: don’t have to + V.' },
    { id: 'mod1-8', type: 'order', tokens: ['you', 'should', 'back', 'up', 'your', 'files'], answers: ['you should back up your files'], translation: 'Тобі варто зробити резервну копію файлів.', explanation: 'Порада: should + V.' },
  ],
}
