import type { GrammarLesson } from '../types'

export const usedTo: GrammarLesson = {
  id: 'used-to',
  title: 'used to, be used to, get used to',
  level: 'B1',
  category: 'tenses',
  summary: 'Минулі звички й те, до чого ти звик або звикаєш.',
  explanation: [
    'Used to + V (інфінітив) говорить про минулі звички чи стани, яких тепер уже немає: «раніше я курив». Ця конструкція буває лише в минулому.',
    'Be used to + V-ing або іменник означає «бути звиклим до чогось»: це вже не дивно й не важко.',
    'Get used to + V-ing або іменник описує процес: «звикати, призвичаюватися». Обидві конструкції вживаються в будь-якому часі.',
  ],
  simpleEnglish: 'Used to + verb: something you did regularly in the past but don’t do now. Be used to + -ing: something is normal for you. Get used to + -ing: something is becoming normal for you.',
  forms: [
    { label: 'Минула звичка', formula: 'used to + V;  didn’t use to + V;  Did … use to + V?', examples: [
      { en: 'I used to play the guitar.', uk: 'Раніше я грав на гітарі.' },
      { en: 'We didn’t use to have code reviews.', uk: 'Раніше в нас не було код-рев’ю.' },
      { en: 'Did you use to live in Kyiv?', uk: 'Ти раніше жив у Києві?' },
    ] },
    { label: 'Звичний стан', formula: 'be used to + V-ing / іменник', examples: [
      { en: 'I’m used to working remotely.', uk: 'Я звик працювати віддалено.' },
    ] },
    { label: 'Процес звикання', formula: 'get used to + V-ing / іменник', examples: [
      { en: 'You’ll soon get used to the new IDE.', uk: 'Ти швидко звикнеш до нового IDE.' },
    ] },
  ],
  usage: [
    { title: 'Що було раніше, а тепер ні', example: { en: 'She used to work in a bank, but now she’s a designer.', uk: 'Раніше вона працювала в банку, а тепер вона дизайнерка.' } },
    { title: 'Колишній стан', example: { en: 'There used to be a cinema on this street.', uk: 'Колись на цій вулиці був кінотеатр.' } },
    { title: 'Це вже звично', example: { en: 'He’s used to getting up early.', uk: 'Він звик рано вставати.' } },
    { title: 'Звикання до нового', example: { en: 'I’m getting used to driving on the left.', uk: 'Я звикаю їздити лівою стороною.' } },
  ],
  mistakes: [
    { wrong: 'I am used to work late.', right: 'I am used to working late.', why: 'Після be used to — V-ing (to тут прийменник).' },
    { wrong: 'I use to drink coffee every day.', right: 'I drink coffee every day.', why: 'Used to — лише про минуле. Про теперішню звичку — Present Simple.' },
    { wrong: 'Did you used to play football?', right: 'Did you use to play football?', why: 'Після did — use без -d.' },
    { wrong: 'I can’t get used to wake up at 6.', right: 'I can’t get used to waking up at 6.', why: 'Після get used to — V-ing.' },
  ],
  comparison: {
    title: 'Used to чи would?',
    text: 'Would теж може описувати минулі повторювані дії, але не стани. Used to підходить для обох.',
    examples: [
      { en: 'When I was a child, we would go to the sea every summer.', uk: 'Коли я був дитиною, ми щоліта їздили на море. (дія — можна would)' },
      { en: 'I used to have long hair.', uk: 'Колись у мене було довге волосся. (стан — тільки used to)' },
    ],
  },
  cheatSheet: [
    { rule: 'used to + V — минула звичка чи стан, якого вже немає.', example: 'I used to live in Lviv.' },
    { rule: 'Питання й заперечення: did / didn’t use to (без -d).', example: 'Did you use to play chess?' },
    { rule: 'be used to + V-ing — звиклий до чогось.', example: 'I’m used to working at night.' },
    { rule: 'get used to + V-ing — звикати.', example: 'You’ll get used to it.' },
    { rule: 'Теперішня звичка — Present Simple, не used to.', example: 'I usually walk to work.' },
  ],
  sources: [
    { title: 'Used to', url: 'https://dictionary.cambridge.org/grammar/british-grammar/used-to' },
    { title: 'Used to and be used to', url: 'https://dictionary.cambridge.org/grammar/british-grammar/word-choice-used-to-and-be-used-to' },
  ],
  exercises: [
    { id: 'used-1', type: 'gap', prompt: 'I ___ (play) football every weekend, but now I don’t have time.', answers: ['used to play'], explanation: 'Минула звичка, якої вже немає: used to + V.' },
    { id: 'used-2', type: 'choice', prompt: 'She is used to ___ in a noisy office.', options: ['work', 'working', 'worked'], answer: 1, explanation: 'Be used to + V-ing.' },
    { id: 'used-3', type: 'choice', prompt: 'Did you ___ have a beard?', options: ['used to', 'use to', 'using to'], answer: 1, explanation: 'Після did — use to без -d.' },
    { id: 'used-4', type: 'choice', prompt: 'Don’t worry, you’ll soon get used to ___ up early.', options: ['get', 'getting', 'got'], answer: 1, explanation: 'Після get used to — V-ing: getting.' },
    { id: 'used-5', type: 'choice', prompt: 'There ___ a park here before they built the mall.', options: ['used to be', 'was used to be', 'is used to'], answer: 0, explanation: 'Колишній стан: there used to be.' },
    { id: 'used-6', type: 'gap', prompt: 'It took me a month to get used to ___ (speak) English at work.', answers: ['speaking'], explanation: 'Після get used to — V-ing.' },
    { id: 'used-7', type: 'choice', prompt: 'We ___ have stand-ups, but now we meet every morning.', options: ['didn’t use to', 'don’t use to', 'weren’t used to'], answer: 0, explanation: 'Заперечення минулої звички: didn’t use to.' },
    { id: 'used-8', type: 'transform', instruction: 'Перепиши з used to.', prompt: 'When I was younger, I smoked. Now I don’t.', answers: ['I used to smoke.', 'I used to smoke when I was younger.', 'When I was younger, I used to smoke.'], explanation: 'Звичка в минулому, якої вже немає: used to + V.' },
  ],
}
