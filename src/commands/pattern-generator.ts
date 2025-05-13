import {Command} from '@oclif/core'
import {
  PatternGeneratorCommandDescription,
  PatternGeneratorFlags, PatternGeneratorParameters,
} from '../commandDefinitions/patternGeneratorDefinitions'
import {generatePatterns} from '../solver/patternGeneratorSolver'
import {writeBreaksByPattern, writeLocalitiesByPattern, writePatternsToFile} from '../utils/writer'

export class PatternGeneratorCommand extends Command {
  static flags = PatternGeneratorFlags

  static description = PatternGeneratorCommandDescription

  async run(): Promise<void> {
    const parameters = await this.extractParametersFromFlags()
    const patterns = generatePatterns(parameters.teams)

    writePatternsToFile(patterns, parameters.outputDirectory, parameters.teams)
    writeLocalitiesByPattern(patterns, parameters.outputDirectory, parameters.teams)
    writeBreaksByPattern(patterns, parameters.outputDirectory, parameters.teams)
    console.log(parameters)
  }

  async extractParametersFromFlags(): Promise<PatternGeneratorParameters> {
    const { flags } = await this.parse(PatternGeneratorCommand)
    const outDir = flags['out-dir']
    const teams = flags.teams

    return {
      teams: teams,
      outputDirectory: outDir
    }
  }
}
