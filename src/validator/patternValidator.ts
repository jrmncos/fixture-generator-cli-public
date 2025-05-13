import {Pattern} from '../model/pattern'
import {LOCAL_SYMBOL, VISITOR_SYMBOL} from '../model/solverVariables'

export const totalBreakConstraint = (localBreaks: number, externalBreaks: number): boolean => {
  const totalBreaks = localBreaks + externalBreaks
  if (totalBreaks < 2) {
    return true
  }

  if (totalBreaks === 2) {
    return localBreaks === 1 && externalBreaks === 1
  }

  return false
}

export const initBreaksConstraint = (pattern: Pattern, idx: number, end: number): boolean => {
  const size = pattern.length
  const initBreak = idx > 1 ? pattern[0] !== pattern[1] : true
  const lastBreak = idx === end ? pattern[size - 2] !== pattern[size - 1] : true
  return initBreak && lastBreak
}

const breaks = (pattern: Pattern, locality: string): number => {
  return pattern.reduce((acum, actual, idx, pattern) => actual === locality && actual === pattern[idx - 1] ? acum + 1 : acum, 0)
}

export const localBreaks = (pattern: Pattern): number => {
  return breaks(pattern, LOCAL_SYMBOL)
}

export const externalBreaks = (pattern: Pattern): number => {
  return breaks(pattern, VISITOR_SYMBOL)
}

export const totalBreaks = (pattern: Pattern): number => {
  return localBreaks(pattern) + externalBreaks(pattern)
}
