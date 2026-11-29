import type { GrammarLesson } from '../types'

export const reportedSpeech: GrammarLesson = {
  id: 'reported-speech',
  title: 'Reported Speech',
  level: 'B1',
  category: 'reportedSpeech',
  summary: 'Як переказати чужі слова: зсув часів, питання й прохання.',
  explanation: [
    'Непряма мова переказує чужі слова без лапок: She said (that) she was tired. Коли дієслово-вступ стоїть у минулому (said, told, asked), час у переказі зазвичай «зсувається» на крок назад.',
    'Present → Past, Past і Present Perfect → Past Perfect, will → would, can → could. Також змінюються займенники й слова часу й місця: today → that day, tomorrow → the next day, here → there.',
    'Якщо сказане досі правдиве, зсув часу не обов’язковий: He said he lives in Kyiv.',
    'Say — без особи (said that…), tell — завжди з особою (told me that…). Питання стають розповідними: порядок слів прямий, без do/does/did; загальні питання вводимо через if або whether.',
  ],
  simpleEnglish: 'When you report what someone said in the past, move the tense one step back, change pronouns and time words, and use normal word order in reported questions.',
  forms: [
    { label: 'Твердження', formula: 'said (that) / told + особа (that) + зсунутий час', examples: [
      { en: '“I’m busy.” → She said (that) she was busy.', uk: '«Я зайнята». → Вона сказала, що зайнята.' },
      { en: '“I’ll call you.” → He told me he would call me.', uk: '«Я тобі зателефоную». → Він сказав мені, що зателефонує.' },
    ] },
    { label: 'Питання', formula: 'asked + if/whether або питальне слово + прямий порядок слів', examples: [
      { en: '“Do you like Python?” → She asked if I liked Python.', uk: '«Тобі подобається Python?» → Вона запитала, чи подобається мені Python.' },
      { en: '“Where do you work?” → He asked where I worked.', uk: '«Де ти працюєш?» → Він запитав, де я працюю.' },
    ] },
    { label: 'Прохання й накази', formula: 'asked / told + особа + (not) to + V', examples: [
      { en: '“Please close the door.” → She asked me to close the door.', uk: '«Зачини, будь ласка, двері». → Вона попросила мене зачинити двері.' },
      { en: '“Don’t be late.” → He told us not to be late.', uk: '«Не запізнюйтеся». → Він сказав нам не запізнюватися.' },
    ] },
  ],
  usage: [
    { title: 'Переказати новину', example: { en: 'The manager said the release had been postponed.', uk: 'Менеджер сказав, що реліз відклали.' } },
    { title: 'Переказати питання на співбесіді', example: { en: 'They asked me why I wanted to change jobs.', uk: 'Мене запитали, чому я хочу змінити роботу.' } },
    { title: 'Передати прохання', example: { en: 'The client asked us to add dark mode.', uk: 'Клієнт попросив нас додати темну тему.' } },
    { title: 'Факт, який досі правдивий', example: { en: 'Our teacher said that the Earth goes round the Sun.', uk: 'Наш учитель сказав, що Земля обертається навколо Сонця.' } },
  ],
  mistakes: [
    { wrong: 'He said me that he was tired.', right: 'He told me that he was tired.', why: 'Say не вживається з особою без to. З особою — tell.' },
    { wrong: 'She asked me where did I live.', right: 'She asked me where I lived.', why: 'У непрямому питанні прямий порядок слів і без did.' },
    { wrong: 'He asked me do I want coffee.', right: 'He asked me if I wanted coffee.', why: 'Загальне питання вводимо через if/whether.' },
    { wrong: 'She told me don’t worry.', right: 'She told me not to worry.', why: 'Наказ у непрямій мові: told + особа + not to + V.' },
  ],
  comparison: {
    title: 'Таблиця зсуву часів',
    text: 'Що було в прямій мові → що стає в непрямій, коли дієслово-вступ у минулому.',
    examples: [
      { en: '“I work.” → He said he worked.', uk: 'Present Simple → Past Simple' },
      { en: '“I’m working.” → He said he was working.', uk: 'Present Continuous → Past Continuous' },
      { en: '“I’ve finished.” → He said he had finished.', uk: 'Present Perfect → Past Perfect' },
      { en: '“I finished.” → He said he had finished.', uk: 'Past Simple → Past Perfect (або без змін)' },
      { en: '“I can help.” → He said he could help.', uk: 'can → could, will → would' },
    ],
  },
  cheatSheet: [
    { rule: 'Після said / told час зсувається на крок назад.', example: '“I’m ready.” → She said she was ready.' },
    { rule: 'say (that)… / tell + особа (that)…', example: 'He said he was late. He told me he was late.' },
    { rule: 'Питання: asked + if / питальне слово + прямий порядок, без do/did.', example: 'She asked where I lived.' },
    { rule: 'Прохання й накази: asked / told + особа + (not) to V.', example: 'He told me not to touch it.' },
    { rule: 'Слова часу: today → that day, tomorrow → the next day, yesterday → the day before.', example: 'She said she would call the next day.' },
  ],
  sources: [
    { title: 'Reported speech', url: 'https://dictionary.cambridge.org/grammar/british-grammar/reported-speech' },
    { title: 'Reported speech: indirect speech', url: 'https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech' },
  ],
  exercises: [
    { id: 'rep-1', type: 'gap', prompt: '“I am tired.” → She said she ___ tired.', answers: ['was'], explanation: 'Present Simple → Past Simple: am → was.' },
    { id: 'rep-2', type: 'choice', prompt: 'He ___ me that the meeting was cancelled.', options: ['said', 'told', 'asked'], answer: 1, explanation: 'З особою (me) — told.' },
    { id: 'rep-3', type: 'gap', prompt: '“I will send the report.” → He said he ___ send the report.', answers: ['would'], explanation: 'Will → would.' },
    { id: 'rep-4', type: 'choice', prompt: '“Where do you live?” → She asked me where ___.', options: ['do I live', 'I lived', 'did I live'], answer: 1, explanation: 'Непряме питання: прямий порядок слів, час зсувається.' },
    { id: 'rep-5', type: 'choice', prompt: '“Do you speak German?” → They asked ___ I spoke German.', options: ['that', 'if', 'do'], answer: 1, explanation: 'Загальне питання вводимо через if/whether.' },
    { id: 'rep-6', type: 'gap', prompt: '“I have finished the task.” → He said he ___ the task.', answers: ['had finished'], explanation: 'Present Perfect → Past Perfect.' },
    { id: 'rep-7', type: 'transform', instruction: 'Передай наказ у непрямій мові, починаючи з She told me.', prompt: '“Don’t touch the cables.”', answers: ['She told me not to touch the cables.'], explanation: 'Наказ: told + особа + not to + V.' },
    { id: 'rep-8', type: 'transform', instruction: 'Передай у непрямій мові, починаючи з He said.', prompt: '“I can’t come to the party.”', answers: ['He said he couldn’t come to the party.', 'He said that he couldn’t come to the party.', 'He said he could not come to the party.', 'He said that he could not come to the party.'], explanation: 'Can’t → couldn’t, займенник залишається he.' },
  ],
}
