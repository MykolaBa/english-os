import type { ReadingText } from '../types'

export const cancelledFlight: ReadingText = {
  id: 'cancelled-flight',
  title: 'When your flight is cancelled',
  level: 'B1',
  topic: 'everyday',
  summary: 'Що робити, якщо рейс скасували: як діяти в аеропорту і які права має пасажир.',
  paragraphs: [
    'You’ve checked in, your bags have gone, and then the board shows the word nobody wants to see: CANCELLED. It’s stressful, but if you know what to do, you can usually get home without losing too much time or money.',
    'First, don’t join the long queue at the desk straight away. Open the airline’s app or call their helpline while you wait — you’ll often be rebooked faster that way. Ask to be put on the next available flight, even if it’s with another airline.',
    'Second, keep every receipt. If you have to wait for hours, many airlines must provide meals, and if the next flight is the following day, they should pay for a hotel room. In some countries you may also be entitled to compensation, depending on the distance and the reason for the cancellation. Bad weather usually doesn’t count, but technical problems often do.',
  ],
  glossary: [
    { term: 'check in', form: 'checked in', translation: 'зареєструватися на рейс', partOfSpeech: 'phrasal verb' },
    { term: 'queue', translation: 'черга', partOfSpeech: 'noun' },
    { term: 'straight away', translation: 'одразу ж', partOfSpeech: 'adverb' },
    { term: 'helpline', translation: 'гаряча лінія, служба підтримки', partOfSpeech: 'noun' },
    { term: 'rebook', form: 'rebooked', translation: 'переоформити бронювання', partOfSpeech: 'verb' },
    { term: 'receipt', translation: 'чек, квитанція', partOfSpeech: 'noun' },
    { term: 'provide', translation: 'надавати, забезпечувати', partOfSpeech: 'verb' },
    { term: 'be entitled to', translation: 'мати право на', partOfSpeech: 'phrase' },
    { term: 'compensation', translation: 'компенсація', partOfSpeech: 'noun' },
  ],
  questions: [
    { id: 'cancelled-flight:q1', type: 'choice', prompt: 'What does the text suggest doing first?', options: ['Join the queue at the desk', 'Use the app or call the helpline', 'Book a hotel', 'Go home'], answer: 1, explanation: '«Open the airline’s app or call their helpline while you wait.»' },
    { id: 'cancelled-flight:q2', type: 'choice', prompt: 'Which flight should you ask for?', options: ['Only one with the same airline', 'The cheapest one', 'The next available one, even with another airline', 'One the next week'], answer: 2, explanation: '«…the next available flight, even if it’s with another airline.»' },
    { id: 'cancelled-flight:q3', type: 'choice', prompt: 'Why should you keep every receipt?', options: ['To show your friends', 'Airlines may have to pay for meals and hotels', 'For tax reasons', 'To get a discount next time'], answer: 1, explanation: 'Авіакомпанія часто мусить оплатити їжу й готель — чеки це підтверджують.' },
    { id: 'cancelled-flight:q4', type: 'choice', prompt: 'Which reason usually does NOT give you compensation?', options: ['Technical problems', 'Bad weather', 'A missing crew', 'Overbooking'], answer: 1, explanation: '«Bad weather usually doesn’t count.»' },
  ],
}
