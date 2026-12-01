export const TEST_CASE_LIMITS = {
  titleMaxLength: 500,
  objectiveMaxLength: 3_000,
  preconditions: {
    maxCount: 30,
    maxLength: 1_500,
  },
  steps: {
    minCount: 1,
    maxCount: 60,
    actionMaxLength: 2_000,
    expectedResultMaxLength: 2_000,
  },
  sourceIds: {
    minCount: 1,
    maxCount: 20,
    maxLength: 160,
  },
} as const;
