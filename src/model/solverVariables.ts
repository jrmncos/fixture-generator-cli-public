export enum SolverVariable {
  P = 'P',
  X = 'X',
  F = 'F',
  L = 'L',
  VC = 'VC',
  LC = 'LC'
}

export const TEAMS = [
  'Boca Juniors',
  'River Plate',
  'Racing Club',
  'Independiente',
  'San Lorenzo',
  'Huracán',
  'Vélez Sarsfield',
  'CA Lanús',
  'Argentinos Juniors',
  'Godoy Cruz',
  'Belgrano',
  'Talleres de Córdoba',
  'San Martín de San Juan',
  'San Martín de Tucumán',
  'Atlético Tucumán',
  'Estudiantes',
  'Gimnasia de La Plata',
  'Defensa y Justicia',
  'Banfield',
  'Aldosivi',
  'Tigre',
  'Rosario Central',
  'Newell\'s Old Boys',
  'Colón de Santa Fe',
  'Unión de Santa Fe',
  'Patronato de Paraná'
]

export const LOCAL_SYMBOL = '0'

export const VISITOR_SYMBOL = '1'

export const createCluster16 = (): Map<string, string[]> => {
  const cluster = new Map<string, string[]>()
  cluster.set('1', TEAMS.slice(0, 7))
  cluster.set('2', TEAMS.slice(7, 13))
  cluster.set('3', TEAMS.slice(13, 16))
  return cluster
}
