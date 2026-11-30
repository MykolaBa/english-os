import { cancelledFlight } from './texts/cancelledFlight'
import { codeReview } from './texts/codeReview'
import { firstWeek } from './texts/firstWeek'
import { givingFeedback } from './texts/givingFeedback'
import { howAWebsiteLoads } from './texts/howAWebsiteLoads'
import { lookingForAFlat } from './texts/lookingForAFlat'
import { myNeighbourhood } from './texts/myNeighbourhood'
import { saturdayMorning } from './texts/saturdayMorning'
import { statusUpdate } from './texts/statusUpdate'
import { webAccessibility } from './texts/webAccessibility'
import { whatIsAnApi } from './texts/whatIsAnApi'
import { workingFromHome } from './texts/workingFromHome'
import type { ReadingText } from './types'

/** Texts from easiest to hardest. New text: add the file, then list it here. */
export const READING_TEXTS: readonly ReadingText[] = [
  saturdayMorning,
  myNeighbourhood,
  workingFromHome,
  firstWeek,
  lookingForAFlat,
  cancelledFlight,
  statusUpdate,
  howAWebsiteLoads,
  whatIsAnApi,
  givingFeedback,
  codeReview,
  webAccessibility,
]

const BY_ID = new Map(READING_TEXTS.map((text) => [text.id, text]))

export const getReadingText = (id: string): ReadingText | undefined => BY_ID.get(id)

export type { GlossaryItem, ReadingText, ReadingTopic } from './types'
export { READING_TOPICS } from './types'
