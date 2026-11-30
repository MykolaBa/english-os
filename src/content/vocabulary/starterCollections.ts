/**
 * Starter collections: small metadata, kept apart from the word list so the app can show
 * and order collections without loading 2000 words. See starterWords.ts for the words.
 * v2: 2000 words in 24 topic collections (v1 had 105 in 8).
 */

export const STARTER_VOCABULARY_VERSION = 2

export interface StarterCollection {
  slug: string
  name: string
  description: string
  icon: string
}

export const STARTER_COLLECTIONS: StarterCollection[] = [
  { slug: 'everyday', name: 'Everyday English', description: 'Words for daily life and small talk', icon: 'coffee' },
  { slug: 'common-verbs', name: 'Common Verbs', description: 'High-frequency verbs worth knowing well', icon: 'zap' },
  { slug: 'phrasal-verbs', name: 'Phrasal Verbs', description: 'Verb + particle combinations natives use constantly', icon: 'shuffle' },
  { slug: 'collocations', name: 'Collocations', description: 'Words that go together: make an effort, take part, pay attention', icon: 'puzzle' },
  { slug: 'linking', name: 'Linking Words', description: 'However, although, as a result: connect your ideas', icon: 'link' },
  { slug: 'adjectives', name: 'Describing Things', description: 'Everyday adjectives for size, quality and impressions', icon: 'palette' },
  { slug: 'people', name: 'People & Relationships', description: 'Family, friends, character and appearance', icon: 'users' },
  { slug: 'feelings', name: 'Feelings & Opinions', description: 'Emotions and how to say what you think', icon: 'smile' },
  { slug: 'home', name: 'Home & Housework', description: 'Rooms, furniture, chores and renting', icon: 'house' },
  { slug: 'food', name: 'Food & Cooking', description: 'Meals, tastes, cooking and restaurants', icon: 'utensils' },
  { slug: 'health', name: 'Health & Body', description: 'Symptoms, the doctor, fitness and wellbeing', icon: 'heart-pulse' },
  { slug: 'shopping', name: 'Shopping & Money', description: 'Prices, payments, returns and personal finance', icon: 'shopping-cart' },
  { slug: 'city', name: 'Town & Transport', description: 'Getting around, directions and city life', icon: 'bus' },
  { slug: 'travel', name: 'Travel', description: 'Airports, hotels and getting around', icon: 'plane' },
  { slug: 'nature', name: 'Nature & Weather', description: 'Weather, landscapes and the environment', icon: 'leaf' },
  { slug: 'education', name: 'Study & Learning', description: 'Courses, exams and learning a language', icon: 'graduation-cap' },
  { slug: 'media', name: 'Media & Internet', description: 'News, social media, films and messaging', icon: 'newspaper' },
  { slug: 'work', name: 'Professional Communication', description: 'Emails, meetings and teamwork', icon: 'briefcase' },
  { slug: 'interviews', name: 'Job Interviews', description: 'Talking about yourself and your experience', icon: 'user-check' },
  { slug: 'it', name: 'IT & Programming', description: 'Words from code reviews, standups and docs', icon: 'code' },
  { slug: 'business', name: 'Business', description: 'Companies, money, markets and deals', icon: 'trending-up' },
  { slug: 'ideas', name: 'Ideas & Arguments', description: 'Words for discussing, explaining and giving reasons', icon: 'lightbulb' },
  { slug: 'society', name: 'Society', description: 'Government, law, community and social issues', icon: 'landmark' },
  { slug: 'idioms', name: 'Idioms', description: 'Expressions whose meaning isn’t literal', icon: 'sparkles' },
  { slug: 'difficult', name: 'Difficult Words', description: 'Words you want to give extra attention', icon: 'flame' },
  { slug: 'mistakes', name: 'My Mistakes', description: 'Words you got wrong in reviews and quizzes', icon: 'circle-alert' },
]
