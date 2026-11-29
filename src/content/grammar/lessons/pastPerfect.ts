import type { GrammarLesson } from '../types'

export const pastPerfect: GrammarLesson = {
  id: 'past-perfect',
  title: 'Past Perfect',
  level: 'B1',
  category: 'tenses',
  summary: 'Що сталося раніше за інший момент у минулому: had + V3.',
  explanation: [
    'Past Perfect (had + третя форма дієслова) показує, що одна дія відбулася раніше за іншу дію чи момент у минулому. Це «минуле в минулому».',
    'Він потрібен, коли порядок подій важливий і не очевидний. Якщо події йдуть по черзі в тому самому порядку, у якому сталися, досить Past Simple.',
    'Типові слова: already, just, never, before, by the time, after, when.',
  ],
  simpleEnglish: 'Use had + past participle to show that something happened before another moment in the past.',
  forms: [
    { label: 'Ствердження', formula: 'had + V3 (для всіх осіб)', examples: [
      { en: 'When I arrived, the meeting had already started.', uk: 'Коли я прийшов, нарада вже почалася.' },
      { en: 'She had worked in banking before she became a developer.', uk: 'До того як стати розробницею, вона працювала в банківській сфері.' },
    ] },
    { label: 'Заперечення', formula: 'hadn’t + V3', examples: [
      { en: 'I hadn’t seen the email, so I missed the call.', uk: 'Я не бачив листа, тому пропустив дзвінок.' },
    ] },
    { label: 'Питання', formula: 'Had + підмет + V3?', examples: [
      { en: 'Had you used React before you joined the team?', uk: 'Ти працював з React до того, як прийшов у команду?' },
    ] },
  ],
  usage: [
    { title: 'Раніша з двох минулих дій', example: { en: 'The train had left when we got to the station.', uk: 'Коли ми дісталися станції, потяг уже поїхав.' } },
    { title: 'By the time — «до того моменту, як»', example: { en: 'By the time the boss came, we had fixed the bug.', uk: 'На той час, як прийшов бос, ми вже виправили баг.' } },
    { title: 'Причина минулої ситуації', example: { en: 'He was tired because he hadn’t slept.', uk: 'Він був утомлений, бо не спав.' } },
    { title: 'Досвід до моменту в минулому', example: { en: 'I had never flown before that trip.', uk: 'До тієї поїздки я ніколи не літав.' } },
  ],
  mistakes: [
    { wrong: 'When I arrived, the film already started.', right: 'When I arrived, the film had already started.', why: 'Фільм почався раніше, ніж я прийшов, — Past Perfect.' },
    { wrong: 'I had went there before.', right: 'I had gone there before.', why: 'Після had — третя форма: gone, а не went.' },
    { wrong: 'I had bought a coffee and then I had sat down.', right: 'I bought a coffee and then I sat down.', why: 'Події йдуть у природному порядку — досить Past Simple.' },
    { wrong: 'Yesterday I had finished the report.', right: 'Yesterday I finished the report.', why: 'Без другої минулої події Past Perfect не потрібен.' },
  ],
  comparison: {
    title: 'Past Perfect чи Past Simple?',
    text: 'Порівняй два речення з when: різниця лише в часі, але сенс зовсім інший.',
    examples: [
      { en: 'When I got home, my wife cooked dinner.', uk: 'Коли я прийшов додому, дружина приготувала вечерю. (спершу прийшов, потім вона готувала)' },
      { en: 'When I got home, my wife had cooked dinner.', uk: 'Коли я прийшов додому, дружина вже приготувала вечерю. (вечеря була готова до мого приходу)' },
    ],
  },
  cheatSheet: [
    { rule: 'had + V3 — дія сталася раніше за інший момент у минулому.', example: 'The meeting had started when I joined.' },
    { rule: 'Однакова форма для всіх осіб: I/he/they had done.', example: 'They had left before we arrived.' },
    { rule: 'By the time + Past Simple, … Past Perfect.', example: 'By the time he called, I had gone to bed.' },
    { rule: 'Події в природному порядку — просто Past Simple.', example: 'I woke up, had breakfast and went to work.' },
  ],
  sources: [
    { title: 'Past perfect simple (I had worked)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-perfect-simple-i-had-worked' },
    { title: 'Past perfect simple or past simple?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-perfect-simple-or-past-simple' },
  ],
  exercises: [
    { id: 'pperf-1', type: 'gap', prompt: 'When we arrived at the cinema, the film ___ (already / start).', answers: ['had already started'], explanation: 'Фільм почався раніше, ніж ми прийшли: had already + V3.' },
    { id: 'pperf-2', type: 'choice', prompt: 'I couldn’t log in because I ___ my password.', options: ['forgot', 'had forgotten', 'have forgotten'], answer: 1, explanation: 'Забув раніше, ніж намагався увійти — Past Perfect.' },
    { id: 'pperf-3', type: 'gap', prompt: 'By the time the client called, we ___ (finish) the demo.', answers: ['had finished'], explanation: 'By the time … — дія, завершена до того моменту: had finished.' },
    { id: 'pperf-4', type: 'choice', prompt: 'She ___ abroad before she moved to Lisbon.', options: ['had never lived', 'never lives', 'has never lived'], answer: 0, explanation: 'Досвід до моменту в минулому: had never lived.' },
    { id: 'pperf-5', type: 'gap', prompt: 'He was nervous because he ___ (not / give) a talk before.', answers: ['had not given', 'hadn’t given'], explanation: 'Причина в минулому, раніша за нервування: hadn’t given.' },
    { id: 'pperf-6', type: 'choice', prompt: 'I got up, ___ a shower and left for work.', options: ['had taken', 'took', 'had took'], answer: 1, explanation: 'Послідовні дії в природному порядку — Past Simple.' },
    { id: 'pperf-7', type: 'transform', instruction: 'Об’єднай речення з when так, щоб було видно, що потяг поїхав раніше.', prompt: 'The train left. Then we got to the station.', answers: ['When we got to the station, the train had left.', 'The train had left when we got to the station.', 'When we got to the station, the train had already left.', 'The train had already left when we got to the station.'], explanation: 'Раніша дія (потяг поїхав) — had left, пізніша — Past Simple.' },
    { id: 'pperf-8', type: 'order', tokens: ['had', 'I', 'never', 'used', 'Git', 'before', 'that', 'job'], answers: ['I had never used Git before that job'], translation: 'До тієї роботи я ніколи не користувався Git.', explanation: 'Had never + V3 — досвід до моменту в минулому.' },
  ],
}
