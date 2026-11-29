import type { GrammarLesson } from '../types'

export const pastContinuous: GrammarLesson = {
  id: 'past-continuous',
  title: 'Past Continuous vs Past Simple',
  level: 'A2',
  category: 'tenses',
  summary: 'Дія, що тривала в минулому, і коротка подія, яка її перервала.',
  explanation: [
    'Past Continuous (was/were + V-ing) описує дію, яка тривала в певний момент у минулому: «о 8-й я саме вечеряв». Вона створює фон, тло історії.',
    'Past Simple описує завершену подію або послідовність подій: спочатку одне, потім інше.',
    'Часто вони стоять разом: довга дія в Past Continuous, а коротка подія, що її перервала, у Past Simple. Зі when зазвичай вживаємо коротку подію, з while — тривалу.',
  ],
  simpleEnglish: 'Use the past continuous for an action in progress at a past moment. Use the past simple for a short, finished event, often one that interrupts the longer action.',
  forms: [
    { label: 'Ствердження', formula: 'I/he/she/it was + V-ing;  you/we/they were + V-ing', examples: [
      { en: 'I was writing tests at 10 am.', uk: 'О 10-й ранку я писав тести.' },
      { en: 'They were waiting for the build.', uk: 'Вони чекали на збірку.' },
    ] },
    { label: 'Заперечення', formula: 'wasn’t / weren’t + V-ing', examples: [
      { en: 'She wasn’t listening during the call.', uk: 'Вона не слухала під час дзвінка.' },
    ] },
    { label: 'Питання', formula: 'Was/Were + підмет + V-ing?', examples: [
      { en: 'What were you doing when the server went down?', uk: 'Що ти робив, коли сервер упав?' },
    ] },
  ],
  usage: [
    { title: 'Дія в процесі в конкретний момент', example: { en: 'At midnight we were still fixing the release.', uk: 'Опівночі ми все ще виправляли реліз.' } },
    { title: 'Тривала дія, яку перервала подія', example: { en: 'I was cooking when the phone rang.', uk: 'Я готував, коли задзвонив телефон.' } },
    { title: 'Дві дії одночасно', example: { en: 'While I was coding, my cat was sleeping on the desk.', uk: 'Поки я програмував, мій кіт спав на столі.' } },
    { title: 'Фон історії', example: { en: 'It was raining and people were hurrying home.', uk: 'Ішов дощ, і люди поспішали додому.' } },
  ],
  mistakes: [
    { wrong: 'When I arrived, they had dinner.', right: 'When I arrived, they were having dinner.', why: 'Вечеря вже тривала, коли я прийшов, тому потрібен Past Continuous.' },
    { wrong: 'I was knowing the answer.', right: 'I knew the answer.', why: 'Дієслова стану (know, want, like) зазвичай не вживаються в Continuous.' },
    { wrong: 'While I was walking, I was seeing an accident.', right: 'While I was walking, I saw an accident.', why: 'Коротка подія (побачив) — у Past Simple.' },
    { wrong: 'They was working late.', right: 'They were working late.', why: 'З you/we/they — were.' },
  ],
  comparison: {
    title: 'When чи while?',
    text: 'When найчастіше вводить коротку подію в Past Simple, while — тривалу дію в Past Continuous. Порядок частин можна міняти.',
    examples: [
      { en: 'I was reading when the lights went out.', uk: 'Я читав, коли згасло світло.' },
      { en: 'The lights went out while I was reading.', uk: 'Світло згасло, поки я читав.' },
      { en: 'When the lights went out, I lit a candle.', uk: 'Коли згасло світло, я запалив свічку. (дві послідовні події — обидві в Past Simple)' },
    ],
  },
  cheatSheet: [
    { rule: 'Past Continuous: was/were + V-ing — дія тривала в певний момент у минулому.', example: 'At 9 pm I was watching a film.' },
    { rule: 'Past Simple — коротка завершена подія або послідовність подій.', example: 'I opened the laptop and checked the logs.' },
    { rule: 'Довга дія (Continuous) + подія, що її перервала (Simple).', example: 'I was cooking when the phone rang.' },
    { rule: 'While + тривала дія, when + коротка подія.', example: 'While we were talking, the boss came in.' },
    { rule: 'Дієслова стану (know, want, like) — без -ing.', example: 'I wanted to leave. (not I was wanting)' },
  ],
  sources: [
    { title: 'Past continuous (I was working)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-continuous-i-was-working' },
    { title: 'Past continuous or past simple?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-continuous-or-past-simple' },
  ],
  exercises: [
    { id: 'pcont-1', type: 'gap', prompt: 'At 8 pm yesterday I ___ (have) dinner with my family.', answers: ['was having'], explanation: 'Дія тривала в конкретний момент у минулому: was + V-ing.' },
    { id: 'pcont-2', type: 'choice', prompt: 'I was taking a shower when somebody ___ at the door.', options: ['was knocking', 'knocked', 'knocks'], answer: 1, explanation: 'Коротка подія перервала тривалу дію — Past Simple.' },
    { id: 'pcont-3', type: 'gap', prompt: 'While we ___ (work) on the release, the server crashed.', answers: ['were working'], explanation: 'While + тривала дія: were + V-ing.' },
    { id: 'pcont-4', type: 'choice', prompt: 'What ___ when I called you?', options: ['did you do', 'were you doing', 'you were doing'], answer: 1, explanation: 'Питання про дію в процесі в момент дзвінка: were you doing.' },
    { id: 'pcont-5', type: 'choice', prompt: 'She ___ the answer, so she raised her hand.', options: ['was knowing', 'knew', 'was know'], answer: 1, explanation: 'Know — дієслово стану, тому Past Simple.' },
    { id: 'pcont-6', type: 'gap', prompt: 'The children ___ (not / sleep) when I got home, they were playing.', answers: ['were not sleeping', 'weren’t sleeping'], explanation: 'Заперечення: weren’t + V-ing.' },
    { id: 'pcont-7', type: 'transform', instruction: 'Об’єднай в одне речення з when.', prompt: 'I was driving to work. My phone rang.', answers: ['I was driving to work when my phone rang.', 'When my phone rang, I was driving to work.'], explanation: 'Тривала дія — Past Continuous, подія, що перервала, — Past Simple.' },
    { id: 'pcont-8', type: 'order', tokens: ['was', 'raining', 'when', 'it', 'we', 'left', 'the', 'office'], answers: ['it was raining when we left the office', 'when we left the office it was raining'], translation: 'Коли ми виходили з офісу, ішов дощ.', explanation: 'Фон (дощ) — Past Continuous, подія — Past Simple.' },
  ],
}
