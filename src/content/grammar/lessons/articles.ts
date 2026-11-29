import type { GrammarLesson } from '../types'

export const articles: GrammarLesson = {
  id: 'articles',
  title: 'Articles: a, an, the',
  level: 'A2',
  category: 'articles',
  summary: 'Коли a/an, коли the, а коли артикль не потрібен.',
  explanation: [
    'В українській артиклів немає, тому їх легко пропустити. Головне питання: чи знає співрозмовник, про що саме йдеться?',
    'A/an — «якийсь, один із» — з обчислюваними іменниками в однині, коли згадуємо щось уперше або неважливо, яке саме. An — перед голосним звуком (an hour, але a university).',
    'The — «той самий, конкретний»: уже згадували, єдиний у своєму роді (the sun) або зрозуміло з контексту (the door — двері в цій кімнаті).',
    'Без артикля (zero article): множина й незлічувані іменники в загальному значенні (Cats are cute. Water is important), а також більшість назв країн, міст, мов, прийоми їжі (have lunch).',
  ],
  simpleEnglish: 'Use a/an for one thing that is new or not specific. Use the when we both know which one. Use no article for plural or uncountable nouns in general.',
  forms: [
    { label: 'a / an', formula: 'a + приголосний звук;  an + голосний звук', examples: [
      { en: 'I need a new laptop.', uk: 'Мені потрібен новий ноутбук. (будь-який)' },
      { en: 'It takes an hour.', uk: 'Це займає годину. (h не вимовляється)' },
      { en: 'She studies at a university.', uk: 'Вона навчається в університеті. (u = /juː/)' },
    ] },
    { label: 'the', formula: 'the + конкретний або єдиний предмет', examples: [
      { en: 'I bought a phone. The phone is great.', uk: 'Я купив телефон. Цей телефон чудовий.' },
      { en: 'Can you close the window?', uk: 'Можеш зачинити вікно? (у цій кімнаті)' },
    ] },
    { label: 'Без артикля', formula: 'множина / незлічуване в загальному значенні', examples: [
      { en: 'Developers like coffee.', uk: 'Розробники люблять каву. (загалом)' },
      { en: 'I speak English and live in Poland.', uk: 'Я розмовляю англійською й живу в Польщі.' },
    ] },
  ],
  usage: [
    { title: 'Професія — з a/an', example: { en: 'She is an engineer.', uk: 'Вона інженерка.' } },
    { title: 'Єдине у світі — the', example: { en: 'The moon is bright tonight.', uk: 'Сьогодні яскравий місяць.' } },
    { title: 'Найвищий ступінь — the', example: { en: 'It’s the best tool for the job.', uk: 'Це найкращий інструмент для цієї задачі.' } },
    { title: 'Музичні інструменти й країни-множини', example: { en: 'He plays the guitar and lives in the USA.', uk: 'Він грає на гітарі й живе в США.' } },
  ],
  mistakes: [
    { wrong: 'I am developer.', right: 'I am a developer.', why: 'Професія в однині — з a/an.' },
    { wrong: 'The life is beautiful.', right: 'Life is beautiful.', why: 'Абстрактне поняття в загальному значенні — без артикля.' },
    { wrong: 'She has a long hair.', right: 'She has long hair.', why: 'Hair (волосся) — незлічуване, a не вживаємо.' },
    { wrong: 'It was a honest answer.', right: 'It was an honest answer.', why: 'Honest починається з голосного звуку /ɒ/ — an.' },
  ],
  comparison: {
    title: 'Перша і друга згадка',
    text: 'Уперше — a, далі — the, бо співрозмовник уже знає, про що мова.',
    examples: [
      { en: 'We found a bug yesterday. The bug was in the login form.', uk: 'Учора ми знайшли баг. Цей баг був у формі входу.' },
      { en: 'There’s a meeting at 3. The meeting is about the budget.', uk: 'О 3-й нарада. Вона про бюджет.' },
    ],
  },
  cheatSheet: [
    { rule: 'a/an — один із багатьох, уперше згадуємо (лише однина, злічуване).', example: 'I have an idea.' },
    { rule: 'an — перед голосним звуком, не літерою.', example: 'an hour, a user, an MVP' },
    { rule: 'the — конкретне, уже відоме або єдине.', example: 'The sun. The report you sent.' },
    { rule: 'Без артикля — множина й незлічуване в загальному значенні.', example: 'Music helps me focus.' },
    { rule: 'Професії — з a/an.', example: 'He’s a designer.' },
  ],
  sources: [
    { title: 'A/an and the', url: 'https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the' },
  ],
  exercises: [
    { id: 'art-1', type: 'choice', prompt: 'My brother is ___ architect.', options: ['a', 'an', 'the'], answer: 1, explanation: 'Професія + голосний звук: an architect.' },
    { id: 'art-2', type: 'choice', prompt: 'I saw a dog in the park. ___ dog was huge.', options: ['A', 'The', '—'], answer: 1, explanation: 'Друга згадка — the.' },
    { id: 'art-3', type: 'choice', prompt: '___ water boils at 100 degrees.', options: ['The', 'A', '—'], answer: 2, explanation: 'Незлічуване в загальному значенні — без артикля.', optionsLang: 'en' },
    { id: 'art-4', type: 'choice', prompt: 'She goes to ___ university in Kraków.', options: ['an', 'a', 'the'], answer: 1, explanation: 'University починається зі звуку /j/ — a.' },
    { id: 'art-5', type: 'gap', prompt: 'Can you pass me ___ salt, please?', answers: ['the'], explanation: 'Конкретна сіль на столі — the.' },
    { id: 'art-6', type: 'choice', prompt: '___ Earth goes round the Sun.', options: ['The', 'An', '—'], answer: 0, explanation: 'Єдиний у своєму роді — the.' },
    { id: 'art-7', type: 'choice', prompt: 'I usually have ___ breakfast at 8.', options: ['a', 'the', '—'], answer: 2, explanation: 'Прийоми їжі загалом — без артикля.' },
    { id: 'art-8', type: 'gap', prompt: 'It’s ___ best restaurant in town.', answers: ['the'], explanation: 'Найвищий ступінь — the.' },
  ],
}
