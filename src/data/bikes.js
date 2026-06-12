/**
 * bikes.js — Real bike data for the BikeRent application.
 *
 * Images are imported from local assets so no external URLs are needed.
 * All prices are in Indian Rupees (₹).
 */

import duke390 from '../assets/bikes/duke390.jpg'
import ns200   from '../assets/bikes/ns200.jpg'
import ns400   from '../assets/bikes/ns400.jpg'

export const bikes = [
  {
    id: 1,
    name: 'KTM Duke 390',
    brand: 'KTM',
    category: 'Sports',
    price: 1800,           // ₹ per day

    // Full bike specifications
    engine:       '398.63 cc',
    power:        '46 PS',
    torque:       '39 Nm',
    transmission: '6-Speed Manual',
    fuelType:     'Petrol',
    mileage:      '28 kmpl',
    topSpeed:     '167 km/h',

    image:     duke390,
    available: true,
    rating:    4.8,
    description:
      'The KTM Duke 390 is a high-performance street motorcycle known for its aggressive styling, lightweight chassis, advanced electronics, quick acceleration, and sporty riding experience.',
  },
  {
    id: 2,
    name: 'Bajaj Pulsar NS200',
    brand: 'Bajaj',
    category: 'Naked Sports',
    price: 1200,           // ₹ per day

    engine:       '199.5 cc',
    power:        '24.5 PS',
    torque:       '18.74 Nm',
    transmission: '6-Speed Manual',
    fuelType:     'Petrol',
    mileage:      '35 kmpl',
    topSpeed:     '136 km/h',

    image:     ns200,
    available: true,
    rating:    4.5,
    description:
      'The Bajaj Pulsar NS200 is a sporty street bike featuring sharp styling, perimeter frame construction, strong performance, excellent handling, and comfortable everyday usability.',
  },
  {
    id: 3,
    name: 'Bajaj Pulsar NS400Z',
    brand: 'Bajaj',
    category: 'Sports',
    price: 1600,           // ₹ per day

    engine:       '373 cc',
    power:        '40 PS',
    torque:       '35 Nm',
    transmission: '6-Speed Manual',
    fuelType:     'Petrol',
    mileage:      '30 kmpl',
    topSpeed:     '154 km/h',

    image:     ns400,
    available: true,
    rating:    4.7,
    description:
      'The Bajaj Pulsar NS400Z is the flagship Pulsar model offering powerful performance, modern electronics, aggressive styling, and premium riding dynamics suitable for both city and highway rides.',
  },
]

// Categories derived from actual bike data
export const categories = ['All', 'Sports', 'Naked Sports']
