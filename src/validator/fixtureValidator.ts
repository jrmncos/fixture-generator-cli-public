import _ = require('lodash')
import {
  FixtureDate,
  PatternSelected,
  TeamPattern,
  SolverSolution,
  FixtureCluster,
  VisitorCluster,
  LocalCluster, Fixture,
} from '../model/model'
import {readFileSync} from 'node:fs'
import {FORMAT} from '../solver/solverSolutionParser'

const hasRepeatedElements = <T>(elements: T[]): boolean => {
  const set = new Set(elements)
  return set.size !== elements.length
}

export const hasRepeatedPatterns = (patterns: PatternSelected[]): boolean => {
  return hasRepeatedElements<PatternSelected>(patterns)
}

export const hasRepeatedTeamPatterns = (teamPatterns: TeamPattern[]): boolean => {
  const teams = teamPatterns.map(teamPatterns => teamPatterns.team)
  const patterns = teamPatterns.map(teamPatterns => teamPatterns.pattern)

  return hasRepeatedElements<string>(teams) || hasRepeatedElements<string>(patterns)
}

export const validateAssignedPatterns = (teamPatterns: TeamPattern[], patternsSelected: PatternSelected[]): boolean => {
  const patterns = teamPatterns.map(teamPatterns => teamPatterns.pattern) // Verifica que X_i_j tenga correlacion con P_j
  return patterns.some(pattern => patternsSelected.includes(pattern))
}

export const fixtureComplianceWithPatterns = (solverSolution: Fixture, patternDir: string): boolean => {
  const LINES_SEPARATOR = '\n'
  const patternsFile = readFileSync(patternDir, FORMAT)
  const lines = patternsFile.split(LINES_SEPARATOR)

  const patterns: number[][] = []

  for (const line of lines) {
    patterns.push(line.split(',').map(e => Number(e)))
  }

  const teamPatterns = solverSolution.teamPatterns
    .map(teamPattern => {
      return {team: teamPattern.team, pattern: patterns[Number(teamPattern.pattern) - 1]}
    })
    .sort((teamPattern1, teamPattern2) => Number(teamPattern1.team) > Number(teamPattern2.team) ? 1 : -1)

  const validateFixture = solverSolution.dates.filter(match => {
    const localTeam = Number(match.localTeam) - 1
    const visitorTeam = Number(match.visitorTeam) - 1
    const date = Number(match.date) - 1
    const p1 = teamPatterns[localTeam].pattern[date] === 1 // Local should play as local in the pattern assigned
    const p2 = teamPatterns[visitorTeam].pattern[date] === 0 // Same as above
    return p1 && p2
  })

  return validateFixture.length === solverSolution.dates.length
}

export const totalMatches = (fixtureDates: FixtureDate[], teams: number): boolean => {
  const totalMatches = (teams - 1) * (teams / 2)
  return fixtureDates.length === totalMatches
}

export const uniqueMatches = (fixtureDates: FixtureDate[]): boolean => {
  type Match = {
    local: string,
    visitor: string
  }
  const goingMatches = fixtureDates.map(fixtureDate => {
    return {
      local: fixtureDate.localTeam,
      visitor: fixtureDate.visitorTeam
    } as Match
  })

  const awayMatches =
    fixtureDates.map(fixtureDate => {
      return {
        local: fixtureDate.visitorTeam,
        visitor: fixtureDate.localTeam
      } as Match
    })

  return !(hasRepeatedElements<Match>([...goingMatches, ...awayMatches]))
}

export const uniqueMatchByDate = (fixtureDates: FixtureDate[]): boolean => {
  type Match = {
    team: string,
    date: string
  }

  const localDates = fixtureDates.map(fixtureDate => {
    return {
      team: fixtureDate.localTeam,
      date: fixtureDate.date
    } as Match
  })

  const visitorDate = fixtureDates.map(fixtureDate => {
    return {
      team: fixtureDate.visitorTeam,
      date: fixtureDate.date
    } as Match
  })

  return !(hasRepeatedElements<Match>([...visitorDate, ...localDates]))
}

export const validateFixtureConstraints = (solverSolution: SolverSolution, patternsGeneratedDir: string): boolean => {
  const teams = solverSolution.teamPatterns.length
  const patternsSelected = solverSolution.selectedPatterns.length === teams
  const repeatedPatterns = hasRepeatedPatterns(solverSolution.selectedPatterns)
  const repeatedTeamPatterns = hasRepeatedTeamPatterns(solverSolution.teamPatterns)
  const assignedPatterns = validateAssignedPatterns(solverSolution.teamPatterns, solverSolution.selectedPatterns)
  const complianceWithPatterns = fixtureComplianceWithPatterns(solverSolution, patternsGeneratedDir)

  return complianceWithPatterns && patternsSelected && !repeatedPatterns && !repeatedTeamPatterns && assignedPatterns &&
  totalMatches(solverSolution.dates, teams) && uniqueMatches(solverSolution.dates) && uniqueMatchByDate(solverSolution.dates)
}

export const validateClusterConstraints = (solverSolution: SolverSolution, clustersAsString: string): boolean => {
  const clusters = parseClusters(clustersAsString)

  const {visitorClusters, localClusters} = solverSolution as FixtureCluster

  const sameSize = visitorClusters.length === localClusters.length

  const zip = _.zip(visitorClusters, localClusters)

  let acc = true
  for (const cluster of zip) {
    const visitorCluster = cluster[0] as VisitorCluster
    const localCluster = cluster[1] as LocalCluster
    const clusterNumber = Number(visitorCluster.cluster)

    const VC = visitorCluster === undefined ? 0 : Math.round(Number(visitorCluster.matches))
    const LC = localCluster === undefined ? 0 : Math.round(Number(localCluster.matches))

    const datesAsVisitorInCluster = solverSolution.dates.filter(e => {
      const vTeam =  Number(e.visitorTeam)
      const lTeam = Number(e.localTeam)

      return vTeam ===  Number(visitorCluster.team)  && clusters[clusterNumber - 1].includes(lTeam)
    })

    const datesAsLocalInCluster = solverSolution.dates.filter(e => {
      const vTeam =  Number(e.visitorTeam)
      const lTeam = Number(e.localTeam)
      return lTeam ===  Number(localCluster.team)  && clusters[clusterNumber - 1].includes(vTeam)
    })

    const datesConstraint = (datesAsVisitorInCluster.length === VC) && (datesAsLocalInCluster.length === LC)

    const clusteringFairness = (VC - LC <= 1 && LC - VC <= 1)

    acc = acc && datesConstraint && clusteringFairness

    if (!datesConstraint || !clusteringFairness) {
      throw new Error(
        `Cluster constraint failed for team ${visitorCluster.team} in cluster ${clusterNumber}:
    - VC = ${VC}, LC = ${LC}
    - Matches as visitor in cluster: ${datesAsVisitorInCluster.length}
    - Matches as local in cluster: ${datesAsLocalInCluster.length}
    - Dates constraint OK: ${datesConstraint}
    - Clustering fairness OK: ${clusteringFairness}`
      )
    }
  }

  return sameSize && acc
}

function parseClusters(clustersAsString: string): number[][] {
  const counts = clustersAsString.split(',').map(element => Number(element))

  const clusters: number[][] = []
  let current = 1

  for (const size of counts) {
    const cluster = Array.from({ length: size }, (_, i) => current + i)
    clusters.push(cluster)
    current += size
  }

  return clusters
}
