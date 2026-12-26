export const branches = [
  {
    name: 'Navotas',
    slug: 'navotas',
    city: 'Navotas',
    street: 'Lapu-Lapu Avenue',
    alwaysOpen: true,
    address: 'Lapu-Lapu Avenue, Navotas, Metro Manila',
    details: 'Open 24/7 for dine-in and takeout.',
    coordinates: '14.6493759,120.9571901',
    mapTitle: 'Jofrez Food House on Lapu-Lapu Avenue in Navotas',
    reference: 'https://maps.app.goo.gl/AfrksZRPifSxKrTd9',
    referenceLabel: 'View on Maps',
  },
  {
    name: 'Langaray',
    slug: 'langaray',
    city: 'Caloocan',
    street: 'FoodHub Langaray, Langaray Street, Brgy. 14',
    address: 'FoodHub Langaray, Langaray Street, Brgy. 14, South Caloocan',
    details: 'Beside Haro Haro, across from Felicity Salon. Look for the round green Jofrez sign.',
    // Street View position facing the entrance, not a separate business listing.
    coordinates: '14.6510332,120.9651842',
    mapTitle: 'Langaray Street facing the FoodHub entrance in Caloocan',
    reference: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=HNG39kV74L7TXjQRJBlhog&heading=117&pitch=4&fov=45',
    referenceLabel: 'Street View',
  },
]

export function directionsUrl(branch) {
  return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(branch.coordinates)
}
