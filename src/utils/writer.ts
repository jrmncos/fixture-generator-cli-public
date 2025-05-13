import {Pattern} from '../model/pattern'
import {createWriteStream } from 'node:fs'
import {totalBreaks} from '../validator/patternValidator'

export const writePatternsToFile = (patterns: Pattern[], outputDir: string, teams: number): void => {
  const fileName = `${outputDir}/patterns${teams}.txt`
  const stream = createWriteStream(fileName)

  for (const pattern of patterns) {
    stream.write(`${pattern}\n`)
  }

  stream.on('finish', () => {
    console.log(`Patterns wrote into: ${fileName}`)
  })
  stream.end()
}

export type LocalityByPattern = {
  pattern: number,
  date: number,
  locality: string
}

export const writeLocalitiesByPattern = (patterns: Pattern[], outputDir: string, teams: number): void => {
  const fileName = `${outputDir}/localitiesByPattern${teams}.txt`
  const stream = createWriteStream(fileName)
  const localities: LocalityByPattern[] = []

  let numberOfPattern = 1
  for (const pattern of patterns) {
    let date = 1
    for (const locality of pattern) {
      localities.push({pattern: numberOfPattern, date, locality })
      date += 1
    }

    numberOfPattern += 1
  }

  for (const locality of localities) {
    stream.write(`${locality.pattern},${locality.date},${locality.locality}\n`)
  }

  stream.on('finish', () => {
    console.log(`Patterns wrote into: ${fileName}`)
  })
  stream.end()
}

export const writeBreaksByPattern = (patterns: Pattern[], outputDir: string, teams: number): void => {
  const fileName = `${outputDir}/breaksByPattern${teams}.txt`
  const stream = createWriteStream(fileName)

  let numberOfPattern = 1
  for (const pattern of patterns) {
    const breaks = totalBreaks(pattern)
    stream.write(`${numberOfPattern},${breaks}\n`)
    numberOfPattern += 1
  }

  stream.on('finish', () => {
    console.log(`Patterns wrote into: ${fileName}`)
  })
  stream.end()
}
