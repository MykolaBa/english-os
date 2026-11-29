import type { GrammarLesson } from '../types'

export const presentPerfectContinuous: GrammarLesson = {
  id: 'present-perfect-continuous',
  title: 'Present Perfect Continuous',
  level: 'B1',
  category: 'tenses',
  summary: 'Дія триває досі або щойно скінчилася: have been + V-ing.',
  explanation: [
    'Present Perfect Continuous (have/has been + V-ing) говорить про дію, яка почалася в минулому і триває досі, або щойно скінчилася й має видимий наслідок.',
    'Цей час підкреслює саму дію і її тривалість: how long, for, since, all day.',
    'Present Perfect Simple натомість підкреслює результат або кількість: скільки зроблено, що вже готово.',
  ],
  simpleEnglish: 'Use have been + -ing for an activity that started in the past and is still going on, or has just stopped. Focus on the activity and how long, not on the result.',
  forms: [
    { label: 'Ствердження', formula: 'have/has been + V-ing', examples: [
      { en: 'I’ve been learning English for three years.', uk: 'Я вивчаю англійську вже три роки.' },
      { en: 'It’s been raining all morning.', uk: 'Увесь ранок іде дощ.' },
    ] },
    { label: 'Заперечення', formula: 'haven’t/hasn’t been + V-ing', examples: [
      { en: 'She hasn’t been sleeping well lately.', uk: 'Останнім часом вона погано спить.' },
    ] },
    { label: 'Питання', formula: 'Have/Has + підмет + been + V-ing?', examples: [
      { en: 'How long have you been working here?', uk: 'Скільки часу ти тут працюєш?' },
    ] },
  ],
  usage: [
    { title: 'Почалося в минулому й триває досі', example: { en: 'We’ve been waiting for the review since Monday.', uk: 'Ми чекаємо на рев’ю з понеділка.' } },
    { title: 'Щойно скінчилося, видно наслідок', example: { en: 'Your eyes are red. Have you been crying?', uk: 'У тебе червоні очі. Ти плакав?' } },
    { title: 'Питання how long', example: { en: 'How long have you been learning to code?', uk: 'Як довго ти вчишся програмувати?' } },
    { title: 'Повторювана дія останнім часом', example: { en: 'I’ve been going to the gym a lot recently.', uk: 'Останнім часом я часто ходжу в спортзал.' } },
  ],
  mistakes: [
    { wrong: 'I am working here for two years.', right: 'I’ve been working here for two years.', why: 'Дія почалася в минулому й триває досі — Present Perfect Continuous, не Present Continuous.' },
    { wrong: 'I’ve been knowing him since school.', right: 'I’ve known him since school.', why: 'Know — дієслово стану, тому Present Perfect Simple.' },
    { wrong: 'I’ve been writing three emails today.', right: 'I’ve written three emails today.', why: 'Кількість завершених результатів — Present Perfect Simple.' },
    { wrong: 'She has been work all day.', right: 'She has been working all day.', why: 'Після been — дієслово з -ing.' },
  ],
  comparison: {
    title: 'Simple чи Continuous?',
    text: 'Continuous — про процес і тривалість (скільки часу). Simple — про результат і кількість (скільки зроблено).',
    examples: [
      { en: 'I’ve been reading this book all week.', uk: 'Я читаю цю книжку весь тиждень. (процес, ще не дочитав)' },
      { en: 'I’ve read this book. It’s great.', uk: 'Я прочитав цю книжку. Вона чудова. (результат)' },
      { en: 'I’ve read 50 pages today.', uk: 'Сьогодні я прочитав 50 сторінок. (кількість)' },
    ],
  },
  cheatSheet: [
    { rule: 'have/has been + V-ing — дія почалася в минулому й триває досі.', example: 'I’ve been working here since 2023.' },
    { rule: 'For — скільки часу, since — з якого моменту.', example: 'It’s been raining for two hours / since noon.' },
    { rule: 'Щойно скінчилося, а наслідок видно зараз.', example: 'I’m tired because I’ve been running.' },
    { rule: 'Результат чи кількість → Present Perfect Simple.', example: 'I’ve fixed five bugs today.' },
    { rule: 'Дієслова стану (know, like, own) — тільки Simple.', example: 'I’ve known her for years.' },
  ],
  sources: [
    { title: 'Present perfect continuous (I have been working)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-continuous-i-have-been-working' },
    { title: 'Present perfect simple or present perfect continuous?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-simple-or-present-perfect-continuous' },
  ],
  exercises: [
    { id: 'ppc-1', type: 'gap', prompt: 'I ___ (wait) for the bus for twenty minutes.', answers: ['have been waiting'], explanation: 'Дія почалася в минулому й триває досі: have been waiting.' },
    { id: 'ppc-2', type: 'choice', prompt: 'How long ___ English?', options: ['are you learning', 'have you been learning', 'do you learn'], answer: 1, explanation: 'How long + дія, що триває досі: have you been learning.' },
    { id: 'ppc-3', type: 'choice', prompt: 'I ___ him since we were at school.', options: ['have been knowing', 'have known', 'am knowing'], answer: 1, explanation: 'Know — дієслово стану, тому Present Perfect Simple.' },
    { id: 'ppc-4', type: 'gap', prompt: 'She looks tired. She ___ (work) all night.', answers: ['has been working'], explanation: 'Наслідок видно зараз: has been working.' },
    { id: 'ppc-5', type: 'choice', prompt: 'We ___ four bugs since the morning.', options: ['have been fixing', 'have fixed', 'fixed'], answer: 1, explanation: 'Кількість результатів — Present Perfect Simple.' },
    { id: 'ppc-6', type: 'gap', prompt: 'It ___ (rain) since lunchtime. The streets are wet.', answers: ['has been raining'], explanation: 'Since + дія, що триває: has been raining.' },
    { id: 'ppc-7', type: 'transform', instruction: 'Перепиши, використавши for і Present Perfect Continuous.', prompt: 'I started working on this feature two days ago. I’m still working on it.', answers: ['I have been working on this feature for two days.', 'I’ve been working on this feature for two days.'], explanation: 'Почалося два дні тому й триває: have been working … for two days.' },
    { id: 'ppc-8', type: 'order', tokens: ['have', 'you', 'been', 'how', 'long', 'living', 'here'], answers: ['how long have you been living here'], translation: 'Як довго ти тут живеш?', explanation: 'How long + have + підмет + been + V-ing.' },
  ],
}
