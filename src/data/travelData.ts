export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  category: 'Islands' | 'Coastal' | 'Mountains' | 'Culture';
  tagline: string;
  description: string;
  rating: number;
  reviews: number;
  tempC: number;
  weather: string;
  bestTime: string;
  flightDuration: string;
  priceFrom: number;
  heroImage: string;
  cardImage: string;
  gallery: string[];
  mapCoords: { x: number; y: number }; // percentage on world map
  highlights: string[];
  hotels: { name: string; style: string; price: number; rating: number }[];
  flights: { airline: string; route: string; duration: string; price: number }[];
  activities: { title: string; duration: string; price: number }[];
  packages: { title: string; days: number; includes: string; price: number }[];
}

export interface Trip {
  id: string;
  title: string;
  destinationId: string;
  dateRange: string;
  travelers: number;
  image: string;
  status: 'Upcoming' | 'Planning' | 'Completed';
  progress: number;
  itinerary: { day: number; title: string; note: string }[];
}

export interface AmbientTrack {
  id: string;
  title: string;
  artist: string;
  durationSec: number;
  cover: string;
  preset: 'ocean' | 'aegean' | 'alpine';
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Cyclades, Aegean Sea',
    category: 'Islands',
    tagline: 'White towns, blue domes and magical sunsets.',
    description:
      'Perched high atop volcanic caldera cliffs, Santorini blends sunlit whitewashed villages, cobalt domes, bougainvillea alleys, and golden Aegean horizons.',
    rating: 4.8,
    reviews: 2840,
    tempC: 27,
    weather: 'Sunny',
    bestTime: 'May – October',
    flightDuration: '3h 25m',
    priceFrom: 890,
    heroImage: '/images/santorini-hero.jpg',
    cardImage: '/images/santorini-card.jpg',
    gallery: [
      '/images/santorini-card.jpg',
      '/images/amalfi.jpg',
      '/images/bali.jpg',
    ],
    mapCoords: { x: 56.5, y: 47.0 },
    highlights: [
      'Sunset sail around the volcanic caldera',
      'Cliffside walk from Fira to Oia',
      'Volcanic vineyard wine tasting',
      'Black & red sand cove swims',
    ],
    hotels: [
      { name: 'Canaves Cliff Suites', style: 'Cave Villa', price: 420, rating: 4.9 },
      { name: 'Azure Dome Retreat', style: 'Boutique Terrace', price: 290, rating: 4.8 },
      { name: 'Aegean Horizon House', style: 'Seaside Minimal', price: 215, rating: 4.7 },
    ],
    flights: [
      { airline: 'Aegean Air', route: 'LHR → JTR', duration: '3h 55m', price: 245 },
      { airline: 'Sky Express', route: 'ATH → JTR', duration: '0h 45m', price: 78 },
      { airline: 'Coastal Wings', route: 'FCO → JTR', duration: '2h 15m', price: 162 },
    ],
    activities: [
      { title: 'Golden Hour Catamaran Cruise', duration: '5 hrs', price: 135 },
      { title: 'Oia Watercolor Painting Walk', duration: '2.5 hrs', price: 68 },
      { title: 'Caldera Vineyard Dinner', duration: '3 hrs', price: 112 },
    ],
    packages: [
      { title: 'Aegean Classic Escape', days: 6, includes: 'Flights + Cave Suite + Sail', price: 1490 },
      { title: 'Cyclades Island Hopper', days: 9, includes: 'Santorini, Paros & Naxos', price: 2180 },
    ],
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Campania, Tyrrhenian Sea',
    category: 'Coastal',
    tagline: 'Pastel cliffside villas and lemon-scented breezes.',
    description:
      'Dramatic cliffs spill down toward cerulean coves along southern Italy’s most storied coastline, lined with fragrant lemon groves, terracotta villages, and espresso terraces.',
    rating: 4.7,
    reviews: 1960,
    tempC: 25,
    weather: 'Breezy',
    bestTime: 'April – September',
    flightDuration: '2h 40m',
    priceFrom: 760,
    heroImage: '/images/amalfi.jpg',
    cardImage: '/images/amalfi.jpg',
    gallery: [
      '/images/amalfi.jpg',
      '/images/santorini-card.jpg',
      '/images/interlaken.jpg',
    ],
    mapCoords: { x: 52.8, y: 43.8 },
    highlights: [
      'Private wooden gozzo boat to Capri',
      'Path of the Gods panoramic ridge hike',
      'Ravello cliffside gardens & music',
      'Hand-pressed Amalfi limoncello cellar',
    ],
    hotels: [
      { name: 'Villa Limone Vista', style: 'Cliffside Palace', price: 380, rating: 4.9 },
      { name: 'Casa Positano Bleu', style: 'Artisanal Villa', price: 265, rating: 4.7 },
      { name: 'Terrace San Marco', style: 'Garden Inn', price: 195, rating: 4.6 },
    ],
    flights: [
      { airline: 'ITA Airways', route: 'LHR → NAP', duration: '2h 40m', price: 185 },
      { airline: 'Med Air', route: 'CDG → NAP', duration: '2h 20m', price: 152 },
      { airline: 'Coast Hop', route: 'FCO → NAP', duration: '0h 55m', price: 64 },
    ],
    activities: [
      { title: 'Wooden Boat Cove Tour', duration: '6 hrs', price: 148 },
      { title: 'Lemon Grove Cooking Class', duration: '3.5 hrs', price: 95 },
      { title: 'Path of the Gods Guided Walk', duration: '4 hrs', price: 72 },
    ],
    packages: [
      { title: 'Amalfi & Capri Dream', days: 5, includes: 'Boutique Stay + Boat Day', price: 1340 },
      { title: 'Grand Southern Coast', days: 8, includes: 'Sorrento, Positano & Ravello', price: 1980 },
    ],
  },
  {
    id: 'interlaken',
    name: 'Interlaken',
    country: 'Switzerland',
    region: 'Bernese Oberland, Alps',
    category: 'Mountains',
    tagline: 'Emerald alpine lakes beneath snow-capped peaks.',
    description:
      'Nestled between Lake Thun and Lake Brienz, Interlaken frames storybook timber chalets against soaring glaciers, turquoise waters, and crisp mountain air.',
    rating: 4.9,
    reviews: 3120,
    tempC: 16,
    weather: 'Crisp',
    bestTime: 'June – September',
    flightDuration: '1h 50m',
    priceFrom: 940,
    heroImage: '/images/interlaken.jpg',
    cardImage: '/images/interlaken.jpg',
    gallery: [
      '/images/interlaken.jpg',
      '/images/santorini-card.jpg',
      '/images/bali.jpg',
    ],
    mapCoords: { x: 50.8, y: 36.2 },
    highlights: [
      'Morning cruise across Lake Brienz',
      'Panoramic train to Jungfraujoch',
      'Sunset lookout from Harder Kulm',
      'Lauterbrunnen waterfall valley trail',
    ],
    hotels: [
      { name: 'Chalet Edelweiss Glow', style: 'Alpine Luxury', price: 410, rating: 4.9 },
      { name: 'Lake Brienz Lodge', style: 'Timber Waterfront', price: 280, rating: 4.8 },
      { name: 'Pine Valley Haus', style: 'Cozy Chalet', price: 205, rating: 4.7 },
    ],
    flights: [
      { airline: 'Swiss Air', route: 'LHR → ZRH', duration: '1h 45m', price: 175 },
      { airline: 'Alpine Link', route: 'CDG → GVA', duration: '1h 15m', price: 128 },
      { airline: 'Euro Wing', route: 'AMS → ZRH', duration: '1h 30m', price: 144 },
    ],
    activities: [
      { title: 'Tandem Paragliding Over Lakes', duration: '2 hrs', price: 185 },
      { title: 'Lake Brienz Kayak Morning', duration: '3 hrs', price: 89 },
      { title: 'Jungfrau Glacier Scenic Rail', duration: '7 hrs', price: 215 },
    ],
    packages: [
      { title: 'Swiss Peaks & Lakes', days: 5, includes: 'Rail Pass + Chalet Stay', price: 1620 },
      { title: 'Alpine Wonder Circuit', days: 7, includes: 'Interlaken, Grindelwald & Zermatt', price: 2390 },
    ],
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Lesser Sunda Islands',
    category: 'Islands',
    tagline: 'Emerald sea cliffs, tranquil coves, golden palms.',
    description:
      'From dramatic limestone sea cliffs and turquoise surf coves to mist-draped rice terraces and serene temple gardens, Bali awakens every sense.',
    rating: 4.8,
    reviews: 4190,
    tempC: 29,
    weather: 'Tropical',
    bestTime: 'April – October',
    flightDuration: '14h 10m',
    priceFrom: 1120,
    heroImage: '/images/bali.jpg',
    cardImage: '/images/bali.jpg',
    gallery: [
      '/images/bali.jpg',
      '/images/amalfi.jpg',
      '/images/santorini-card.jpg',
    ],
    mapCoords: { x: 81.5, y: 71.0 },
    highlights: [
      'Nusa Penida cliffside turquoise coves',
      'Sunrise ridge walk above Ubud palms',
      'Traditional flower-bath spa sanctuary',
      'Uluwatu cliff temple sunset dance',
    ],
    hotels: [
      { name: 'Cliffhaven Bamboo Villa', style: 'Eco Infinity', price: 260, rating: 4.9 },
      { name: 'Coral Cove Sanctuary', style: 'Beach Bungalow', price: 175, rating: 4.8 },
      { name: 'Ubud Canopy Nest', style: 'Jungle Retreat', price: 148, rating: 4.8 },
    ],
    flights: [
      { airline: 'Singapore Air', route: 'LHR → DPS', duration: '15h 40m', price: 790 },
      { airline: 'Garuda', route: 'SIN → DPS', duration: '2h 45m', price: 142 },
      { airline: 'Emirates', route: 'DXB → DPS', duration: '9h 20m', price: 540 },
    ],
    activities: [
      { title: 'Nusa Penida Private Cove Sail', duration: '8 hrs', price: 118 },
      { title: 'Sunrise Rice Terrace Retreat', duration: '4 hrs', price: 56 },
      { title: 'Ceremonial Balinese Pottery', duration: '2.5 hrs', price: 48 },
    ],
    packages: [
      { title: 'Island Soul Escape', days: 8, includes: 'Jungle & Beach Villas', price: 1690 },
      { title: 'Bali & Nusa Explorer', days: 11, includes: 'Flights + Transfers + Tours', price: 2290 },
    ],
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Kansai, Honshu',
    category: 'Culture',
    tagline: 'Crimson pagodas, tranquil moss gardens and cherry blossoms.',
    description:
      'Step into timeless wooden teahouses, lantern-lit pagoda lanes, and serene zen gardens framed by blushing spring blossoms and misty mountain silhouettes.',
    rating: 5.0,
    reviews: 3420,
    tempC: 19,
    weather: 'Mild',
    bestTime: 'March – May',
    flightDuration: '11h 45m',
    priceFrom: 1450,
    heroImage: '/images/kyoto.jpg',
    cardImage: '/images/kyoto.jpg',
    gallery: ['/images/kyoto.jpg', '/images/bali.jpg', '/images/interlaken.jpg'],
    mapCoords: { x: 85.2, y: 44.5 },
    highlights: [
      'Early dawn stroll past Higashiyama pagoda',
      'Private matcha tea ceremony in Uji',
      'Arashiyama bamboo grove walk',
      'Traditional hinoki ryokan stay',
    ],
    hotels: [
      { name: 'Hinoki Garden Ryokan', style: 'Traditional Stay', price: 360, rating: 5.0 },
      { name: 'Blossom Alley House', style: 'Boutique Inn', price: 245, rating: 4.9 },
    ],
    flights: [
      { airline: 'ANA', route: 'LHR → KIX', duration: '12h 10m', price: 820 },
      { airline: 'JAL', route: 'SFO → KIX', duration: '11h 15m', price: 765 },
    ],
    activities: [
      { title: 'Pagoda Dawn & Matcha Ritual', duration: '3 hrs', price: 78 },
      { title: 'Gion Lantern Heritage Walk', duration: '2.5 hrs', price: 62 },
    ],
    packages: [
      { title: 'Kyoto Blossoms Trail', days: 7, includes: 'Ryokan + Shinkansen + Tea', price: 1890 },
    ],
  },
  {
    id: 'cappadocia',
    name: 'Cappadocia',
    country: 'Turkey',
    region: 'Central Anatolia',
    category: 'Culture',
    tagline: 'Golden sunrise balloons above honey-stone fairy chimneys.',
    description:
      'Carved over millennia into sweeping volcanic valleys, Cappadocia awakens each morning with drifting silk hot air balloons and glowing terracotta horizons.',
    rating: 4.9,
    reviews: 2790,
    tempC: 22,
    weather: 'Clear',
    bestTime: 'April – October',
    flightDuration: '4h 10m',
    priceFrom: 980,
    heroImage: '/images/cappadocia.jpg',
    cardImage: '/images/cappadocia.jpg',
    gallery: ['/images/cappadocia.jpg', '/images/santorini-card.jpg', '/images/amalfi.jpg'],
    mapCoords: { x: 60.5, y: 45.2 },
    highlights: [
      'Golden-hour sunrise hot air balloon flight',
      'Cave boutique hotel terrace views',
      'Rose Valley sculpted rock hike',
      'Avanos ceramic pottery workshop',
    ],
    hotels: [
      { name: 'Amber Cave Sanctuary', style: 'Carved Cave Suite', price: 295, rating: 4.9 },
      { name: 'Skyline Stone Terrace', style: 'Panoramic Inn', price: 210, rating: 4.8 },
    ],
    flights: [
      { airline: 'Turkish Airlines', route: 'LHR → ASR', duration: '4h 15m', price: 265 },
      { airline: 'Pegasus', route: 'IST → NAV', duration: '1h 20m', price: 72 },
    ],
    activities: [
      { title: 'Sunrise Hot Air Balloon Flight', duration: '3 hrs', price: 210 },
      { title: 'Pottery & Rose Valley Tour', duration: '4 hrs', price: 84 },
    ],
    packages: [
      { title: 'Balloon Dawn Odyssey', days: 5, includes: 'Balloon + Cave Hotel + Tours', price: 1180 },
    ],
  },
];

export const INITIAL_TRIPS: Trip[] = [
  {
    id: 'trip-greece',
    title: 'Greece Islands Tour',
    destinationId: 'santorini',
    dateRange: '12 - 18 Sep 2026',
    travelers: 2,
    image: '/images/santorini-card.jpg',
    status: 'Upcoming',
    progress: 78,
    itinerary: [
      { day: 1, title: 'Arrive in Oia & Caldera Check-in', note: 'Sunset terrace aperitivo at 7:15 PM' },
      { day: 2, title: 'Volcanic Catamaran Cruise', note: 'Swimming stops at Hot Springs & White Beach' },
      { day: 3, title: 'Fira to Oia Scenic Ridge Walk', note: 'Pack water, camera & sun hats' },
      { day: 4, title: 'Ferry to Paros Fishing Harbor', note: 'Blue Star morning ferry · 10:30 AM' },
    ],
  },
  {
    id: 'trip-amalfi',
    title: 'Amalfi Summer Drive',
    destinationId: 'amalfi',
    dateRange: '04 - 09 Oct 2026',
    travelers: 2,
    image: '/images/amalfi.jpg',
    status: 'Planning',
    progress: 42,
    itinerary: [
      { day: 1, title: 'Naples Arrival & Coastal Transfer', note: 'Stop in Sorrento for lunch' },
      { day: 2, title: 'Positano Beach & Boat to Capri', note: 'Reserve wooden gozzo captain' },
      { day: 3, title: 'Ravello Villa Cimbrone Gardens', note: 'Terrace of Infinity at sunrise' },
    ],
  },
  {
    id: 'trip-alps',
    title: 'Alpine Lakes Retreat',
    destinationId: 'interlaken',
    dateRange: '18 - 22 May 2026',
    travelers: 4,
    image: '/images/interlaken.jpg',
    status: 'Completed',
    progress: 100,
    itinerary: [
      { day: 1, title: 'Lake Brienz Morning Boat', note: 'Visited Giessbach waterfalls' },
      { day: 2, title: 'Jungfraujoch Scenic Train', note: 'Clear blue summit sky!' },
    ],
  },
];

export const AMBIENT_TRACKS: AmbientTrack[] = [
  {
    id: 'ocean-breeze',
    title: 'Ocean Breeze',
    artist: 'Travel Vibes',
    durationSec: 214,
    cover: '/images/ocean-breeze.jpg',
    preset: 'ocean',
  },
  {
    id: 'aegean-sunset',
    title: 'Aegean Sunset',
    artist: 'Cyclades Echo',
    durationSec: 248,
    cover: '/images/santorini-card.jpg',
    preset: 'aegean',
  },
  {
    id: 'alpine-morning',
    title: 'Alpine Morning',
    artist: 'Calm Horizons',
    durationSec: 196,
    cover: '/images/interlaken.jpg',
    preset: 'alpine',
  },
];

export const INSPIRATION_QUOTES = [
  { text: 'Collect moments,\nnot things.', author: 'Unknown' },
  { text: 'Travel far enough,\nyou meet yourself.', author: 'David Mitchell' },
  { text: 'To travel is to\nlive softly twice.', author: 'Wander Journal' },
];
