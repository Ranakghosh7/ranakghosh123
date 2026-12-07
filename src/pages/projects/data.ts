import type { ProjectData } from '@/types'

export const projectData: ProjectData = [
  {
    title: 'Machine Learning & Research',
    projects: [
      { text: 'CloudClimateML', description: 'making machine learning more accessible', icon: 'i-ri-cloud-line', href: 'https://github.com/Ranakghosh7/AWS-ClimateML' },
      { text: 'Bias-Aware Feedback', description: 'keeping AI-generated feedback fair and ethical', icon: 'i-ri-scales-3-line', href: 'https://github.com/Ranakghosh7/BiasAwareFeedback' },
      { text: 'Bengal Volatility Modeling', description: 'predicting 2026 elections in West Bengal', icon: 'i-ri-line-chart-line', href: 'https://github.com/Ranakghosh7/Bengal-Volatility-Modeling' },
      { text: 'Rainfall Prediction Classifier', description: 'rainfall classification in Python', icon: 'i-ri-rainy-line', href: 'https://github.com/Ranakghosh7/Rainfall_Prediction_Classifier' },
      { text: 'k-means Clustering', description: 'clustering in Python', icon: 'i-ri-bubble-chart-line', href: 'https://github.com/Ranakghosh7/kmeans-clustering' },
    ],
  },
  {
    title: 'Web & Tools',
    projects: [
      { text: 'ranak.dev', description: 'this personal website, built with Astro', icon: 'i-ri-home-line', href: '/' },
      { text: 'Epidemic-Sim.jl', description: 'epidemic simulation in Julia', icon: 'i-ri-virus-line', href: 'https://github.com/Ranakghosh7/Epidemic-Sim.jl' },
      { text: 'Edge Detector', description: 'edge detection in MATLAB', icon: 'i-ri-focus-3-line', href: 'https://github.com/Ranakghosh7/Edge_Detector' },
    ],
  },
  {
    title: 'Cloud & Kubernetes (forks)',
    projects: [
      { text: 'OnFly-Image-Optimization', description: 'image optimization service (fork)', icon: 'i-ri-image-ai-line', href: 'https://github.com/Ranakghosh7/OnFly-Image-Optimization' },
      { text: 'Polaris', description: 'validating Kubernetes best practices (fork)', icon: 'i-lucide-server-cog', href: 'https://github.com/Ranakghosh7/polaris' },
      { text: 'CodeCarbon', description: 'tracking compute emissions (fork)', icon: 'i-ri-leaf-line', href: 'https://github.com/Ranakghosh7/codecarbon' },
    ],
  },
]
