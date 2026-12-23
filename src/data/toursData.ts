export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  country: string;
  category: 'Beach & Island' | 'Cultural' | 'Adventure' | 'Honeymoon' | 'Family';
  badge: string;
  duration: string;
  days: number;
  groupSize: string;
  departure: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice: number;
  image: string;
  summary: string;
  includes: string[];
  itinerary: { day: number; title: string; detail: string }[];
}

export interface SeasonalDeal {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  discount: string;
  code: string;
  validUntil: string;
  image: string;
  accent: string;
}

export interface DayExperience {
  id: string;
  title: string;
  location: string;
  duration: string;
  rating: number;
  price: number;
  category: string;
  slots: string[];
  image: string;
}

export interface TravelGuide {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  content: string[];
}

export interface TravelerReview {
  id: string;
  name: string;
  origin: string;
  trip: string;
  rating: number;
  quote: string;
  date: string;
}

export interface TravelFAQ {
  id: string;
  question: string;
  answer: string;
}

export const TOUR_CATEGORIES = [
  'All',
  'Beach & Island',
  'Cultural',
  'Adventure',
  'Honeymoon',
  'Family',
] as const;

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'pkg-aegean-odyssey',
    title: 'Aegean Blue & Caldera Escape',
    destination: 'Santorini',
    country: 'Greece',
    category: 'Honeymoon',
    badge: 'Best Seller',
    duration: '7D / 6N',
    days: 7,
    groupSize: '2–8 Guests',
    departure: '12 Sep 2026',
    rating: 4.9,
    reviews: 412,
    price: 1490,
    originalPrice: 1790,
    image: '/images/santorini-card.jpg',
    summary:
      'Sail volcanic calderas, sleep in whitewashed cliffside cave suites, and savor sunset vineyard dinners across Santorini, Paros & Naxos.',
    includes: ['Flights', 'Cave Suites', 'Catamaran Sail', 'Breakfast'],
    itinerary: [
      { day: 1, title: 'Welcome to Oia Caldera', detail: 'Private transfer, cliffside check-in & sunset welcome dinner.' },
      { day: 2, title: 'Volcanic Islands Catamaran', detail: 'Swim at thermal springs, White Beach & enjoy grilled lunch onboard.' },
      { day: 3, title: 'Fira to Oia Scenic Walk', detail: 'Guided coastal ridge hike with local photography stops.' },
      { day: 4, title: 'Ferry to Paros Harbor', detail: 'Explore cobbled alleys, blue shutters & seaside tavernas.' },
    ],
  },
  {
    id: 'pkg-amalfi-la-dolce',
    title: 'Amalfi & Capri La Dolce Vita',
    destination: 'Amalfi Coast',
    country: 'Italy',
    category: 'Beach & Island',
    badge: 'Early Bird',
    duration: '6D / 5N',
    days: 6,
    groupSize: '2–10 Guests',
    departure: '04 Oct 2026',
    rating: 4.8,
    reviews: 289,
    price: 1340,
    originalPrice: 1580,
    image: '/images/amalfi.jpg',
    summary:
      'Wind past terraced lemon groves, cruise to Capri by classic wooden gozzo boat, and dine under the lanterns of Positano and Ravello.',
    includes: ['Boutique Villa', 'Private Boat', 'Cooking Class', 'Transfers'],
    itinerary: [
      { day: 1, title: 'Sorrento Arrival & Espresso', detail: 'Scenic coastal drive with lemon orchard tasting stop.' },
      { day: 2, title: 'Wooden Gozzo Cruise to Capri', detail: 'Sea grotto swim, Piazzetta stroll & cliffside gelato.' },
      { day: 3, title: 'Ravello Villa Gardens', detail: 'Terrace of Infinity sunrise & handmade pasta workshop.' },
    ],
  },
  {
    id: 'pkg-swiss-alpine-grand',
    title: 'Swiss Peaks & Emerald Lakes',
    destination: 'Interlaken',
    country: 'Switzerland',
    category: 'Adventure',
    badge: 'Small Group',
    duration: '5D / 4N',
    days: 5,
    groupSize: '4–12 Guests',
    departure: '18 Jun 2026',
    rating: 4.9,
    reviews: 346,
    price: 1620,
    originalPrice: 1850,
    image: '/images/interlaken.jpg',
    summary:
      'Ride panoramic glacier trains, kayak mirror-bright Lake Brienz, and hike Lauterbrunnen’s valley of 72 waterfalls from cozy alpine chalets.',
    includes: ['Swiss Rail Pass', 'Chalet Stay', 'Glacier Ticket', 'Guide'],
    itinerary: [
      { day: 1, title: 'Interlaken & Lake Brienz Cruise', detail: 'Check into timber waterfront lodge & twilight promenade.' },
      { day: 2, title: 'Jungfraujoch Top of Europe', detail: 'Cogwheel ascent to snowfields & ice palace overlook.' },
      { day: 3, title: 'Lauterbrunnen Waterfalls', detail: 'Guided alpine meadow walk & fondue hearth dinner.' },
    ],
  },
  {
    id: 'pkg-bali-soul',
    title: 'Bali Cliffs, Palms & Sanctuary',
    destination: 'Bali',
    country: 'Indonesia',
    category: 'Family',
    badge: '20% Off',
    duration: '8D / 7N',
    days: 8,
    groupSize: '2–10 Guests',
    departure: '09 Nov 2026',
    rating: 4.8,
    reviews: 504,
    price: 1290,
    originalPrice: 1620,
    image: '/images/bali.jpg',
    summary:
      'Blend emerald Ubud rice terraces, tranquil beach coves, Nusa Penida sea cliffs, and Balinese cultural workshops in one restorative escape.',
    includes: ['Jungle & Beach Villas', 'Spa Ritual', 'Nusa Sail', 'Transfers'],
    itinerary: [
      { day: 1, title: 'Ubud Canopy Arrival', detail: 'Welcome coconut & lotus pond sunset meditation.' },
      { day: 2, title: 'Rice Terrace Sunrise & Temples', detail: 'Private guide to Tegallalang & water temple blessing.' },
      { day: 3, title: 'Nusa Penida Cove Sail', detail: 'Turquoise lagoon snorkeling & cliffside picnic lunch.' },
    ],
  },
  {
    id: 'pkg-kyoto-blossoms',
    title: 'Kyoto Blossoms & Heritage Trail',
    destination: 'Kyoto',
    country: 'Japan',
    category: 'Cultural',
    badge: 'Limited Seats',
    duration: '7D / 6N',
    days: 7,
    groupSize: '2–8 Guests',
    departure: '03 Apr 2027',
    rating: 5.0,
    reviews: 218,
    price: 1890,
    originalPrice: 2150,
    image: '/images/kyoto.jpg',
    summary:
      'Wander lantern-lit pagoda alleys under drifting cherry blossoms, join a tea master in Uji, and stay in serene hinoki-wood ryokans.',
    includes: ['Ryokan Stay', 'Tea Ceremony', 'JR Shinkansen', 'Breakfast'],
    itinerary: [
      { day: 1, title: 'Gion Lantern Walk', detail: 'Evening stroll past teahouses and wooden bridges.' },
      { day: 2, title: 'Arashiyama Bamboo & Temples', detail: 'Early quiet garden visit before crowds arrive.' },
      { day: 3, title: 'Uji Matcha Workshop', detail: 'Craft traditional ceremonial tea with a master.' },
    ],
  },
  {
    id: 'pkg-cappadocia-dawn',
    title: 'Cappadocia Sunrise & Balloon Odyssey',
    destination: 'Cappadocia',
    country: 'Turkey',
    category: 'Adventure',
    badge: 'Iconic',
    duration: '5D / 4N',
    days: 5,
    groupSize: '2–12 Guests',
    departure: '22 Sep 2026',
    rating: 4.9,
    reviews: 391,
    price: 1180,
    originalPrice: 1390,
    image: '/images/cappadocia.jpg',
    summary:
      'Float above honey-stone fairy chimneys at first light in a sunrise balloon, sleep inside carved stone cave hotels, and dine in ancient valleys.',
    includes: ['Balloon Flight', 'Cave Hotel', 'Valley Tour', 'Breakfast'],
    itinerary: [
      { day: 1, title: 'Göreme Cave Check-in', detail: 'Rooftop terrace sunset overlooking sculpted chimneys.' },
      { day: 2, title: 'Sunrise Hot Air Balloon', detail: '60-minute golden-hour flight with champagne toast.' },
      { day: 3, title: 'Rose Valley & Pottery Town', detail: 'Guided valley hike & Avanos clay studio visit.' },
    ],
  },
];

export const SEASONAL_DEALS: SeasonalDeal[] = [
  {
    id: 'deal-med-summer',
    tag: 'Early Summer Escape',
    title: 'Mediterranean Island Pass',
    subtitle: 'Save on Santorini & Amalfi multi-island bookings made 60 days ahead.',
    discount: 'Up to 18% OFF',
    code: 'WANDER18',
    validUntil: 'Ends 31 Jan 2027',
    image: '/images/santorini-hero.jpg',
    accent: '#1b3f6b',
  },
  {
    id: 'deal-sky-dawn',
    tag: 'Couple’s Special',
    title: 'Sunrise Balloon & Kyoto Duo',
    subtitle: 'Complimentary private airport transfer + sunset dinner upgrade.',
    discount: 'Save $280',
    code: 'HORIZON280',
    validUntil: 'Limited 14 Rooms',
    image: '/images/cappadocia.jpg',
    accent: '#a96b1f',
  },
];

export const DAY_EXPERIENCES: DayExperience[] = [
  {
    id: 'exp-catamaran',
    title: 'Caldera Sunset Catamaran',
    location: 'Santorini, Greece',
    duration: '5 hrs',
    rating: 4.9,
    price: 135,
    category: 'Sailing',
    slots: ['09:30 AM', 'Sunset'],
    image: '/images/santorini-card.jpg',
  },
  {
    id: 'exp-lemon-cook',
    title: 'Lemon Grove Pasta Class',
    location: 'Amalfi Coast, Italy',
    duration: '3.5 hrs',
    rating: 4.8,
    price: 95,
    category: 'Culinary',
    slots: ['11:00 AM', '04:00 PM'],
    image: '/images/amalfi.jpg',
  },
  {
    id: 'exp-alpine-glide',
    title: 'Lakeside Tandem Paragliding',
    location: 'Interlaken, Switzerland',
    duration: '2 hrs',
    rating: 5.0,
    price: 185,
    category: 'Thrill',
    slots: ['08:30 AM', '02:00 PM'],
    image: '/images/interlaken.jpg',
  },
  {
    id: 'exp-tea-walk',
    title: 'Pagoda Dawn & Matcha Ritual',
    location: 'Kyoto, Japan',
    duration: '3 hrs',
    rating: 4.9,
    price: 78,
    category: 'Culture',
    slots: ['07:00 AM', '01:30 PM'],
    image: '/images/kyoto.jpg',
  },
];

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    id: 'guide-cyclades',
    category: 'Island Slow Travel',
    readTime: '6 min read',
    title: 'A Painter’s Route Through the Quiet Side of Santorini',
    excerpt: 'Beyond the crowded viewpoint lies Pyrgos, hidden chapels, and sunlit morning cafés.',
    author: 'Clara Horizon',
    date: '14 Dec 2026',
    image: '/images/inspiration.jpg',
    content: [
      'Most travelers arrive in Oia only for the final thirty minutes before sunset. Yet Santorini reveals its truest warmth at 7:00 AM, when limestone stairs still hold the cool of night and cobalt domes gleam against a pale apricot sky.',
      'Start your morning in Pyrgos Village, winding upward past potted bougainvillea and tiny arched courtyards until the entire volcanic caldera unfolds beneath you. Pause for flaky spanakopita and Greek coffee on any quiet rooftop terrace.',
      'By afternoon, hop aboard a wooden caique sailboat toward Thirassia or the tucked-away coves of Akrotiri. Slow travel here isn’t about ticking landmarks off a list — it’s about letting the Aegean light set your pace.',
    ],
  },
  {
    id: 'guide-kyoto-spring',
    category: 'Culture & Seasons',
    readTime: '5 min read',
    title: 'Chasing First Blossoms: Kyoto’s Hidden Garden Paths',
    excerpt: 'Where to wake up early, skip busy boulevards, and watch cherry petals drift over stone ponds.',
    author: 'Kenji Sato',
    date: '08 Dec 2026',
    image: '/images/kyoto.jpg',
    content: [
      'Spring in Kyoto rewards the early riser. Arrive at the Philosopher’s Path just after dawn when mist hangs lightly above the canal and only bakers and temple sweepers stir.',
      'Slip away from the main pagoda corridors into smaller Zen sub-temples where raked white gravel meets moss gardens framed by ancient weeping cherry trees.',
      'Finish your walk with hand-whisked Uji matcha overlooking a bamboo grove — quiet, unhurried, and unforgettable.',
    ],
  },
  {
    id: 'guide-balloon-dawn',
    category: 'Adventure Journal',
    readTime: '4 min read',
    title: 'Floating Above Honey Stone: Inside a Cappadocia Sunrise',
    excerpt: 'Packing tips, best launch months, and how to pick the calmest valley winds.',
    author: 'Maya Lin',
    date: '02 Dec 2026',
    image: '/images/cappadocia.jpg',
    content: [
      'Even before the sky turns amber, the valley hums softly as dozens of silk envelopes breathe warm golden air into the chilly Anatolian morning.',
      'September and October offer the mildest breezes and crystal clarity. Dress in warm layers you can peel back once the morning sun lifts above the ridge.',
      'Once aloft, sound vanishes entirely — just drifting silhouettes of fairy chimneys below and a horizon painted in cream, cobalt, and terracotta.',
    ],
  },
];

export const TRAVELER_REVIEWS: TravelerReview[] = [
  {
    id: 'rev-1',
    name: 'Elena & Marcus',
    origin: 'London, UK',
    trip: 'Aegean Blue & Caldera Escape',
    rating: 5,
    quote:
      'Every transfer, cave suite, and catamaran sail felt effortlessly stitched together. Watching the sunset off Oia without a single worry was pure magic.',
    date: 'Oct 2026',
  },
  {
    id: 'rev-2',
    name: 'Daniel Park',
    origin: 'Toronto, Canada',
    trip: 'Swiss Peaks & Emerald Lakes',
    rating: 5,
    quote:
      'Our local mountain guide knew the exact quiet trail above Lake Brienz. The entire itinerary moved at a calm, cinematic pace.',
    date: 'Sep 2026',
  },
  {
    id: 'rev-3',
    name: 'Priya Sharma',
    origin: 'Singapore',
    trip: 'Bali Cliffs, Palms & Sanctuary',
    rating: 5,
    quote:
      'Best family trip we have taken in years. Our kids loved the morning cove snorkel and we adored the peaceful Ubud bamboo villa.',
    date: 'Aug 2026',
  },
];

export const TRAVEL_FAQS: TravelFAQ[] = [
  {
    id: 'faq-1',
    question: 'What is included in a Wander tour package?',
    answer:
      'Every package clearly lists accommodations, handpicked local guides, private or small-group transfers, curated experiences, and daily breakfast. Optional flight bundles and travel insurance can be added seamlessly during booking.',
  },
  {
    id: 'faq-2',
    question: 'Can I customize dates, hotels, or group size?',
    answer:
      'Yes! Any tour can be adjusted for private couples, families, or custom dates. Our 24/7 travel concierge tailors room upgrades, dietary preferences, and extra nights at no planning fee.',
  },
  {
    id: 'faq-3',
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'Free date changes and 100% refundable cancellations apply up to 21 days before departure on all Standard and Early Bird tours.',
  },
  {
    id: 'faq-4',
    question: 'Do you assist with travel visas and insurance?',
    answer:
      'Our concierge provides complete visa documentation letters, Schengen/regional checklists, and optional comprehensive medical & weather protection directly inside your trip dashboard.',
  },
];

export const TRUST_STATS = [
  { value: '48K+', label: 'Happy Travelers' },
  { value: '120+', label: 'Handpicked Routes' },
  { value: '4.9★', label: 'Verified Rating' },
  { value: '24/7', label: 'Local Concierge' },
];
