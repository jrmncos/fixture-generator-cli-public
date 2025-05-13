import {Pattern} from '../../src/model/pattern'
import {
  externalBreaks,
  initBreaksConstraint,
  localBreaks,
  totalBreakConstraint,
} from '../../src/validator/patternValidator'
import {generatePatterns} from '../../src/solver/patternGeneratorSolver'

describe('patternGeneratorSolver', () => {
  let patterns: Pattern[]

  beforeAll(() => {
    patterns = generatePatterns(20)
  })

  it('should generate 146 patterns', () => {
    expect(patterns.length).toEqual(146)
  })

  it('each pattern should has at most 2 breaks', () => {
    for (const pattern of patterns) {
      const lBreaks = localBreaks(pattern)
      const eBreaks = externalBreaks(pattern)
      expect(lBreaks + eBreaks).toBeLessThanOrEqual(2)
      expect(totalBreakConstraint(lBreaks, eBreaks)).toBe(true)
    }
  })

  it('breaks doesnt appear in the first or last dates', () => {
    for (const pattern of patterns) {
      expect(initBreaksConstraint(pattern, 20, 20)).toEqual(true)
    }
  })
})
