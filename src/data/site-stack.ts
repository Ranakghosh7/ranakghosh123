export type StackColumn = 'left' | 'right'

export interface SiteStackRow {
  label: string
  value: string
  column: StackColumn
  href?: string
}

export const siteStack: SiteStackRow[] = [
  { label: 'Frontend', value: 'Static site, TypeScript', column: 'left' },
  { label: 'Pipeline', value: 'GitHub Actions', column: 'left' },
  { label: 'Monitoring', value: 'Uptime check, public status', column: 'left' },
  { label: 'Container', value: 'Docker, nginx', column: 'right' },
  { label: 'Hosting', value: 'Cloud, behind a CDN', column: 'right' },
  { label: 'Source', value: 'Public on GitHub', column: 'right', href: 'https://github.com/Ranakghosh7' },
]
