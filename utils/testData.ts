/**
 * Expected values pulled from the assignment spec (dreams-total.html summary).
 * Keep this as the single source of truth so tests don't hardcode numbers
 * inline — if the dataset changes, update only this file.
 */
export const EXPECTED_STATS = {
  goodDreams: 6,
  badDreams: 4,
  totalDreams: 10,
  recurringDreams: 2,
};

export const EXPECTED_RECURRING_DREAM_NAMES = [
  'Flying over mountains',
  'Lost in maze',
];

export const VALID_DREAM_TYPES = ['Good', 'Bad'];
