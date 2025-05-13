import {flags} from '@oclif/core/lib/parser'

export const SolutionBreaksDescription = 'Evaluate the objective function value'

enum SolutionBreaksFlagNames {
    SolverOutputPath = 'solver-output-path',
    BreaksByPatternDirectory = 'breaks-path'
}

export const SolutionBreaksFlags = {
  [SolutionBreaksFlagNames.SolverOutputPath]: flags.string({
    char: 'i',
    env: 'SOLVER_OUTPUT_PATH',
    default: 'default-file.txt',
    description: 'The path for the solver solution file',
  }),
  [SolutionBreaksFlagNames.BreaksByPatternDirectory]: flags.string({
    char: 'p',
    env: 'BREAKS_PATH_FILE',
    default: 'default-file.txt',
    description: 'The path for the file breaksByPatterns',
  })
}
