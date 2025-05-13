import {Command} from '@oclif/core'
import {
  DisplaySolverSolutionDescription,
  PatternGeneratorFlags,
} from '../commandDefinitions/displaySolverSolutionDefinitions'
import {parseSolverSolution} from '../solver/solverSolutionParser'
import {displayFixtureWithPatterns, displayFixture} from '../utils/fixtureDisplayer'
import {validateClusterConstraints, validateFixtureConstraints} from '../validator/fixtureValidator'

export class ValidateSolverSolutionCommand extends Command {
  static flags = PatternGeneratorFlags

  static description = DisplaySolverSolutionDescription

  async run(): Promise<void> {
    const { flags } = await this.parse(ValidateSolverSolutionCommand)
    const inputDirFlag = flags['solver-output-path']
    const displayFixtureFlag = flags['display-fixture']
    const displayFixutreWithPatternsFlag = flags['with-patterns']
    const patternsGeneratedFlag = flags['patterns-path']
    const clusters = flags.clusters
    const neos = flags.neos

    console.log(`Reading solver output from ${inputDirFlag} ...`)

    const solverSolution = parseSolverSolution(inputDirFlag, Boolean(clusters), neos)
    const isValidFixture = validateFixtureConstraints(solverSolution, patternsGeneratedFlag)
    const isValidFixtureCluster = clusters ? validateClusterConstraints(solverSolution, clusters) : true
    const isValidSolution = isValidFixture && isValidFixtureCluster

    if (isValidSolution) {
      console.log('The solution generated is valid')
      if (displayFixutreWithPatternsFlag) {
        displayFixtureWithPatterns(solverSolution)
      } else if (displayFixtureFlag) {
        displayFixture(solverSolution)
      }
    } else {
      console.log('The solution generated is not valid')
    }
  }
}
