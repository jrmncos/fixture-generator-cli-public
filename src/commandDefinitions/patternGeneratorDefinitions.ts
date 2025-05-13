import {flags} from '@oclif/core/lib/parser'

export const PatternGeneratorCommandDescription = 'generate patterns into file'

enum PatternGeneratorFlagNames {
  Teams = 'teams',
  OutputDirectory = 'out-dir'
}

export const PatternGeneratorFlags = {
  [PatternGeneratorFlagNames.Teams]: flags.integer({
    char: 'd',
    env: 'TEAMS',
    description: 'The number of teams participating in the fixture',
    required: true
  }),
  [PatternGeneratorFlagNames.OutputDirectory]: flags.string({
    char: 'o',
    env: 'FIXTURE_OUTPUT_DIR',
    default: './',
    description: 'The output directory for patterns generated',
  })
}

export type PatternGeneratorParameters = {
  teams: number,
  outputDirectory: string
}
