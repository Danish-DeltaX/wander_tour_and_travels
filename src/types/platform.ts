export type StaffRole =
  | 'Super Admin'
  | 'Operations Manager'
  | 'Booking Executive'
  | 'Sales Executive'
  | 'Finance Manager'
  | 'Content Manager'
  | 'Support Executive';

export type BookingStatus =
  | 'Pending'
  | 'Awaiting Payment'
  | 'Confirmed'
  | 'Processing'
  | 'Completed'
  | 'Cancelled'
  | 'Refund Pending'
  | 'Refunded';

export type LeadStage =
  | 'New Lead'
  | 'Contacted'
  | 'Qualified'
  | 'Quotation Sent'
  | 'Negotiation'
  | 'Converted'
  | 'Lost';

export type DestinationCategory =
  | 'All'
  | 'Domestic'
  | 'International'
  | 'Popular'
  | 'Trending'
  | 'Hidden Gems'
  | 'Seasonal'
  | 'Budget'
  | 'Luxury';

export type PackageCategory =
  | 'Domestic Tours'
  | 'International Tours'
  | 'Honeymoon Packages'
  | 'Family Holidays'
  | 'Group Tours'
  | 'Solo Travel'
  | 'Adventure Tours'
  | 'Luxury Holidays'
  | 'Weekend Getaways'
  | 'Cultural Experiences'
  | 'Wildlife Tours'
  | 'Road Trips';

export interface TravellerProfile {
  id: string;
  fullName: string;
  relation: string;
  email: string;
  phone: string;
  passportNumber: string;
  dateOfBirth: string;
  mealPref: 'Standard' | 'Vegetarian' | 'Vegan' | 'Halal' | 'Gluten-Free';
  isDemo?: boolean;
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  joinedAt: string;
  tier: 'Explorer' | 'Horizon Silver' | 'Azure Gold';
  loyaltyPoints: number;
  totalSpent: number;
  segment: 'VIP' | 'Repeat' | 'New' | 'Honeymoon';
  isDemo?: boolean;
}

export interface DestinationRecord {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string;
  scope: 'Domestic' | 'International';
  categories: Exclude<DestinationCategory, 'All'>[];
  tagline: string;
  overview: string;
  heroImage: string;
  cardImage: string;
  gallery: string[];
  rating: number;
  reviewsCount: number;
  tempC: number;
  weather: string;
  bestTime: string;
  flightDuration: string;
  estimatedBudget: number;
  attractions: string[];
  recommendations: string[];
  faqs: { q: string; a: string }[];
  mapCoords: { x: number; y: number };
  isDemo?: boolean;
}

export interface ItineraryDayRecord {
  day: number;
  title: string;
  description: string;
  hotel?: string;
  meals?: string;
  transport?: string;
  activities?: string[];
}

export interface PackageRecord {
  id: string;
  slug: string;
  title: string;
  destinationId: string;
  destinationName: string;
  country: string;
  category: PackageCategory;
  travelStyle: 'Luxury' | 'Relaxed' | 'Adventure' | 'Cultural' | 'Family';
  accommodationType: 'Cave Suite' | 'Boutique Villa' | 'Alpine Chalet' | 'Heritage Ryokan' | 'Beach Resort';
  badge: string;
  durationLabel: string;
  days: number;
  groupSize: string;
  departureDates: string[];
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  mealsSummary: string;
  transportSummary: string;
  accommodationSummary: string;
  itinerary: ItineraryDayRecord[];
  faqs: { q: string; a: string }[];
  published: boolean;
  inventory: number;
  featured: boolean;
  isDemo?: boolean;
}

export interface ActivityRecord {
  id: string;
  title: string;
  destinationId: string;
  location: string;
  duration: string;
  price: number;
  rating: number;
  category: string;
  slots: string[];
  image: string;
  isDemo?: boolean;
}

export interface HotelRecord {
  id: string;
  name: string;
  destinationId: string;
  destinationName: string;
  style: string;
  pricePerNight: number;
  rating: number;
  vendorId: string;
  roomsAvailable: number;
  status: 'Active' | 'Paused';
  isDemo?: boolean;
}

export interface TransportRecord {
  id: string;
  provider: string;
  mode: 'Flight' | 'Private Transfer' | 'Ferry' | 'Scenic Rail' | 'Boat Charter';
  route: string;
  destinationName: string;
  duration: string;
  price: number;
  status: 'Active' | 'Maintenance';
  isDemo?: boolean;
}

export interface VendorRecord {
  id: string;
  name: string;
  type: 'Hotel Group' | 'Transport Operator' | 'Experience Host' | 'DMC Partner';
  region: string;
  contactEmail: string;
  rating: number;
  verified: boolean;
  settlementPending: number;
  isDemo?: boolean;
}

export interface BookingAddon {
  id: string;
  label: string;
  pricePerGuest: number;
}

export interface BookingRecord {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  packageId: string;
  packageTitle: string;
  destinationName: string;
  image: string;
  departureDate: string;
  durationLabel: string;
  travelersCount: number;
  roomType: 'Standard Double' | 'Deluxe Sea View' | 'Suite Upgrade' | 'Family Villa';
  travellerNames: string[];
  addons: BookingAddon[];
  couponCode?: string;
  baseSubtotal: number;
  addonsTotal: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  status: BookingStatus;
  paymentStatus: 'Unpaid' | 'Paid (Demo)' | 'Refund Pending' | 'Refunded';
  assignedStaff: string;
  internalNotes: string[];
  modificationRequest?: string;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export interface PaymentRecord {
  id: string;
  bookingId: string;
  bookingRef: string;
  customerName: string;
  amount: number;
  method: 'Card (Simulated)' | 'UPI (Simulated)' | 'Bank Wire (Demo)';
  status: 'Captured (Demo)' | 'Pending' | 'Refund Pending' | 'Refunded';
  date: string;
  isDemo?: boolean;
}

export interface RefundRecord {
  id: string;
  bookingId: string;
  bookingRef: string;
  customerName: string;
  amount: number;
  reason: string;
  status: 'Requested' | 'Approved' | 'Refunded' | 'Declined';
  requestedAt: string;
  isDemo?: boolean;
}

export interface LeadRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  source: 'Trip Planner' | 'Itinerary Quote' | 'Website Form' | 'WhatsApp' | 'Referral';
  destination: string;
  travelDates: string;
  travelers: number;
  budget: number;
  preferences: string[];
  accommodation: string;
  stage: LeadStage;
  assignedTo: string;
  followUpDate: string;
  notes: string;
  quotedAmount?: number;
  createdAt: string;
  isDemo?: boolean;
}

export interface ReviewRecord {
  id: string;
  packageId: string;
  packageTitle: string;
  destinationName: string;
  authorName: string;
  origin: string;
  rating: number;
  title: string;
  quote: string;
  status: 'Pending' | 'Approved' | 'Featured' | 'Rejected';
  createdAt: string;
  isDemo?: boolean;
}

export interface CouponRecord {
  id: string;
  code: string;
  description: string;
  discountType: 'percent' | 'flat';
  value: number;
  minOrder: number;
  validUntil: string;
  usageCount: number;
  active: boolean;
  isDemo?: boolean;
}

export interface DocumentRecord {
  id: string;
  bookingId: string;
  bookingRef: string;
  type: 'Invoice' | 'Travel Voucher' | 'Itinerary PDF' | 'Insurance Certificate';
  title: string;
  issuedAt: string;
  status: 'Ready (Demo)' | 'Pending';
  isDemo?: boolean;
}

export interface LoyaltyTransaction {
  id: string;
  customerId: string;
  date: string;
  label: string;
  points: number;
  type: 'earned' | 'redeemed';
  isDemo?: boolean;
}

export interface NotificationRecord {
  id: string;
  audience: 'customer' | 'admin' | 'both';
  title: string;
  message: string;
  time: string;
  read: boolean;
  link?: string;
}

export interface SupportTicket {
  id: string;
  reference: string;
  customerName: string;
  subject: string;
  category: 'Booking' | 'Payment' | 'Itinerary' | 'Visa' | 'General';
  priority: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'In Progress' | 'Resolved';
  message: string;
  reply?: string;
  createdAt: string;
  isDemo?: boolean;
}

export interface AuditLogRecord {
  id: string;
  actor: string;
  role: StaffRole | 'Customer';
  action: string;
  target: string;
  timestamp: string;
}

export interface CustomItineraryRecord {
  id: string;
  title: string;
  cities: string[];
  travelers: number;
  startDate: string;
  days: {
    day: number;
    city: string;
    hotel: string;
    activity: string;
    transport: string;
    estCost: number;
  }[];
  estimatedTotal: number;
  status: 'Draft' | 'Saved' | 'Quote Requested';
  shareToken: string;
  updatedAt: string;
}

export interface CampaignRecord {
  id: string;
  name: string;
  channel: 'Email' | 'WhatsApp Business' | 'SMS' | 'In-App';
  segment: string;
  status: 'Active' | 'Scheduled' | 'Draft';
  reach: number;
  conversionRate: string;
  isDemo?: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  active: boolean;
}

export interface GuideRecord {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  content: string[];
  published: boolean;
  isDemo?: boolean;
}

export interface AgentPartnerBooking {
  id: string;
  reference: string;
  agencyName: string;
  packageTitle: string;
  clientName: string;
  grossValue: number;
  commissionRate: number;
  commissionAmount: number;
  status: 'Pending' | 'Confirmed' | 'Paid Out';
}
