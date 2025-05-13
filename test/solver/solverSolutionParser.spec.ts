import {FORMAT, parseSolverSolution} from '../../src/solver/solverSolutionParser'
import * as fs from 'node:fs'
import * as Path from 'node:path'

const fsSpy = jest.spyOn(fs, 'readFileSync')

describe('solverSolutionParser', () => {
  let inputDir

  it('should read solver output', () => {
    inputDir = Path.join(__dirname, '../resources/fixtureWithSolverInfo.txt')
    parseSolverSolution(inputDir, false)
    expect(fsSpy).toBeCalledWith(inputDir, FORMAT)
  })
})
