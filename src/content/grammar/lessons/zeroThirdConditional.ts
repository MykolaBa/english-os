import type { GrammarLesson } from '../types'

export const zeroThirdConditional: GrammarLesson = {
  id: 'zero-and-third-conditional',
  title: 'Zero and Third Conditional',
  level: 'B1',
  category: 'conditionals',
  summary: 'Загальні істини та жаль про минуле: if + Present Simple і if + Past Perfect.',
  explanation: [
    'Zero Conditional описує те, що відбувається завжди за певної умови: закони природи, правила, звичні наслідки. В обох частинах — Present Simple, а if можна замінити на when.',
    'Third Conditional описує уявне минуле: умова не виконалася, тож і результату не було. Ним часто висловлюють жаль або критику.',
    'Будова: If + Past Perfect, would have + V3. У частині з if не вживаємо would.',
  ],
  simpleEnglish: 'Zero conditional: if + present, present — things that are always true. Third conditional: if + had done, would have done — an imagined past that did not happen.',
  forms: [
    { label: 'Zero Conditional', formula: 'If + Present Simple, Present Simple', examples: [
      { en: 'If you heat ice, it melts.', uk: 'Якщо нагріти лід, він тане.' },
      { en: 'If the build fails, the pipeline stops.', uk: 'Якщо збірка падає, пайплайн зупиняється.' },
    ] },
    { label: 'Third Conditional', formula: 'If + had + V3, would have + V3', examples: [
      { en: 'If I had left earlier, I would have caught the train.', uk: 'Якби я вийшов раніше, я встиг би на потяг.' },
      { en: 'We wouldn’t have lost the data if we had made a backup.', uk: 'Ми не втратили б дані, якби зробили резервну копію.' },
    ] },
  ],
  usage: [
    { title: 'Наукові факти й закони', example: { en: 'Water boils if you heat it to 100 degrees.', uk: 'Вода закипає, якщо нагріти її до 100 градусів.' } },
    { title: 'Правила й інструкції', example: { en: 'If you forget your password, click “Reset”.', uk: 'Якщо ти забув пароль, натисни «Скинути».' } },
    { title: 'Жаль про минуле', example: { en: 'If I had studied harder, I would have passed the exam.', uk: 'Якби я вчився старанніше, я склав би іспит.' } },
    { title: 'Критика', example: { en: 'If you had told me, I would have helped.', uk: 'Якби ти мені сказав, я б допоміг.' } },
  ],
  mistakes: [
    { wrong: 'If I would have known, I would have come.', right: 'If I had known, I would have come.', why: 'У частині з if — Past Perfect, без would.' },
    { wrong: 'If I had seen him, I would told him.', right: 'If I had seen him, I would have told him.', why: 'У результаті — would have + V3.' },
    { wrong: 'If you mix red and blue, you will get purple.', right: 'If you mix red and blue, you get purple.', why: 'Загальна істина — Zero Conditional, Present Simple в обох частинах. (Will теж трапляється, але це вже про конкретний випадок.)' },
    { wrong: 'If she had came, she would have enjoyed it.', right: 'If she had come, she would have enjoyed it.', why: 'Після had — третя форма: come.' },
  ],
  comparison: {
    title: 'Чотири типи разом',
    text: 'Zero — завжди правда. First — реальне майбутнє. Second — уявне теперішнє. Third — уявне минуле.',
    examples: [
      { en: 'If it rains, the grass gets wet.', uk: 'Коли йде дощ, трава мокра. (Zero)' },
      { en: 'If it rains tomorrow, we’ll stay in.', uk: 'Якщо завтра піде дощ, ми залишимося вдома. (First)' },
      { en: 'If it rained more, the garden would be greener.', uk: 'Якби дощ ішов частіше, сад був би зеленішим. (Second)' },
      { en: 'If it had rained, we would have stayed in.', uk: 'Якби пішов дощ, ми залишилися б удома. (Third)' },
    ],
  },
  cheatSheet: [
    { rule: 'Zero: If + Present, Present — те, що відбувається завжди.', example: 'If you press F5, the page reloads.' },
    { rule: 'У Zero if можна замінити на when.', example: 'When it’s cold, I take the bus.' },
    { rule: 'Third: If + had V3, would have V3 — уявне минуле.', example: 'If I had known, I would have called.' },
    { rule: 'Після if — ніколи would.', example: 'If you had asked… (not If you would have asked)' },
    { rule: 'Скорочення: I’d = I had (у частині з if) або I would (у результаті).', example: 'If I’d seen it, I’d have told you.' },
  ],
  sources: [
    { title: 'Conditionals: if', url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-if' },
    { title: 'Conditionals: other expressions (unless, as long as)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-other-expressions-unless-should-as-long-as' },
  ],
  exercises: [
    { id: 'cond03-1', type: 'gap', prompt: 'If you ___ (heat) water to 100°C, it boils.', answers: ['heat'], explanation: 'Загальна істина — Zero Conditional: Present Simple.' },
    { id: 'cond03-2', type: 'choice', prompt: 'If I ___ about the meeting, I would have come.', options: ['knew', 'had known', 'would know'], answer: 1, explanation: 'Third Conditional: if + Past Perfect.' },
    { id: 'cond03-3', type: 'gap', prompt: 'If we had tested the code, we ___ (not / have) so many bugs.', answers: ['would not have had', 'wouldn’t have had'], explanation: 'Результат у Third Conditional: wouldn’t have + V3.' },
    { id: 'cond03-4', type: 'choice', prompt: 'If you don’t water plants, they ___.', options: ['die', 'would die', 'had died'], answer: 0, explanation: 'Загальний факт — Present Simple.' },
    { id: 'cond03-5', type: 'gap', prompt: 'She would have got the job if she ___ (apply) on time.', answers: ['had applied'], explanation: 'Умова в минулому, що не виконалася: had applied.' },
    { id: 'cond03-6', type: 'choice', prompt: 'If he had taken the train, he ___ late.', options: ['wouldn’t be', 'wouldn’t have been', 'won’t be'], answer: 1, explanation: 'Уявний результат у минулому: wouldn’t have been.' },
    { id: 'cond03-7', type: 'transform', instruction: 'Перепиши як Third Conditional, починаючи з If.', prompt: 'I didn’t set an alarm, so I overslept.', answers: ['If I had set an alarm, I would not have overslept.', 'If I had set an alarm, I wouldn’t have overslept.'], explanation: 'Протилежне до того, що сталося: if + had V3, would have + V3.' },
    { id: 'cond03-8', type: 'order', tokens: ['if', 'you', 'press', 'this', 'key', 'the', 'app', 'closes'], answers: ['if you press this key the app closes', 'the app closes if you press this key'], translation: 'Якщо натиснути цю клавішу, застосунок закривається.', explanation: 'Zero Conditional: Present Simple в обох частинах.' },
  ],
}
