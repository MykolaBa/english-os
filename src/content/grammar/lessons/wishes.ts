import type { GrammarLesson } from '../types'

export const wishes: GrammarLesson = {
  id: 'wish-and-if-only',
  title: 'I wish and If only',
  level: 'B2',
  category: 'conditionals',
  summary: 'Бажання змінити теперішнє й жаль про минуле: wish + Past Simple, wish + Past Perfect.',
  explanation: [
    'I wish та If only висловлюють бажання, щоб усе було інакше. If only звучить емоційніше, але граматика та сама.',
    'Про теперішнє: wish + Past Simple (з be — часто were). Ситуація зараз інша, і нам шкода.',
    'Про минуле: wish + Past Perfect — жаль про те, що вже сталося чи не сталося.',
    'Wish + would + V — роздратування поведінкою інших або бажання, щоб хтось щось змінив. Про себе так не кажуть.',
  ],
  simpleEnglish: 'Wish + past simple: you want the present to be different. Wish + past perfect: you regret the past. Wish + would: you want someone else to change their behaviour.',
  forms: [
    { label: 'Теперішнє', formula: 'wish / if only + Past Simple', examples: [
      { en: 'I wish I had more free time.', uk: 'Шкода, що в мене мало вільного часу. (Хотів би мати більше)' },
      { en: 'I wish I were taller.', uk: 'Хотів би я бути вищим.' },
    ] },
    { label: 'Минуле', formula: 'wish / if only + Past Perfect', examples: [
      { en: 'I wish I had studied harder at school.', uk: 'Шкода, що я не вчився старанніше в школі.' },
      { en: 'If only we hadn’t missed the flight!', uk: 'Якби ж ми не спізнилися на рейс!' },
    ] },
    { label: 'Чужа поведінка', formula: 'wish + підмет + would + V', examples: [
      { en: 'I wish you would stop interrupting me.', uk: 'Хотів би я, щоб ти перестав мене перебивати.' },
    ] },
  ],
  usage: [
    { title: 'Шкодуєш про теперішнє', example: { en: 'I wish I could speak French.', uk: 'Шкода, що я не вмію говорити французькою.' } },
    { title: 'Шкодуєш про минуле', example: { en: 'I wish I hadn’t said that.', uk: 'Шкода, що я це сказав.' } },
    { title: 'Сильний жаль', example: { en: 'If only I had saved the file!', uk: 'Якби ж я зберіг файл!' } },
    { title: 'Роздратування', example: { en: 'I wish it would stop raining.', uk: 'Хоч би вже перестав дощ.' } },
  ],
  mistakes: [
    { wrong: 'I wish I have a car.', right: 'I wish I had a car.', why: 'Бажання про теперішнє — Past Simple.' },
    { wrong: 'I wish I didn’t go to that party yesterday.', right: 'I wish I hadn’t gone to that party yesterday.', why: 'Жаль про минуле — Past Perfect.' },
    { wrong: 'I wish I would be rich.', right: 'I wish I were rich.', why: 'Wish + would не вживають про себе.' },
    { wrong: 'I wish you will call me.', right: 'I hope you will call me.', why: 'Реальне бажання на майбутнє — hope, а не wish.' },
  ],
  comparison: {
    title: 'Wish чи hope?',
    text: 'Hope — про те, що цілком може статися. Wish — про те, що нереально або вже не зміниш.',
    examples: [
      { en: 'I hope you pass the exam.', uk: 'Сподіваюся, ти складеш іспит. (реально)' },
      { en: 'I wish I had passed the exam.', uk: 'Шкода, що я не склав іспит. (уже не змінити)' },
    ],
  },
  cheatSheet: [
    { rule: 'wish + Past Simple — хочу, щоб теперішнє було іншим.', example: 'I wish I knew the answer.' },
    { rule: 'wish + Past Perfect — жаль про минуле.', example: 'I wish I had listened to you.' },
    { rule: 'wish + could — шкода, що не можу.', example: 'I wish I could come.' },
    { rule: 'wish + someone would — хочу, щоб хтось змінив поведінку.', example: 'I wish he would reply.' },
    { rule: 'Реальна надія на майбутнє — hope, не wish.', example: 'I hope it works.' },
  ],
  sources: [
    { title: 'Wish', url: 'https://dictionary.cambridge.org/grammar/british-grammar/wish' },
    { title: 'If only', url: 'https://dictionary.cambridge.org/grammar/british-grammar/if-only' },
  ],
  exercises: [
    { id: 'wish-1', type: 'gap', prompt: 'I wish I ___ (have) a bigger flat.', answers: ['had'], explanation: 'Бажання про теперішнє — Past Simple: had.' },
    { id: 'wish-2', type: 'choice', prompt: 'I wish I ___ to him yesterday. Now he’s angry.', options: ['didn’t shout', 'hadn’t shouted', 'wouldn’t shout'], answer: 1, explanation: 'Жаль про минуле — Past Perfect.' },
    { id: 'wish-3', type: 'choice', prompt: 'I wish you ___ leaving your dishes in the sink!', options: ['would stop', 'stopped', 'had stopped'], answer: 0, explanation: 'Роздратування поведінкою іншої людини: wish + would.' },
    { id: 'wish-4', type: 'gap', prompt: 'If only I ___ (can) speak Japanese!', answers: ['could'], explanation: 'Шкода, що не можу: could.' },
    { id: 'wish-5', type: 'choice', prompt: 'I ___ you have a great holiday!', options: ['wish', 'hope', 'would'], answer: 1, explanation: 'Реальне бажання на майбутнє — hope.' },
    { id: 'wish-6', type: 'gap', prompt: 'She wishes she ___ (not / buy) that expensive phone last month.', answers: ['had not bought', 'hadn’t bought'], explanation: 'Жаль про минулу дію: hadn’t bought.' },
    { id: 'wish-7', type: 'transform', instruction: 'Перепиши з I wish.', prompt: 'I’m sorry I don’t live near the office.', answers: ['I wish I lived near the office.'], explanation: 'Шкодуємо про теперішнє — wish + Past Simple.' },
    { id: 'wish-8', type: 'order', tokens: ['I', 'wish', 'I', 'had', 'saved', 'my', 'work'], answers: ['I wish I had saved my work'], translation: 'Шкода, що я не зберіг свою роботу.', explanation: 'Жаль про минуле: wish + had + V3.' },
  ],
}
