export type VisualizationType =
  | 'RiverFlow'
  | 'CompoundGrowth'
  | 'LeverageFulcrum'
  | 'WeatherChaos'
  | 'HerdBehavior'
  | 'Placeholder'

export type LandmarkType =
  | 'bank'
  | 'river'
  | 'farm'
  | 'forest'
  | 'crane'
  | 'tree'
  | 'cityhall'
  | 'storm'
  | 'herd'

export interface KeyTerm {
  term: string
  definition: string
}

export interface Concept {
  id: number
  slug: string
  title: string
  subtitle: string
  color: string
  bgGradient: string
  description: string
  kidDescription: string
  learningObjectives: string[]
  keyTerms: KeyTerm[]
  didYouKnow: string
  keyTakeaways: string[]
  visualization: VisualizationType
  fieldObservation: string
  landmark: LandmarkType
  landmarkPosition: [number, number, number]
}
