import type { ReadingText } from '../types'

export const myNeighbourhood: ReadingText = {
  id: 'my-neighbourhood',
  title: 'My new neighbourhood',
  level: 'A2',
  topic: 'everyday',
  summary: 'Дівчина переїхала в новий район і розповідає, що там є і чого бракує.',
  paragraphs: [
    'Two months ago I moved to a new neighbourhood on the other side of the city. My flat is on the third floor of an old building, and from the kitchen window I can see a small park.',
    'There are a lot of useful places near my home. There’s a supermarket on the corner, a pharmacy next to it and a bakery that opens at seven in the morning. The bus stop is just a two-minute walk away, so getting to work is easy.',
    'The only problem is the noise. The street is quite busy, and on Friday nights people sit outside the bar opposite my building until late. But my neighbours are friendly, and last weekend the woman next door brought me a cake. I think I’m going to like it here.',
  ],
  glossary: [
    { term: 'neighbourhood', translation: 'район, околиця', partOfSpeech: 'noun' },
    { term: 'floor', translation: 'поверх', partOfSpeech: 'noun' },
    { term: 'on the corner', translation: 'на розі', partOfSpeech: 'phrase' },
    { term: 'pharmacy', translation: 'аптека', partOfSpeech: 'noun' },
    { term: 'next to', translation: 'поруч із', partOfSpeech: 'preposition' },
    { term: 'a two-minute walk away', translation: 'за дві хвилини пішки', partOfSpeech: 'phrase' },
    { term: 'busy', translation: 'жвавий, людний (про вулицю)', partOfSpeech: 'adjective' },
    { term: 'opposite', translation: 'навпроти', partOfSpeech: 'preposition' },
    { term: 'next door', translation: 'по сусідству, у сусідній квартирі', partOfSpeech: 'phrase' },
  ],
  questions: [
    { id: 'my-neighbourhood:q1', type: 'choice', prompt: 'What can she see from the kitchen window?', options: ['A supermarket', 'A small park', 'A bus stop', 'The river'], answer: 1, explanation: '«From the kitchen window I can see a small park.»' },
    { id: 'my-neighbourhood:q2', type: 'choice', prompt: 'Why is getting to work easy?', options: ['She works from home.', 'Her office is next door.', 'The bus stop is very close.', 'She has a car.'], answer: 2, explanation: '«The bus stop is just a two-minute walk away.»' },
    { id: 'my-neighbourhood:q3', type: 'choice', prompt: 'What is the only problem?', options: ['The noise', 'The rent', 'The neighbours', 'The shops'], answer: 0, explanation: '«The only problem is the noise.»' },
    { id: 'my-neighbourhood:q4', type: 'choice', prompt: 'What did the woman next door do?', options: ['She complained about the noise.', 'She brought a cake.', 'She invited her to the bar.', 'She helped her move.'], answer: 1, explanation: '«The woman next door brought me a cake.»' },
  ],
}
