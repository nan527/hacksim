export interface City {
  name: string
  lat: number
  lng: number
}

export const cities: City[] = [
  { name: 'Beijing', lat: 39.9, lng: 116.4 },
  { name: 'Shanghai', lat: 31.2, lng: 121.5 },
  { name: 'Tokyo', lat: 35.7, lng: 139.7 },
  { name: 'Seoul', lat: 37.6, lng: 127.0 },
  { name: 'Mumbai', lat: 19.1, lng: 72.9 },
  { name: 'Dubai', lat: 25.3, lng: 55.3 },
  { name: 'London', lat: 51.5, lng: -0.1 },
  { name: 'Paris', lat: 48.9, lng: 2.3 },
  { name: 'Berlin', lat: 52.5, lng: 13.4 },
  { name: 'Moscow', lat: 55.8, lng: 37.6 },
  { name: 'New York', lat: 40.7, lng: -74.0 },
  { name: 'San Francisco', lat: 37.8, lng: -122.4 },
  { name: 'Los Angeles', lat: 34.1, lng: -118.2 },
  { name: 'Chicago', lat: 41.9, lng: -87.6 },
  { name: 'Sao Paulo', lat: -23.6, lng: -46.6 },
  { name: 'Sydney', lat: -33.9, lng: 151.2 },
  { name: 'Singapore', lat: 1.4, lng: 103.8 },
  { name: 'Cairo', lat: 30.0, lng: 31.2 },
  { name: 'Lagos', lat: 6.5, lng: 3.4 },
  { name: 'Toronto', lat: 43.7, lng: -79.4 },
]

export function latLngToVector3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const y = radius * Math.cos(phi)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  return [x, y, z]
}
