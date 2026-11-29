import type { GrammarLesson } from '../types'

export const relativeClauses: GrammarLesson = {
  id: 'relative-clauses',
  title: 'Relative Clauses: who, which, that, whose, where',
  level: 'B1',
  category: 'relativeClauses',
  summary: 'Підрядні означальні: як сказати «людина, яка…» і «місце, де…».',
  explanation: [
    'Відносне (означальне) речення пояснює, про кого чи про що йдеться: the developer who wrote this code. Його вводять відносні займенники.',
    'Who — про людей, which — про речі й тварин, that — про людей і речі (у неформальному стилі), whose — «чий», where — про місця, when — про час.',
    'Defining (обмежувальне) речення потрібне, щоб зрозуміти, про кого йдеться; ком немає, можна that. Non-defining (додаткове) лише додає інформацію; воно в комах, і that там вживати не можна.',
    'Якщо займенник — додаток (а не підмет), у defining-реченні його можна пропустити: The book (that) I bought is great.',
  ],
  simpleEnglish: 'Use who for people, which for things, that for both in defining clauses, whose for possession and where for places. Non-defining clauses have commas and never use that.',
  forms: [
    { label: 'Defining (без ком)', formula: 'іменник + who / which / that + …', examples: [
      { en: 'The man who called you is my boss.', uk: 'Чоловік, який тобі телефонував, — мій бос.' },
      { en: 'This is the bug that broke the build.', uk: 'Ось баг, який зламав збірку.' },
    ] },
    { label: 'Non-defining (з комами)', formula: 'іменник, who / which + …,', examples: [
      { en: 'My sister, who lives in Odesa, is a doctor.', uk: 'Моя сестра, яка живе в Одесі, — лікарка.' },
      { en: 'React, which was created by Meta, is very popular.', uk: 'React, який створила Meta, дуже популярний.' },
    ] },
    { label: 'Whose, where, when', formula: 'whose + іменник;  where + речення;  when + речення', examples: [
      { en: 'That’s the colleague whose laptop was stolen.', uk: 'Це колега, у якого вкрали ноутбук.' },
      { en: 'This is the café where we first met.', uk: 'Це кав’ярня, де ми вперше зустрілися.' },
    ] },
  ],
  usage: [
    { title: 'Уточнити, про кого йдеться', example: { en: 'The candidate who we interviewed yesterday was great.', uk: 'Кандидат, з яким ми вчора проводили співбесіду, був чудовий.' } },
    { title: 'Додати інформацію', example: { en: 'Kyiv, which is the capital of Ukraine, has over three million people.', uk: 'У Києві, столиці України, живе понад три мільйони людей.' } },
    { title: 'Пропустити займенник-додаток', example: { en: 'The library I use is open-source.', uk: 'Бібліотека, якою я користуюся, з відкритим кодом.' } },
    { title: 'Which про все речення', example: { en: 'He fixed the bug in five minutes, which surprised everyone.', uk: 'Він виправив баг за п’ять хвилин, що всіх здивувало.' } },
  ],
  mistakes: [
    { wrong: 'The woman which lives next door is a pilot.', right: 'The woman who lives next door is a pilot.', why: 'Про людей — who (або that).' },
    { wrong: 'My laptop, that I bought last year, is slow.', right: 'My laptop, which I bought last year, is slow.', why: 'У non-defining реченні (з комами) that не вживається.' },
    { wrong: 'This is the app which I told you about it.', right: 'This is the app which I told you about.', why: 'Займенник which уже замінює it — не повторюй.' },
    { wrong: 'That’s the man who’s car was stolen.', right: 'That’s the man whose car was stolen.', why: '«Чий» — whose; who’s = who is.' },
  ],
  comparison: {
    title: 'Коми змінюють сенс',
    text: 'Без ком речення обмежує групу; з комами — додає інформацію про всіх.',
    examples: [
      { en: 'The developers who work remotely get a bonus.', uk: 'Бонус отримують ті розробники, які працюють віддалено. (лише частина)' },
      { en: 'The developers, who work remotely, get a bonus.', uk: 'Розробники (а вони всі працюють віддалено) отримують бонус. (усі)' },
    ],
  },
  cheatSheet: [
    { rule: 'who — люди, which — речі, that — і те, і те (без ком).', example: 'The tool that we use is free.' },
    { rule: 'whose — «чий», where — «де», when — «коли».', example: 'The city where I was born.' },
    { rule: 'З комами (додаткова інформація) — тільки who/which, ніколи that.', example: 'Lviv, which I love, is beautiful.' },
    { rule: 'Займенник-додаток у реченні без ком можна пропустити.', example: 'The film (that) we saw was long.' },
    { rule: 'Не повторюй додаток після займенника.', example: 'The book which I read. (not which I read it)' },
  ],
  sources: [
    { title: 'Relative clauses: defining and non-defining', url: 'https://dictionary.cambridge.org/grammar/british-grammar/relative-clauses-defining-and-non-defining' },
    { title: 'Relative pronouns', url: 'https://dictionary.cambridge.org/grammar/british-grammar/relative-pronouns' },
  ],
  exercises: [
    { id: 'rel-1', type: 'choice', prompt: 'The engineer ___ designed this bridge is famous.', options: ['which', 'who', 'whose'], answer: 1, explanation: 'Про людину, підмет — who.' },
    { id: 'rel-2', type: 'choice', prompt: 'This is the laptop ___ I bought last week.', options: ['who', 'which', 'where'], answer: 1, explanation: 'Про річ — which (або that).' },
    { id: 'rel-3', type: 'gap', prompt: 'That’s the woman ___ son plays in the national team.', answers: ['whose'], explanation: '«Чий син» — whose.' },
    { id: 'rel-4', type: 'gap', prompt: 'I remember the hotel ___ we stayed last summer.', answers: ['where'], explanation: 'Про місце — where.' },
    { id: 'rel-5', type: 'choice', prompt: 'My grandfather, ___ is 90, still drives a car.', options: ['that', 'who', 'which'], answer: 1, explanation: 'Non-defining (з комами) про людину — who; that тут не можна.' },
    { id: 'rel-6', type: 'choice', prompt: 'Python, ___ is easy to learn, is popular with beginners.', options: ['that', 'which', 'who'], answer: 1, explanation: 'Non-defining про річ — which.' },
    { id: 'rel-7', type: 'transform', instruction: 'Об’єднай в одне речення з who.', prompt: 'I met a girl. She speaks five languages.', answers: ['I met a girl who speaks five languages.', 'I met a girl that speaks five languages.'], explanation: 'Who замінює she — не повторюй підмет.' },
    { id: 'rel-8', type: 'order', tokens: ['the', 'film', 'we', 'watched', 'was', 'boring'], answers: ['the film we watched was boring'], translation: 'Фільм, який ми дивилися, був нудним.', explanation: 'Займенник-додаток (that/which) пропущено.' },
  ],
}
