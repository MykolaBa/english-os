import type { GrammarLesson } from '../types'

export const gerundInfinitive: GrammarLesson = {
  id: 'gerund-or-infinitive',
  title: 'Gerund or Infinitive',
  level: 'B1',
  category: 'gerundInfinitive',
  summary: 'Doing чи to do: які дієслова вимагають -ing, які to + V, а які змінюють значення.',
  explanation: [
    'Коли одне дієслово йде за іншим, друге стоїть або у формі -ing (герундій: doing), або як to-інфінітив (to do). Вибір залежить від першого дієслова, тож ці пари варто запам’ятовувати.',
    'To-інфінітив часто йде після дієслів про плани, рішення й наміри, спрямовані в майбутнє: want, decide, plan, hope, promise, agree, refuse, manage, afford.',
    '-ing іде після дієслів про ставлення й уже знайомі дії: enjoy, avoid, finish, mind, consider, keep, suggest, can’t stand, give up. Також -ing завжди після прийменника (interested in learning) і в ролі підмета (Swimming is fun).',
    'Like, love, hate, prefer, start, begin, continue вживаються з обома формами майже без різниці. А remember, forget, stop, try змінюють значення.',
  ],
  simpleEnglish: 'Some verbs take -ing (enjoy doing), some take to + verb (want to do), some take both. After a preposition, always use -ing. Remember, forget, stop and try change their meaning.',
  forms: [
    { label: 'Дієслово + to-інфінітив', formula: 'want, decide, plan, hope, agree, refuse, manage, afford + to V', examples: [
      { en: 'We decided to rewrite the module.', uk: 'Ми вирішили переписати модуль.' },
      { en: 'I can’t afford to buy a new laptop.', uk: 'Я не можу дозволити собі купити новий ноутбук.' },
    ] },
    { label: 'Дієслово + -ing', formula: 'enjoy, avoid, finish, mind, consider, keep, suggest, give up + V-ing', examples: [
      { en: 'She enjoys solving hard problems.', uk: 'Їй подобається розв’язувати складні задачі.' },
      { en: 'Would you mind closing the window?', uk: 'Не міг би ти зачинити вікно?' },
    ] },
    { label: 'Прийменник + -ing', formula: 'interested in, good at, before, after, without + V-ing', examples: [
      { en: 'I’m interested in learning Go.', uk: 'Мені цікаво вивчити Go.' },
      { en: 'Read the docs before asking.', uk: 'Прочитай документацію, перш ніж питати.' },
    ] },
  ],
  usage: [
    { title: 'stop doing — перестати', example: { en: 'I stopped drinking coffee.', uk: 'Я перестав пити каву.' } },
    { title: 'stop to do — зупинитися, щоб…', example: { en: 'We stopped to buy some water.', uk: 'Ми зупинилися, щоб купити води.' } },
    { title: 'remember doing — пам’ятати, що зробив', example: { en: 'I remember locking the door.', uk: 'Я пам’ятаю, що замикав двері.' } },
    { title: 'remember to do — не забути зробити', example: { en: 'Remember to lock the door.', uk: 'Не забудь замкнути двері.' } },
    { title: 'try doing — спробувати як експеримент', example: { en: 'Try restarting the server.', uk: 'Спробуй перезапустити сервер.' } },
    { title: 'try to do — намагатися', example: { en: 'I tried to fix it, but I couldn’t.', uk: 'Я намагався це виправити, але не зміг.' } },
  ],
  mistakes: [
    { wrong: 'I enjoy to work with this team.', right: 'I enjoy working with this team.', why: 'Після enjoy — завжди -ing.' },
    { wrong: 'We decided moving to Berlin.', right: 'We decided to move to Berlin.', why: 'Після decide — to + V.' },
    { wrong: 'I’m looking forward to meet you.', right: 'I’m looking forward to meeting you.', why: 'To тут прийменник, тож далі -ing.' },
    { wrong: 'He suggested to take a break.', right: 'He suggested taking a break.', why: 'Після suggest — -ing (або suggest that we take).' },
  ],
  comparison: {
    title: 'Forget: зробив чи не зробив?',
    text: 'Forget to do — забути зробити (дії не було). Forget doing — забути, що вже зробив (найчастіше в запереченні: I’ll never forget…).',
    examples: [
      { en: 'I forgot to send the report.', uk: 'Я забув надіслати звіт. (не надіслав)' },
      { en: 'I’ll never forget meeting my favourite writer.', uk: 'Я ніколи не забуду, як познайомився з улюбленим письменником. (це було)' },
    ],
  },
  cheatSheet: [
    { rule: 'Плани й рішення + to V: want, decide, plan, hope, agree, refuse, manage.', example: 'I want to learn Rust.' },
    { rule: 'Ставлення й звичні дії + V-ing: enjoy, avoid, finish, mind, keep, suggest.', example: 'I avoid working late.' },
    { rule: 'Після прийменника — завжди V-ing.', example: 'Thanks for helping. I’m good at debugging.' },
    { rule: 'stop doing — перестати; stop to do — зупинитися заради іншої дії.', example: 'He stopped to answer the phone.' },
    { rule: 'remember / forget to do — про майбутній обов’язок; doing — про спогад.', example: 'Remember to save. I remember saving it.' },
    { rule: 'look forward to, be used to: to — прийменник, тож V-ing.', example: 'I look forward to hearing from you.' },
  ],
  sources: [
    { title: 'Verb patterns: verb + infinitive or verb + -ing?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing' },
    { title: 'Stop + -ing form or to-infinitive', url: 'https://dictionary.cambridge.org/grammar/british-grammar/stop-ing-form-or-to-infinitive' },
  ],
  exercises: [
    { id: 'gi-1', type: 'gap', prompt: 'I really enjoy ___ (cook) for my friends.', answers: ['cooking'], explanation: 'Після enjoy — V-ing.' },
    { id: 'gi-2', type: 'gap', prompt: 'We decided ___ (move) to a smaller office.', answers: ['to move'], explanation: 'Після decide — to + V.' },
    { id: 'gi-3', type: 'choice', prompt: 'Would you mind ___ me with this task?', options: ['to help', 'helping', 'help'], answer: 1, explanation: 'Після mind — V-ing.' },
    { id: 'gi-4', type: 'choice', prompt: 'I’m looking forward to ___ you next week.', options: ['see', 'seeing', 'to see'], answer: 1, explanation: 'To в look forward to — прийменник, тому V-ing.' },
    { id: 'gi-5', type: 'choice', prompt: 'On the way home, we stopped ___ some bread.', options: ['buying', 'to buy', 'buy'], answer: 1, explanation: 'Зупинилися, щоб купити: stop to do.' },
    { id: 'gi-6', type: 'choice', prompt: 'Please remember ___ the lights when you leave.', options: ['turning off', 'to turn off', 'turn off'], answer: 1, explanation: 'Не забути зробити (у майбутньому): remember to do.' },
    { id: 'gi-7', type: 'gap', prompt: 'He finally gave up ___ (smoke) last year.', answers: ['smoking'], explanation: 'Give up + V-ing.' },
    { id: 'gi-8', type: 'gap', prompt: 'She managed ___ (finish) the project before the deadline.', answers: ['to finish'], explanation: 'Manage + to + V.' },
    { id: 'gi-9', type: 'choice', prompt: 'If the app freezes, try ___ the cache.', options: ['clearing', 'to clearing', 'clear'], answer: 0, explanation: 'Спробувати як експеримент: try doing.' },
    { id: 'gi-10', type: 'order', tokens: ['I', 'am', 'interested', 'in', 'learning', 'new', 'languages'], answers: ['I am interested in learning new languages'], translation: 'Мені цікаво вивчати нові мови.', explanation: 'Після прийменника in — V-ing.' },
  ],
}
