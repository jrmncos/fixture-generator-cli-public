export type FixtureDate = {
  localTeam: string,
  visitorTeam: string,
  date: string
}

export type TeamPattern = {
  team: string,
  pattern: string
}

export type PatternSelected = string

export type Locality = {
  team: string,
  date: string
}

export type VisitorCluster = {
  team: string,
  cluster: string
  matches: string
}

export type LocalCluster = {
  team: string,
  cluster: string,
  matches: string
}

export type Fixture = {
  dates: FixtureDate[],
  selectedPatterns: PatternSelected[],
  teamPatterns: TeamPattern[],
  localities: Locality[]
}

export type Cluster = {
  localClusters: LocalCluster[],
  visitorClusters: VisitorCluster[]
}

export type FixtureCluster = Fixture & Cluster

export type SolverSolution = Fixture | FixtureCluster
