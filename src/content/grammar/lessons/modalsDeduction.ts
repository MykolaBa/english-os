import type { GrammarLesson } from '../types'

export const modalsDeduction: GrammarLesson = {
  id: 'modals-of-deduction',
  title: 'Modals of deduction: must, might, can’t',
  level: 'B1',
  category: 'modals',
  summary: 'Наскільки ти впевнений: must be, might be, can’t be — і те саме про минуле.',
  explanation: [
    'Модальні дієслова допомагають робити висновки, коли ми не знаємо напевно. Вибір дієслова показує ступінь упевненості.',
    'Must — майже впевнений, що так. Might, may, could — можливо, 30–50 %. Can’t — майже впевнений, що ні.',
    'Про теперішнє: modal + V (або be + V-ing для дії зараз). Про минуле: modal + have + V3.',
    'Зверни увагу: протилежність must у значенні припущення — can’t, а не mustn’t.',
  ],
  simpleEnglish: 'Must: I’m almost sure it’s true. Might, may, could: it’s possible. Can’t: I’m almost sure it’s not true. For the past, add have + past participle.',
  forms: [
    { label: 'Теперішнє', formula: 'must / might / may / could / can’t + V', examples: [
      { en: 'She must be at home. The lights are on.', uk: 'Вона, мабуть, удома: світло горить.' },
      { en: 'He might be in a meeting.', uk: 'Можливо, він на нараді.' },
      { en: 'That can’t be true!', uk: 'Не може бути, щоб це була правда!' },
    ] },
    { label: 'Дія саме зараз', formula: 'modal + be + V-ing', examples: [
      { en: 'They must be working on the release.', uk: 'Вони, мабуть, саме працюють над релізом.' },
    ] },
    { label: 'Минуле', formula: 'must / might / can’t + have + V3', examples: [
      { en: 'You must have been tired after the trip.', uk: 'Ти, мабуть, утомився після поїздки.' },
      { en: 'He can’t have seen my message.', uk: 'Не може бути, щоб він бачив моє повідомлення.' },
    ] },
  ],
  usage: [
    { title: 'Логічний висновок', example: { en: 'You’ve worked all day. You must be hungry.', uk: 'Ти працював увесь день. Ти, мабуть, голодний.' } },
    { title: 'Одна з можливостей', example: { en: 'The bug could be in the cache layer.', uk: 'Баг може бути в шарі кешу.' } },
    { title: 'Неможливо', example: { en: 'It can’t be Anna. She’s on holiday.', uk: 'Це не може бути Анна: вона у відпустці.' } },
    { title: 'Припущення про минуле', example: { en: 'I can’t find my keys. I might have left them at work.', uk: 'Не можу знайти ключі. Можливо, я залишив їх на роботі.' } },
  ],
  mistakes: [
    { wrong: 'He mustn’t be at home, his car is gone.', right: 'He can’t be at home, his car is gone.', why: 'Висновок «точно ні» — can’t. Mustn’t означає заборону.' },
    { wrong: 'She must have forget the meeting.', right: 'She must have forgotten the meeting.', why: 'Після have — третя форма: forgotten.' },
    { wrong: 'They might to be late.', right: 'They might be late.', why: 'Після модального дієслова — без to.' },
    { wrong: 'He must was tired.', right: 'He must have been tired.', why: 'Про минуле — must have + V3.' },
  ],
  comparison: {
    title: 'Шкала впевненості',
    text: 'Від «точно так» до «точно ні»: must → may / might / could → can’t.',
    examples: [
      { en: 'The server must be down.', uk: 'Сервер, напевно, впав. (майже впевнений)' },
      { en: 'The server might be down.', uk: 'Можливо, сервер впав. (не впевнений)' },
      { en: 'The server can’t be down, I’m using it now.', uk: 'Сервер не може лежати: я зараз ним користуюся. (впевнений, що ні)' },
    ],
  },
  cheatSheet: [
    { rule: 'must + V — майже напевно так.', example: 'You must be Tom. Nice to meet you.' },
    { rule: 'might / may / could + V — можливо.', example: 'It might rain later.' },
    { rule: 'can’t + V — майже напевно ні (не mustn’t).', example: 'He can’t be 40, he looks 25.' },
    { rule: 'Про минуле: modal + have + V3.', example: 'She must have missed the bus.' },
    { rule: 'Дія саме зараз: modal + be + V-ing.', example: 'They might be sleeping.' },
  ],
  sources: [
    { title: 'Modality: meanings and uses', url: 'https://dictionary.cambridge.org/grammar/british-grammar/modality-meanings-and-uses' },
    { title: 'Must', url: 'https://dictionary.cambridge.org/grammar/british-grammar/must' },
  ],
  exercises: [
    { id: 'mod2-1', type: 'choice', prompt: 'He’s been running for an hour. He ___ be exhausted.', options: ['must', 'can’t', 'mustn’t'], answer: 0, explanation: 'Логічний висновок «майже напевно так» — must.' },
    { id: 'mod2-2', type: 'choice', prompt: 'That ___ be Maria at the door. She’s in Spain.', options: ['must', 'might', 'can’t'], answer: 2, explanation: 'Неможливо — can’t.' },
    { id: 'mod2-3', type: 'choice', prompt: 'I’m not sure where Tom is. He ___ be in the kitchen.', options: ['might', 'must', 'can’t'], answer: 0, explanation: 'Невпевненість, одна з можливостей — might.' },
    { id: 'mod2-4', type: 'gap', prompt: 'The floor is wet. It must ___ (rain) last night.', answers: ['have rained'], explanation: 'Висновок про минуле: must have + V3.' },
    { id: 'mod2-5', type: 'gap', prompt: 'She didn’t reply. She can’t ___ (see) my message.', answers: ['have seen'], explanation: 'Неможливо в минулому: can’t have + V3.' },
    { id: 'mod2-6', type: 'choice', prompt: 'Listen! Someone ___ be playing the piano upstairs.', options: ['must', 'mustn’t', 'can'], answer: 0, explanation: 'Висновок про дію саме зараз: must be + V-ing.' },
    { id: 'mod2-7', type: 'transform', instruction: 'Перепиши з might have.', prompt: 'Perhaps I left my phone in the taxi.', answers: ['I might have left my phone in the taxi.', 'I may have left my phone in the taxi.', 'I could have left my phone in the taxi.'], explanation: 'Можливість у минулому: might have + V3.' },
    { id: 'mod2-8', type: 'order', tokens: ['you', 'must', 'be', 'the', 'new', 'developer'], answers: ['you must be the new developer'], translation: 'Ви, мабуть, новий розробник.', explanation: 'Впевнений висновок: must be.' },
  ],
}
