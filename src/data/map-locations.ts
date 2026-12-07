export type PlaceCategory = 'current' | 'visited' | 'wishlist' | 'hometown'

export interface Place {
  name: string
  lat: number
  lng: number
  category: PlaceCategory
  description?: string
}

export interface MapLocationsData {
  currentLocation: Place
  places: Place[]
}

// Category descriptions for the legend/tooltip
export const categoryLabels: Record<PlaceCategory, string> = {
  current: 'Current Location',
  visited: 'Visited',
  wishlist: 'Want to Visit',
  hometown: 'Hometown',
}

export const mapLocations: MapLocationsData = {
  // Your current live location
  currentLocation: {
    name: 'Rome, Italy',
    lat: 41.9028,
    lng: 12.4964,
    category: 'current',
    description: 'Where I currently live',
  },
  // List of places
  places: [
    // Switzerland
    {
      name: 'Zurich, Switzerland',
      lat: 47.3769,
      lng: 8.5417,
      category: 'visited',
    },

    // Italy
    {
      name: 'Venice, Italy',
      lat: 45.4408,
      lng: 12.3155,
      category: 'visited',
    },
    {
      name: 'Florence, Italy',
      lat: 43.7696,
      lng: 11.2558,
      category: 'visited',
    },
    {
      name: 'Saturnia, Italy',
      lat: 42.6481,
      lng: 11.5126,
      category: 'visited',
    },
    {
      name: 'Campo Felice, Italy',
      lat: 42.2236,
      lng: 13.4358,
      category: 'visited',
    },
    {
      name: 'Campo Catino, Italy',
      lat: 41.8389,
      lng: 13.3328,
      category: 'visited',
    },
    {
      name: 'Oasi WWF Macchiagrande, Rome, Italy',
      lat: 41.8394,
      lng: 12.2036,
      category: 'visited',
    },
    {
      name: 'Salerno, Italy',
      lat: 40.6824,
      lng: 14.7681,
      category: 'visited',
    },
    {
      name: 'Amalfi, Italy',
      lat: 40.634,
      lng: 14.6027,
      category: 'visited',
    },
    {
      name: 'Positano, Italy',
      lat: 40.6281,
      lng: 14.485,
      category: 'visited',
    },
    {
      name: 'Rifugio La Vecchia, Italy',
      lat: 42.5019,
      lng: 13.0014,
      category: 'visited',
    },
    {
      name: 'Monte Flavio, Italy',
      lat: 42.1086,
      lng: 12.8286,
      category: 'visited',
    },
    {
      name: 'Lago Albano, Italy',
      lat: 41.7469,
      lng: 12.6681,
      category: 'visited',
    },
    {
      name: 'Lago del Salto, Italy',
      lat: 42.2564,
      lng: 13.0339,
      category: 'visited',
    },
    {
      name: 'Lago del Turano, Italy',
      lat: 42.2089,
      lng: 12.9686,
      category: 'visited',
    },
    {
      name: 'Lago di Bracciano, Italy',
      lat: 42.1214,
      lng: 12.2314,
      category: 'visited',
    },

    // India
    {
      name: 'New Delhi, India',
      lat: 28.6139,
      lng: 77.209,
      category: 'visited',
    },
    {
      name: 'Kolkata, India',
      lat: 22.5726,
      lng: 88.3639,
      category: 'visited',
    },
    {
      name: 'Chennai, India',
      lat: 13.0827,
      lng: 80.2707,
      category: 'visited',
    },
    {
      name: 'Bangalore, India',
      lat: 12.9716,
      lng: 77.5946,
      category: 'visited',
    },
    {
      name: 'Gangtok, India',
      lat: 27.3389,
      lng: 88.6065,
      category: 'visited',
    },
    {
      name: 'Guwahati, India',
      lat: 26.1445,
      lng: 91.7362,
      category: 'visited',
    },
    {
      name: 'Manali, India',
      lat: 32.2432,
      lng: 77.1892,
      category: 'visited',
    },
    {
      name: 'Hampta Pass, India',
      lat: 32.2636,
      lng: 77.3683,
      category: 'visited',
    },
    {
      name: 'Chandratal, India',
      lat: 32.4751,
      lng: 77.6171,
      category: 'visited',
    },
  ],
}

export default mapLocations
