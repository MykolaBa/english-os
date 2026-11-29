import type { GrammarLesson } from '../types'

export const comparatives: GrammarLesson = {
  id: 'comparatives-and-superlatives',
  title: 'Comparatives and Superlatives',
  level: 'A2',
  category: 'comparison',
  summary: 'Більший, найбільший, такий самий: -er/-est, more/most, as … as.',
  explanation: [
    'Вищий ступінь (comparative) порівнює дві речі: faster than, more useful than. Найвищий (superlative) виділяє одну з групи: the fastest, the most useful.',
    'Короткі прикметники (один склад, а також двоскладові на -y) отримують -er/-est: cheap → cheaper → the cheapest, easy → easier → the easiest. Довгі — more/most: expensive → more expensive → the most expensive.',
    'Є неправильні форми: good → better → the best, bad → worse → the worst, far → further → the furthest.',
    'Рівність показує as … as: as fast as. Заперечення not as … as означає «менш … ніж».',
  ],
  simpleEnglish: 'Short adjectives add -er and -est. Long adjectives use more and most. Use than after a comparative, the before a superlative, and as … as for equal things.',
  forms: [
    { label: 'Короткі прикметники', formula: 'adj + -er (than);  the + adj + -est', examples: [
      { en: 'This laptop is faster than my old one.', uk: 'Цей ноутбук швидший за мій старий.' },
      { en: 'It’s the cheapest option.', uk: 'Це найдешевший варіант.' },
    ] },
    { label: 'Довгі прикметники', formula: 'more + adj (than);  the most + adj', examples: [
      { en: 'TypeScript is more reliable than plain JavaScript.', uk: 'TypeScript надійніший за звичайний JavaScript.' },
      { en: 'It was the most difficult interview of my life.', uk: 'Це була найскладніша співбесіда в моєму житті.' },
    ] },
    { label: 'Рівність', formula: '(not) as + adj + as', examples: [
      { en: 'The new version is as stable as the old one.', uk: 'Нова версія така ж стабільна, як стара.' },
      { en: 'Go isn’t as popular as Python.', uk: 'Go не такий популярний, як Python.' },
    ] },
  ],
  usage: [
    { title: 'Порівняти дві речі', example: { en: 'Kyiv is bigger than Lviv.', uk: 'Київ більший за Львів.' } },
    { title: 'Виділити найкраще', example: { en: 'She’s the best developer on the team.', uk: 'Вона найкраща розробниця в команді.' } },
    { title: 'Наголосити на різниці', example: { en: 'This one is much cheaper.', uk: 'Цей набагато дешевший.' } },
    { title: 'Чим більше…, тим…', example: { en: 'The more you practise, the better you get.', uk: 'Чим більше практикуєшся, тим краще в тебе виходить.' } },
  ],
  mistakes: [
    { wrong: 'This is more cheap than that.', right: 'This is cheaper than that.', why: 'Короткий прикметник — -er, без more.' },
    { wrong: 'She is more taller than me.', right: 'She is taller than me.', why: 'Не поєднуй more і -er.' },
    { wrong: 'It’s the most good restaurant here.', right: 'It’s the best restaurant here.', why: 'Good має неправильні форми: better, the best.' },
    { wrong: 'My car is fast as yours.', right: 'My car is as fast as yours.', why: 'Рівність — as … as, обидва слова обов’язкові.' },
  ],
  comparison: {
    title: 'Правопис -er / -est',
    text: 'Кінцева -e: nice → nicer. Приголосна після короткої голосної подвоюється: big → bigger, hot → hottest. Кінцева -y після приголосної → -i: happy → happier.',
    examples: [
      { en: 'large → larger → the largest', uk: 'великий → більший → найбільший' },
      { en: 'thin → thinner → the thinnest', uk: 'тонкий → тонший → найтонший' },
      { en: 'busy → busier → the busiest', uk: 'зайнятий → зайнятіший → найзайнятіший' },
    ],
  },
  cheatSheet: [
    { rule: 'Короткі: -er than / the -est.', example: 'faster than, the fastest' },
    { rule: 'Довгі: more … than / the most …', example: 'more useful, the most useful' },
    { rule: 'Неправильні: good → better → best, bad → worse → worst.', example: 'This is the worst bug ever.' },
    { rule: 'Рівність: as … as; менше: not as … as.', example: 'It’s not as hard as I thought.' },
    { rule: 'Підсилення різниці: much / a lot / a bit + comparative.', example: 'It’s a bit slower.' },
  ],
  sources: [
    { title: 'Comparison: adjectives (bigger, biggest, more interesting)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting' },
    { title: 'Comparison: comparisons of equality (as tall as)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-comparisons-of-equality-as-tall-as-his-father' },
  ],
  exercises: [
    { id: 'comp-1', type: 'gap', prompt: 'My new flat is ___ (big) than my old one.', answers: ['bigger'], explanation: 'Короткий прикметник: big → bigger (подвоєння g).' },
    { id: 'comp-2', type: 'choice', prompt: 'This is ___ book I’ve ever read.', options: ['the most interesting', 'the more interesting', 'most interesting'], answer: 0, explanation: 'Найвищий ступінь довгого прикметника: the most interesting.' },
    { id: 'comp-3', type: 'gap', prompt: 'Today is ___ (good) than yesterday.', answers: ['better'], explanation: 'Неправильна форма: good → better.' },
    { id: 'comp-4', type: 'choice', prompt: 'Rust is ___ than Python for beginners.', options: ['difficulter', 'more difficult', 'most difficult'], answer: 1, explanation: 'Довгий прикметник + than: more difficult.' },
    { id: 'comp-5', type: 'gap', prompt: 'It was ___ (bad) day of my life.', answers: ['the worst'], explanation: 'Неправильна форма: the worst.' },
    { id: 'comp-6', type: 'choice', prompt: 'My phone is not ___ yours.', options: ['as new as', 'as newer as', 'new as'], answer: 0, explanation: 'Порівняння рівності: as + прикметник + as.' },
    { id: 'comp-7', type: 'gap', prompt: 'This is the ___ (easy) way to do it.', answers: ['easiest'], explanation: 'Easy → the easiest (y → i).' },
    { id: 'comp-8', type: 'order', tokens: ['the', 'more', 'you', 'read', 'the', 'more', 'you', 'learn'], answers: ['the more you read the more you learn'], translation: 'Чим більше читаєш, тим більше дізнаєшся.', explanation: 'The + comparative …, the + comparative …' },
  ],
}
