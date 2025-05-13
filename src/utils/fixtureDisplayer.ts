import {Fixture} from '../model/model'
import {TEAMS} from '../model/solverVariables'

export const displayFixture = (solverSolution: Fixture): void => {
  const teams = TEAMS
  const fixtureSortedByDate = solverSolution.dates.sort((match1, match2) => Number(match1.date) > Number(match2.date) ? 1 : -1)

  let actualDate = 0
  fixtureSortedByDate.forEach(match => {
    const date = Number(match.date)
    if (actualDate !== date) {
      console.log(`Fecha: ${date} ------------------------------`)
      actualDate = date
    }

    const localTeam = teams[Number(match.localTeam) - 1]
    const visitorTeam = teams[Number(match.visitorTeam) - 1]
    console.log(`${localTeam} - ${visitorTeam}`)
  })
}

export const displayFixtureWithPatterns = (solverSolution: Fixture): void => {
  const teams = 20
  const fixtureSortedByDate = solverSolution.dates.sort((match1, match2) => Number(match1.date) > Number(match2.date) ? 1 : -1)

  const fixture = [...Array(teams).keys()].map(e => e + 1).map(() =>{return {fixture: [...Array(teams - 1)]}})

  let actualDate = 0
  fixtureSortedByDate.forEach(match => {
    const date = Number(match.date)
    if (actualDate !== date) {
      actualDate = date
    }

    fixture[Number(match.localTeam) - 1]['fixture'][date - 1] = "(L)" + String(match.visitorTeam)
    fixture[Number(match.visitorTeam) - 1]['fixture'][date - 1] = "(V)" + String(match.localTeam)
  })

  let team = 1
  let totalBreaks = 0
  fixture.map(e => e.fixture).forEach(pattern => {
    const breakOfPattern = breaks(pattern)
    totalBreaks = totalBreaks + breakOfPattern
    console.log(`${team} | ${pattern} | ${breakOfPattern}`)
    team = team + 1
  })
  console.log(`Total breaks: ${totalBreaks}`)
}

const breaks = (pattern: string[]): number => {
  let breaks = 0
  for (let i = 0; i < pattern.length - 1 ; i++) {
    const isLocal = pattern[i].includes("L");
    const nextIsLocal = pattern[i+1].includes("L");
    if(isLocal === nextIsLocal) {
      breaks = breaks + 1
    }
  }
  return breaks
}
