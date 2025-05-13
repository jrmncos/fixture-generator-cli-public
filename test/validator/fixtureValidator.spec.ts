import {parseSolverSolution} from '../../src/solver/solverSolutionParser'
import {
  hasRepeatedPatterns,
  hasRepeatedTeamPatterns, totalMatches, uniqueMatchByDate, uniqueMatches,
  validateAssignedPatterns,
} from '../../src/validator/fixtureValidator'
import * as Path from 'node:path'

const teams = 20

describe('fixtureValidator', () => {
  const inputDir = Path.join(__dirname, '../resources/fixtureWith20Teams.txt')
  const parsedSolution = parseSolverSolution(inputDir, false)

  describe('when there are 20 teams in the fixture', () => {
    // subto cant_patrons_igual_cant_equipos:
    it('should has 20 patterns selected', () => {
      expect(parsedSolution.selectedPatterns.length).toEqual(teams)
    })
    // subto cant_patrones_igual_cant_equipos:
    it('selected patterns should not be repeated', () => {
      expect(hasRepeatedPatterns(parsedSolution.selectedPatterns)).toEqual(false)
    })
    // subto patron_asignado_equipo:
    it('patterns assigned to teams should not be repeated', () => {
      expect(hasRepeatedTeamPatterns(parsedSolution.teamPatterns)).toEqual(false)
    })
    // subto patron_asignado_valido:
    it('patterns assigned to team should be a selected pattern', () => {
      expect(validateAssignedPatterns(parsedSolution.teamPatterns, parsedSolution.selectedPatterns)).toEqual(true)
    })
    // subto fixture:
    it('should generate a fixture with 190 matches', () => {
      expect(totalMatches(parsedSolution.dates, teams)).toEqual(true)
    })
    // subto fixture:
    it('each team should play one time by another team', () => {
      expect(uniqueMatches(parsedSolution.dates)).toEqual(true)
    })
    // subto un_partido_por_fecha:
    it('each team should play one time by date', () => {
      expect(uniqueMatchByDate(parsedSolution.dates)).toEqual(true)
    })
  })
})
