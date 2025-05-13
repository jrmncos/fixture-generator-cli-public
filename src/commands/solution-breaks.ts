import {Command} from '@oclif/core'
import {
  SolutionBreaksFlags,
  SolutionBreaksDescription
} from '../commandDefinitions/solutionBreaksDefinitions'
import {FORMAT, parseSolverSolution} from '../solver/solverSolutionParser'
import {readFileSync} from 'node:fs'

export class SolutionBreaksCommand extends Command {
    static flags = SolutionBreaksFlags

    static description = SolutionBreaksDescription

    async run(): Promise<void> {
      const { flags } = await this.parse(SolutionBreaksCommand)
      const inputDirFlag = flags['solver-output-path']
      const breaksDirFlag = flags['breaks-path']

      const solverSolution = parseSolverSolution(inputDirFlag)
      const patternsByBreakRaw = readFileSync(breaksDirFlag, FORMAT)

      const lines = patternsByBreakRaw.split('\n')

      const breaks: number[] = []

      for (const line of lines) {
        const breaksOfPattern = line.split(',')[1]
        Boolean(breaksOfPattern) && breaksOfPattern !== undefined && breaks.push(Number(breaksOfPattern))
      }

      const patterns = solverSolution.selectedPatterns.map(pattern => Number(pattern))

      const objectiveValue = patterns.map(p => breaks[p - 1]).reduce((acc, current) => acc + current, 0)

      console.log('Objective value: ' + objectiveValue)
    }
}
