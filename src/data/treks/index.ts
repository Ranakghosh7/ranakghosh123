export interface Trek {
  name: string
  date?: string // ISO date, e.g. '2025-08-14', or just the month ('2026-01') if the day isn't known
  gpx?: string // file name inside src/data/treks/gpx/
  location?: [number, number] // approximate start point, used to place treks without a GPX on the map
  distanceKm?: number // overrides the value computed from the GPX
  elevationGainM?: number // overrides the value computed from the GPX
  maxElevationM?: number // overrides the value computed from the GPX
  region?: string
  duration?: string // e.g. '3h 30m'
  description?: string
  post?: string // optional link to a blog post/note about the trek
}

// Processed trek passed to the map (built from the GPX at build time)
export interface TrekRoute {
  name: string
  date?: string
  distanceKm?: number
  elevationGainM?: number
  maxElevationM?: number // highest point reached, if the GPX has elevation data
  region?: string
  duration?: string
  description?: string
  post?: string
  hasTrack: boolean // false when the route is only an approximate start point (no GPX)
  coords: [number, number][]
}

// Totals across all treks, shown below the map. Each total is only present when
// at least one trek has that value.
export interface TrekStats {
  count: number
  totalDistanceKm?: number
  totalElevationGainM?: number
  highestPointM?: number
}

// To add a trek: drop the GPX export into src/data/treks/gpx/ named
// `<yyyy-mm-dd>-<trek-name>.gpx` and add an entry here (oldest first).
// Without a GPX, set `location` and/or the numbers by hand instead.
export const treks: Trek[] = [
  {
    name: 'Campo Felice',
    region: 'Rocca di Cambio, L\'Aquila, Abruzzo, Italy',
    location: [42.2, 13.45], // approx
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
  {
    name: 'Campocatino',
    region: 'Lazio, Italy',
    location: [41.8389, 13.3328],
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
  {
    name: 'Rifugio La Vecchia',
    region: 'Lazio, Italy',
    location: [42.5019, 13.0014],
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
  {
    name: 'Monte Flavio',
    region: 'Lazio, Italy',
    location: [42.1086, 12.8286],
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
  {
    name: 'Tivoli',
    region: 'Tivoli, Lazio, Italy',
    location: [41.9631, 12.7967], // approx
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
  {
    name: 'Frascati Trek',
    region: 'Frascati, Castelli Romani, Lazio, Italy',
    location: [41.8092, 12.6783], // approx
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
  {
    name: 'Hampta Pass',
    region: 'Himachal Pradesh, India',
    location: [32.2636, 77.3683],
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
  {
    name: 'Chandratal',
    region: 'Spiti Valley, Himachal Pradesh, India',
    location: [32.4757, 77.6153], // approx
    // TODO: add date, distanceKm, elevationGainM and maxElevationM
  },
]

export default treks
