import {PartialPattern, Pattern} from '../model/pattern'
import {initBreaksConstraint, totalBreakConstraint} from '../validator/patternValidator'

type SolverParameters = {
  localBreaks: number,
  externalBreaks: number,
  idx: number,
  end: number
  pattern: PartialPattern
}

const initParameter: SolverParameters = {
  localBreaks: 0,
  externalBreaks: 0,
  idx: 0,
  end: 0,
  pattern: []
}

export const generatePatterns = (teams: number): Pattern[] => {
  const patterns: Pattern[] = []
  generateFrom({...initParameter, end: teams - 1 }, patterns)
  return patterns
}

const generateFrom = ({localBreaks, externalBreaks, idx, end, pattern}: SolverParameters, patterns: Pattern[]): void => {
  const hasBreak = finishWithBreak(pattern, idx)
  if (hasBreak) {
    if (pattern[idx - 1] === '0') {
      localBreaks += 1
    } else {
      externalBreaks += 1
    }
  }

  if (totalBreakConstraint(localBreaks, externalBreaks) && initBreaksConstraint(pattern, idx, end)) {
    if (idx === end) {
      patterns.push(pattern)
    } else {
      generateFrom({
        localBreaks,
        externalBreaks,
        idx: idx + 1,
        end,
        pattern: [...pattern, '0']
      }, patterns)
      generateFrom({
        localBreaks,
        externalBreaks,
        idx: idx + 1,
        end,
        pattern: [...pattern, '1']
      }, patterns)
    }
  }
}

const finishWithBreak = (partialPattern: PartialPattern, idx: number): boolean => {
  return idx > 2 ? partialPattern[idx - 2] === partialPattern[idx - 1] : false
}
