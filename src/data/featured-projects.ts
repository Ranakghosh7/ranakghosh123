export interface FeaturedProject {
  name: string
  description: string
  url?: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'CloudClimateML',
    description: 'Making machine learning more accessible to the people who need it.',
  },
  {
    name: 'Bias-Aware Feedback',
    description: 'Research on keeping AI-generated feedback fair and ethical.',
  },
]
