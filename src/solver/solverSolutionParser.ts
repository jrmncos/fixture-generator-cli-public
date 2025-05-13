import {
  Fixture, FixtureCluster,
  FixtureDate,
  LocalCluster,
  Locality,
  PatternSelected,
  SolverSolution,
  TeamPattern,
  VisitorCluster,
} from '../model/model'
import {readFileSync} from 'node:fs'
import {SolverVariable} from '../model/solverVariables'

const LINES_SEPARATOR = '\n'

const SOLVER_VARIABLE_SEPARATOR = '#'

export const FORMAT = 'utf-8'

export const parseSolverSolution = (inputDir: string, cluster = false, neos = false): SolverSolution => {
  const solverSolution = readFileSync(inputDir, FORMAT)

  const fixtureDates: FixtureDate[] = []
  const teamPatterns: TeamPattern[] = []
  const selectedPatterns: PatternSelected[] = []
  const localities: Locality[] = []
  const localClusters: LocalCluster[] = []
  const visitorClusters: VisitorCluster[] = []

  const lines = solverSolution.split(LINES_SEPARATOR)
  const firstVariableIdx = lines.findIndex(line => line.includes(SOLVER_VARIABLE_SEPARATOR))

  for (const line of lines
    .slice(firstVariableIdx)) {
    const lineWithEquals = neos ? line.replace(' ', ' = ') : line
    // Skip variables with 0
    if (neos && lineWithEquals.split(/\s+/)[2] === '0' && !(lineWithEquals.startsWith('VC') || lineWithEquals.startsWith('LC'))) {
      continue
    }

    const fullVariable = lineWithEquals.split(/\s+/)[0]
    const matches = lineWithEquals.split(/\s+/)[2]
    const solverVar = fullVariable.split(SOLVER_VARIABLE_SEPARATOR)
    const varName = solverVar[0] as SolverVariable
    switch (varName) {
      case SolverVariable.P:
        selectedPatterns.push(solverVar[1] as PatternSelected)
        break
      case SolverVariable.X:
        teamPatterns.push({ team: solverVar[1], pattern: solverVar[2]} as TeamPattern)
        break
      case SolverVariable.F:
        fixtureDates.push({ localTeam: solverVar[1], visitorTeam: solverVar[2], date: solverVar[3] } as FixtureDate)
        break
      case SolverVariable.L:
        localities.push({ team: solverVar[1], date: solverVar[2] } as Locality)
        break
      case SolverVariable.LC:
        localClusters.push({team: solverVar[1], cluster: solverVar[2], matches})
        break
      case SolverVariable.VC:
        visitorClusters.push({team: solverVar[1], cluster: solverVar[2], matches})
        break
    }
  }

  const fixture: Fixture = {
    dates: fixtureDates,
    selectedPatterns,
    teamPatterns,
    localities
  }

  return cluster ? { ...fixture, localClusters, visitorClusters } as FixtureCluster : fixture
}
