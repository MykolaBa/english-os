import type { ReadingText } from '../types'

export const whatIsAnApi: ReadingText = {
  id: 'what-is-an-api',
  title: 'What is an API?',
  level: 'B1',
  topic: 'it',
  summary: 'Просте пояснення API через аналогію з рестораном: запит, відповідь, документація, ключі.',
  paragraphs: [
    'API stands for Application Programming Interface. It sounds complicated, but the idea is simple: an API is a set of rules that lets one program ask another program for data or for an action.',
    'Think of a restaurant. You don’t go into the kitchen and cook your own meal. Instead, you look at the menu and tell the waiter what you want. The waiter takes your order to the kitchen and brings back your food. In this picture, the menu is the documentation, the waiter is the API, and the kitchen is the server that does the real work.',
    'When a weather app shows tomorrow’s forecast, it sends a request to a weather service’s API and gets a response, usually in a format called JSON. Many APIs also require a key, a kind of password that identifies who is making the request and limits how many requests they can send.',
  ],
  glossary: [
    { term: 'stand for', form: 'stands for', translation: 'означати (про абревіатуру)', partOfSpeech: 'phrasal verb' },
    { term: 'complicated', translation: 'складний', partOfSpeech: 'adjective' },
    { term: 'a set of rules', translation: 'набір правил', partOfSpeech: 'phrase' },
    { term: 'take an order', form: 'takes your order', translation: 'приймати замовлення', partOfSpeech: 'phrase' },
    { term: 'documentation', translation: 'документація', partOfSpeech: 'noun' },
    { term: 'forecast', translation: 'прогноз', partOfSpeech: 'noun' },
    { term: 'request', translation: 'запит', partOfSpeech: 'noun' },
    { term: 'response', translation: 'відповідь', partOfSpeech: 'noun' },
    { term: 'identify', form: 'identifies', translation: 'ідентифікувати, визначати, хто це', partOfSpeech: 'verb' },
  ],
  questions: [
    { id: 'what-is-an-api:q1', type: 'choice', prompt: 'What does an API let programs do?', options: ['Design websites', 'Ask another program for data or an action', 'Store passwords', 'Run faster'], answer: 1, explanation: '«…lets one program ask another program for data or for an action.»' },
    { id: 'what-is-an-api:q2', type: 'choice', prompt: 'In the restaurant example, what is the API?', options: ['The menu', 'The kitchen', 'The waiter', 'The customer'], answer: 2, explanation: '«The waiter is the API.»' },
    { id: 'what-is-an-api:q3', type: 'choice', prompt: 'What does the menu represent?', options: ['The documentation', 'The server', 'The key', 'The response'], answer: 0, explanation: '«The menu is the documentation.»' },
    { id: 'what-is-an-api:q4', type: 'choice', prompt: 'What is an API key used for?', options: ['To make the response shorter', 'To translate the data', 'To identify who sends requests and limit them', 'To open the kitchen'], answer: 2, explanation: 'Ключ показує, хто робить запит, і обмежує кількість запитів.' },
  ],
}
