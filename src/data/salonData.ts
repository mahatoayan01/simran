export type ServiceCategory =
  | 'Hair'
  | 'Skin'
  | 'Nails'
  | 'Bridal'
  | 'Waxing & Threading'
  | 'Spa';

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  startingPrice: number;
  priceLabel: string;
  isPlaceholderPrice: boolean;
  popular?: boolean;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
  imageSourceNote: string;
}

export interface SalonPackage {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  priceLabel: string;
  startingPrice: number;
  duration: string;
  includes: string[];
  isPlaceholderOffer: boolean;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Parlour Interior' | 'Hair & Spa' | 'Skin & Brows' | 'Nails' | 'Bridal';
  caption: string;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
  sourceLabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  specialties: string[];
  isPlaceholder: boolean;
  verifiedFromMaps?: boolean;
}

export interface RealReview {
  id: string;
  author: string;
  rating: number;
  relativeDate: string;
  text: string;
  priceTag?: string;
  serviceTags?: string[];
  metaNote?: string;
}

export interface InstagramPost {
  id: string;
  caption: string;
  tag: string;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceIds: string[];
  serviceNames: string[];
  stylistName: string;
  date: string;
  timeSlot: string;
  notes?: string;
  totalAmount: number;
  paymentMethod: 'UPI (Demo)' | 'Card (Demo)' | 'Pay at Parlour';
  paymentStatus: 'Demo Paid' | 'Pay at Visit' | 'Demo Refunded';
  status: BookingStatus;
  createdAt: string;
}

// ============================================================================
// ALL EDITABLE SALON CONTENT LIVES IN THIS SINGLE FILE
// Replace any item marked `isPlaceholder*` or `isSampleImage: true` with your
// real parlour details and photos anytime.
// ============================================================================

export const SALON_INFO = {
  name: 'Simran Beauty Parlour',
  devanagariName: 'सिमरन ब्यूटी पार्लर',
  tagline: 'Warm, Everyday & Bridal Beauty Care on Bora Bazar Street',
  category: 'Beauty Parlour',
  neighborhood: 'Fort, South Mumbai',
  address: 'Shop No 01, Bora Bazar St, Borabazar Precinct, Fort, Mumbai, Maharashtra 400001',
  plusCode: 'WRPP+V5 Mumbai, Maharashtra',
  coordinates: { lat: 18.9372239, lng: 72.8353927 },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Simran%20Beauty%20Parlour&query_place_id=ChIJIzA6NHDR5zsR5NrdC4Pp_iw',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Simran+Beauty+Parlour,+Shop+No+01,+Bora+Bazar+St,+Fort,+Mumbai+400001&output=embed',
  phoneDisplay: '080971 41342',
  phoneHref: 'tel:+918097141342',
  // Placeholder flags — update WhatsApp, email, and social handles before going live
  whatsappNumber: '918097141342',
  whatsappIsPlaceholder: true,
  emailPlaceholder: 'hello@simranbeautyparlour.example',
  emailIsPlaceholder: true,
  instagramHandle: '@simranbeautyparlour.fort',
  instagramUrl: '#instagram-placeholder',
  instagramIsPlaceholder: true,
  facebookUrl: '#facebook-placeholder',
  facebookIsPlaceholder: true,
  rating: 4.7,
  totalReviews: 64,
  ratingBreakdown: [
    { stars: 5, count: 59 },
    { stars: 4, count: 1 },
    { stars: 3, count: 0 },
    { stars: 2, count: 0 },
    { stars: 1, count: 4 },
  ],
  reviewTopics: [
    'Affordability',
    'Cooperative Staff',
    'Pleasant Experience',
    'Customer Value',
    'Haircut',
    'Great Vibes',
  ],
  priceBandsObservedOnMaps: ['₹1–500', '₹200–400', '₹2,000–2,500'],
  storyTitle: 'A Friendly Fort Corner Built on Honest Care',
  storyParagraphs: [
    'Tucked into Shop No 01 along historic Bora Bazar Street in Fort, South Mumbai, Simran Beauty Parlour is a welcoming neighbourhood space led by Karishma mam.',
    'Inside our bright ivory-marble studio—with matte-black styling chairs, blush-rose privacy curtains, and a dedicated back hair-wash and steamer zone—regulars stop by for quick eyebrow threading, hygienic waxing, refreshing facials, haircuts, and bridal preparation without inflated South Mumbai prices.',
  ],
  storyPlaceholderNote:
    'Placeholder note: Add your founding year, signature brand story, or special hygiene certifications here.',
  directionsLandmarks: [
    'Located on Bora Bazar Street in the Borabazar Precinct, Fort (400001).',
    'Short walk from Chhatrapati Shivaji Maharaj Terminus (CSMT), Reserve Bank / Horniman Circle, and Flora Fountain.',
    'Placeholder: Add nearest landmark shop name or metro/bus stop cue for first-time visitors.',
  ],
  parkingNotePlaceholder:
    'Placeholder: Paid street parking along Bora Bazar / Fort lanes; walking from CSMT or Ballard Estate is easiest during peak hours.',
};

export const OPENING_HOURS = [
  { day: 'Monday', hours: 'Closed', isClosed: true },
  { day: 'Tuesday', hours: '10:30 AM – 8:30 PM', isClosed: false },
  { day: 'Wednesday', hours: '10:30 AM – 8:30 PM', isClosed: false },
  { day: 'Thursday', hours: '10:30 AM – 8:30 PM', isClosed: false },
  { day: 'Friday', hours: '10:30 AM – 8:30 PM', isClosed: false },
  { day: 'Saturday', hours: '10:30 AM – 8:30 PM', isClosed: false },
  { day: 'Sunday', hours: '10:30 AM – 8:30 PM', isClosed: false },
];

// Only categories backed by Simran Beauty Parlour's real Google Maps review tags
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Hair',
  'Skin',
  'Waxing & Threading',
  'Nails',
  'Spa',
  'Bridal',
];

export const SERVICES: SalonService[] = [
  {
    id: 'srv-haircut',
    name: 'Signature Haircut & Finish',
    category: 'Hair',
    description:
      'Tailored trim, layers, or step cut crafted to suit your face shape and daily routine. Highlighted by Fort regulars in Google reviews.',
    duration: '40 mins',
    startingPrice: 250,
    priceLabel: 'Starting from ₹250 (Placeholder)',
    isPlaceholderPrice: true,
    popular: true,
    image: '/images/simran-sample-haircut-styling-01.jpg',
    imageAlt: 'Stylist performing a neat precision haircut in salon',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-shampoo-blowout',
    name: 'Shampoo, Conditioning & Blowout',
    category: 'Hair',
    description:
      'Cleansing hair wash in our curtained back-wash zone followed by conditioning and a smooth, bouncy blow-dry.',
    duration: '45 mins',
    startingPrice: 350,
    priceLabel: 'Starting from ₹350 (Placeholder)',
    isPlaceholderPrice: true,
    popular: true,
    image: '/images/simran-sample-hair-blowout-02.jpg',
    imageAlt: 'Glossy salon blowout styling on matte-black chair',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-eyebrow-threading',
    name: 'Eyebrow Threading & Shaping',
    category: 'Waxing & Threading',
    description:
      'Quick, gentle precision brow shaping and upper-lip threading—one of our most-praised everyday services for clean, balanced arches.',
    duration: '15 mins',
    startingPrice: 50,
    priceLabel: 'Starting from ₹50 (Placeholder)',
    isPlaceholderPrice: true,
    popular: true,
    image: '/images/simran-sample-eyebrow-threading-01.jpg',
    imageAlt: 'Beautician performing gentle eyebrow threading',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-body-waxing',
    name: 'Hygienic Body Waxing',
    category: 'Waxing & Threading',
    description:
      'Full arms, half legs, full legs, or full body waxing using gentle wax formulations and fresh single-use strips.',
    duration: '45 mins',
    startingPrice: 350,
    priceLabel: 'Starting from ₹350 (Placeholder)',
    isPlaceholderPrice: true,
    image: '/images/simran-sample-waxing-brow-02.jpg',
    imageAlt: 'Clean beauty treatment chair ready for waxing and brow care',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-facial-glow',
    name: 'Rejuvenating Glow Facial',
    category: 'Skin',
    description:
      'Deep cleansing, gentle exfoliation, soothing facial massage, and brightening mask tailored for refreshed, glowing skin.',
    duration: '60 mins',
    startingPrice: 700,
    priceLabel: 'Starting from ₹700 (Placeholder)',
    isPlaceholderPrice: true,
    popular: true,
    image: '/images/simran-sample-facial-skincare-01.jpg',
    imageAlt: 'Relaxing facial skincare treatment with warm cream lighting',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pexels via Pinterest (replace with real salon photo)',
  },
  {
    id: 'srv-skin-cleanup',
    name: 'Express Skin Cleanup & De-Tan',
    category: 'Skin',
    description:
      'Ideal mid-week refresh to clear city dust, blackheads, and sun tan while keeping skin hydrated and calm.',
    duration: '40 mins',
    startingPrice: 400,
    priceLabel: 'Starting from ₹400 (Placeholder)',
    isPlaceholderPrice: true,
    image: '/images/simran-sample-facial-skincare-01.jpg',
    imageAlt: 'Gentle facial cleanup and skincare session',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pexels via Pinterest (replace with real salon photo)',
  },
  {
    id: 'srv-manicure',
    name: 'Classic Manicure & Cuticle Care',
    category: 'Nails',
    description:
      'Warm soak, gentle cuticle tidying, nail shaping, soothing hand massage, and clean buff or polish finish.',
    duration: '35 mins',
    startingPrice: 300,
    priceLabel: 'Starting from ₹300 (Placeholder)',
    isPlaceholderPrice: true,
    popular: true,
    image: '/images/simran-sample-manicure-nails-01.jpg',
    imageAlt: 'Manicure hand and nail care over warm cream marble surface',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-pedicure',
    name: 'Relaxing Spa Pedicure',
    category: 'Nails',
    description:
      'Soothing foot soak, heel smoothing, nail shaping, scrub, and lower-leg massage to revive tired feet.',
    duration: '45 mins',
    startingPrice: 450,
    priceLabel: 'Starting from ₹450 (Placeholder)',
    isPlaceholderPrice: true,
    image: '/images/simran-sample-pedicure-nails-02.jpg',
    imageAlt: 'Precision nail shaping and pedicure care',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-hair-spa',
    name: 'Nourishing Hair Spa & Steamer',
    category: 'Spa',
    description:
      'Deep conditioning cream therapy paired with our rolling hooded hair steamer and relaxing scalp massage for soft, frizz-free hair.',
    duration: '50 mins',
    startingPrice: 600,
    priceLabel: 'Starting from ₹600 (Placeholder)',
    isPlaceholderPrice: true,
    popular: true,
    image: '/images/simran-sample-hair-spa-01.jpg',
    imageAlt: 'Warm candle-lit hair spa wash and scalp massage',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-head-massage',
    name: 'Soothing Head, Neck & Shoulder Massage',
    category: 'Spa',
    description:
      'Tension-melting warm oil massage to ease workday stress and nourish the scalp.',
    duration: '30 mins',
    startingPrice: 250,
    priceLabel: 'Starting from ₹250 (Placeholder)',
    isPlaceholderPrice: true,
    image: '/images/simran-sample-hair-spa-01.jpg',
    imageAlt: 'Relaxing scalp and spa massage therapy',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real salon work)',
  },
  {
    id: 'srv-bridal-prep',
    name: 'Bridal & Wedding Event Preparation',
    category: 'Bridal',
    description:
      'Custom bridal beauty prep, glow facial, full-body waxing, brow shaping, manicure/pedicure, and event-day readiness guided by Karishma mam.',
    duration: '2.5 hrs',
    startingPrice: 2500,
    priceLabel: 'Starting from ₹2,500 (Placeholder)',
    isPlaceholderPrice: true,
    popular: true,
    image: '/images/simran-sample-bridal-makeup-01.jpg',
    imageAlt: 'Indian bride receiving detailed bridal lip and beauty preparation',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real bridal portfolio)',
  },
  {
    id: 'srv-party-ready',
    name: 'Wedding Guest & Party Styling',
    category: 'Bridal',
    description:
      'Blowout styling, saree/dupatta pinning, and polished festive beauty look for sangeet, reception, or family celebrations.',
    duration: '90 mins',
    startingPrice: 1500,
    priceLabel: 'Starting from ₹1,500 (Placeholder)',
    isPlaceholderPrice: true,
    image: '/images/simran-sample-bridal-portrait-02.jpg',
    imageAlt: 'Soft festive bridal and party beauty portrait',
    isSampleImage: true,
    imageSourceNote: 'Sample image from Pinterest (replace with real bridal portfolio)',
  },
];

export const PACKAGES: SalonPackage[] = [
  {
    id: 'pkg-everyday-refresh',
    title: 'Everyday Fort Refresh',
    subtitle: 'Pocket-friendly monthly self-care',
    badge: 'Placeholder Offer',
    priceLabel: 'Starting from ₹999 (Placeholder)',
    startingPrice: 999,
    duration: '90 mins',
    includes: [
      'Eyebrow & upper-lip threading',
      'Express skin cleanup',
      'Hair wash & blowout finish',
    ],
    isPlaceholderOffer: true,
    image: '/images/simran-sample-facial-skincare-01.jpg',
    imageAlt: 'Refreshing skincare cleanup package',
    isSampleImage: true,
  },
  {
    id: 'pkg-party-glow',
    title: 'Festive & Party Ready',
    subtitle: 'Ideal for family functions & sangeet evenings',
    badge: 'Placeholder Offer',
    priceLabel: 'Starting from ₹2,200 (Placeholder)',
    startingPrice: 2200,
    duration: '2 hrs',
    includes: [
      'Rejuvenating glow facial',
      'Classic manicure & brow shaping',
      'Blowout & festive hair styling',
    ],
    isPlaceholderOffer: true,
    image: '/images/simran-sample-bridal-portrait-02.jpg',
    imageAlt: 'Festive and party-ready styling package',
    isSampleImage: true,
  },
  {
    id: 'pkg-bridal-prep',
    title: 'Pre-Bridal & Wedding Prep',
    subtitle: 'Customizable multi-step bridal care',
    badge: 'Placeholder Offer',
    priceLabel: 'Custom Quote · From ₹4,500 (Placeholder)',
    startingPrice: 4500,
    duration: 'Half Day / Split Visits',
    includes: [
      'Pre-bridal facial & hair spa with steamer',
      'Full body waxing & precision brow shaping',
      'Manicure, spa pedicure & wedding-day prep',
    ],
    isPlaceholderOffer: true,
    image: '/images/simran-sample-bridal-makeup-01.jpg',
    imageAlt: 'Bridal beauty preparation package',
    isSampleImage: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-maps-1',
    title: 'Main Styling Floor & Arched Mirrors',
    category: 'Parlour Interior',
    caption: 'Matte-black hydraulic chairs, cream marble tiles & blush-rose curtains at Bora Bazar St.',
    image: '/images/simran-parlour-interior-chairs-01.jpg',
    imageAlt:
      'Simran Beauty Parlour interior showing matte-black styling chairs, arched mirrors, cream marble walls, and blush curtains',
    isSampleImage: false,
    sourceLabel: 'Real Parlour Photo (Google Maps)',
  },
  {
    id: 'gal-maps-2',
    title: 'Private Wash Zone & Hair Steamer',
    category: 'Parlour Interior',
    caption: 'Our glossy cobalt-blue floor, rolling hair steamer, and curtained shampoo lounge.',
    image: '/images/simran-parlour-interior-washroom-02.jpg',
    imageAlt:
      'Simran Beauty Parlour full interior view showing cobalt blue floor, hair steamer, waiting bench, and curtained wash station',
    isSampleImage: false,
    sourceLabel: 'Real Parlour Photo (Google Maps)',
  },
  {
    id: 'gal-sample-1',
    title: 'Precision Haircut & Layers',
    category: 'Hair & Spa',
    caption: 'Everyday trims and layered styling for effortless movement.',
    image: '/images/simran-sample-haircut-styling-01.jpg',
    imageAlt: 'Sample haircut and styling photo',
    isSampleImage: true,
    sourceLabel: 'Sample Image (Pinterest)',
  },
  {
    id: 'gal-sample-2',
    title: 'Warm Glow Facial Care',
    category: 'Skin & Brows',
    caption: 'Gentle skin cleansing and relaxing facial massage.',
    image: '/images/simran-sample-facial-skincare-01.jpg',
    imageAlt: 'Sample facial treatment photo',
    isSampleImage: true,
    sourceLabel: 'Sample Image (Pexels via Pinterest)',
  },
  {
    id: 'gal-sample-3',
    title: 'Clean Brow Threading',
    category: 'Skin & Brows',
    caption: 'Neat eyebrow shaping tailored to your natural arch.',
    image: '/images/simran-sample-eyebrow-threading-01.jpg',
    imageAlt: 'Sample eyebrow threading photo',
    isSampleImage: true,
    sourceLabel: 'Sample Image (Pinterest)',
  },
  {
    id: 'gal-sample-4',
    title: 'Manicure & Nail Care',
    category: 'Nails',
    caption: 'Tidy cuticles, gentle hand care, and polished nails.',
    image: '/images/simran-sample-manicure-nails-01.jpg',
    imageAlt: 'Sample manicure nail care photo',
    isSampleImage: true,
    sourceLabel: 'Sample Image (Pinterest)',
  },
  {
    id: 'gal-sample-5',
    title: 'Indian Bridal Preparation',
    category: 'Bridal',
    caption: 'Warm, luminous bridal beauty and wedding prep.',
    image: '/images/simran-sample-bridal-makeup-01.jpg',
    imageAlt: 'Sample Indian bridal preparation photo',
    isSampleImage: true,
    sourceLabel: 'Sample Image (Pinterest)',
  },
  {
    id: 'gal-sample-6',
    title: 'Restorative Hair Spa',
    category: 'Hair & Spa',
    caption: 'Warm conditioning massage for soft, healthy hair.',
    image: '/images/simran-sample-hair-spa-01.jpg',
    imageAlt: 'Sample hair spa wash-basin massage photo',
    isSampleImage: true,
    sourceLabel: 'Sample Image (Pinterest)',
  },
];

// No stock/AI photos of people used for staff — neutral monogram cards + editable placeholders
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-karishma',
    name: 'Karishma Mam',
    initials: 'KM',
    role: 'Owner & Lead Beautician',
    bio: 'Praised across Google Maps reviews for warm hospitality, fluent technique, approachable guidance, and personal attention to every client.',
    specialties: ['Bridal & Event Prep', 'Facials & Skin Care', 'Haircuts & Brow Shaping'],
    isPlaceholder: false,
    verifiedFromMaps: true,
  },
  {
    id: 'team-stylist-2',
    name: 'Senior Hair & Threading Stylist',
    initials: 'ST',
    role: 'Staff Slot (Placeholder — Add Name)',
    bio: 'Placeholder bio: Replace with your senior stylist’s real name, favourite treatments, and languages spoken.',
    specialties: ['Haircuts & Blowouts', 'Eyebrow Threading', 'Hair Spa'],
    isPlaceholder: true,
  },
  {
    id: 'team-stylist-3',
    name: 'Skin, Waxing & Nail Specialist',
    initials: 'SN',
    role: 'Staff Slot (Placeholder — Add Name)',
    bio: 'Placeholder bio: Replace with your beauty therapist’s real name and specialty services.',
    specialties: ['Manicure & Pedicure', 'Body Waxing', 'Facials'],
    isPlaceholder: true,
  },
];

// Strictly REAL reviews collected from Simran Beauty Parlour's Google Maps listing
export const REAL_REVIEWS: RealReview[] = [
  {
    id: 'rev-riya',
    author: 'Riya Mody',
    rating: 5,
    relativeDate: '5 months ago',
    text: 'Owner is very sweet and professional. Loved her work! Must visit. Her services are great and to the point.',
    priceTag: '₹200–400',
  },
  {
    id: 'rev-tulsi',
    author: 'Tulsi Totla',
    rating: 5,
    relativeDate: '7 months ago',
    text: 'Very good services! Karishma mam is very fluent and cooperative and does the procedure very efficiently. Had a wonderful experience.',
  },
  {
    id: 'rev-amala',
    author: 'doctor12 D (Dr. Amala)',
    rating: 5,
    relativeDate: 'Edited 6 months ago',
    text: 'Hello.. I am Dr Amala.. I got the best hair cut done.. Mam is very friendly and approachable.. best salon in South Mumbai.. My mother got done the best facial of her life.. Best service with affordable prices..',
  },
  {
    id: 'rev-shraddha',
    author: 'SONAWLE SHRADDHA',
    rating: 5,
    relativeDate: '9 months ago',
    text: 'Experience were too good & satisfying.. & the owner herself is too kind..',
    serviceTags: ['Bridal services', 'Wedding & event prep', 'Haircut', 'Waxing', 'Eyebrow threading'],
  },
  {
    id: 'rev-ritu',
    author: 'Ritu Dahiya',
    rating: 5,
    relativeDate: '4 months ago',
    text: "I went for eyebrows threading. She did the job efficiently. The ambience was also good. I didn't try any other services, but I will try next time.",
    priceTag: '₹1–500',
    serviceTags: ['Hair threading'],
  },
  {
    id: 'rev-archana',
    author: 'Archana Salavi',
    rating: 5,
    relativeDate: '10 months ago',
    text: "A wonderful Beauty Parlour with friendly staff and great-quality services. Best part is that it's truly pocket-friendly. Definitely worth visiting.",
  },
  {
    id: 'rev-darshana',
    author: 'Darshana Jadhav',
    rating: 5,
    relativeDate: 'Edited 5 months ago',
    text: 'Wonderful experience. Good staff. Loved the haircut and services. Had a wonderful experience at Simran Beauty Parlour.',
  },
  {
    id: 'rev-nivedita',
    author: 'Nivedita Sakpal',
    rating: 5,
    relativeDate: '11 months ago',
    text: 'Nice and affordable services, hygienic place and easy location.',
  },
  {
    id: 'rev-humaira',
    author: 'Humaira Murghay',
    rating: 5,
    relativeDate: '10 months ago',
    text: 'Great service, great results, and great vibes.',
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    caption: 'Bright marble walls & fresh styling chairs ready for Tuesday walk-ins on Bora Bazar St.',
    tag: 'Real Parlour Photo',
    image: '/images/simran-parlour-interior-chairs-01.jpg',
    imageAlt: 'Inside Simran Beauty Parlour Fort Mumbai',
    isSampleImage: false,
  },
  {
    id: 'ig-2',
    caption: 'Sample bridal & wedding-prep inspiration — book your consultation with Karishma mam.',
    tag: 'Sample Post',
    image: '/images/simran-sample-bridal-makeup-01.jpg',
    imageAlt: 'Sample bridal beauty inspiration',
    isSampleImage: true,
  },
  {
    id: 'ig-3',
    caption: 'Sample glowing facial session for mid-week self-care in South Mumbai.',
    tag: 'Sample Post',
    image: '/images/simran-sample-facial-skincare-01.jpg',
    imageAlt: 'Sample facial skincare inspiration',
    isSampleImage: true,
  },
  {
    id: 'ig-4',
    caption: 'Curtained back shampoo lounge & steamer corner for calm hair spa visits.',
    tag: 'Real Parlour Photo',
    image: '/images/simran-parlour-interior-washroom-02.jpg',
    imageAlt: 'Back wash lounge inside Simran Beauty Parlour',
    isSampleImage: false,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-hours',
    question: 'What are your opening hours and weekly off?',
    answer:
      'We are open Tuesday through Sunday from 10:30 AM to 8:30 PM. We remain closed on Mondays.',
  },
  {
    id: 'faq-location',
    question: 'Where exactly in Fort is Simran Beauty Parlour located?',
    answer:
      'You will find us at Shop No 01, Bora Bazar Street, Borabazar Precinct, Fort, Mumbai 400001 (Plus Code: WRPP+V5), within easy reach of CSMT and Flora Fountain.',
  },
  {
    id: 'faq-walkin',
    question: 'Do I need an appointment or do you accept walk-ins?',
    answer:
      'Quick everyday services like eyebrow threading or waxing are often accommodated on walk-in, while haircuts, facials, hair spas, and bridal prep are best booked in advance by phone (080971 41342) or through our online appointment form.',
  },
  {
    id: 'faq-pricing',
    question: 'Are the prices shown on this demo website final?',
    answer:
      'No—while real Google Maps review tags show typical visits in the ₹1–500, ₹200–400, and ₹2,000–2,500 ranges, individual service rates shown here are clearly marked placeholders until updated by the owner. Call 080971 41342 for an exact quote.',
  },
  {
    id: 'faq-bridal',
    question: 'Do you handle bridal & wedding-event preparation?',
    answer:
      'Yes! Customers on Google Maps specifically highlight our wedding, event preparation, and bridal services. We recommend booking a pre-bridal consultation at least 2–3 weeks ahead.',
  },
];

export const TIME_SLOTS = [
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM',
];

export const OWNER_DEMO_CREDENTIALS = {
  email: 'owner@simranparlour.demo',
  passcode: 'simran2026',
  note: 'Demo credentials only — no backend server is connected.',
};

const todayIso = new Date().toISOString().split('T')[0];

export const INITIAL_SAMPLE_BOOKINGS: BookingRecord[] = [
  {
    id: 'SB-1041',
    customerName: 'Sneha Kulkarni',
    customerPhone: '+91 98201 00011',
    customerEmail: 'sneha.demo@example.com',
    serviceIds: ['srv-eyebrow-threading', 'srv-facial-glow'],
    serviceNames: ['Eyebrow Threading & Shaping', 'Rejuvenating Glow Facial'],
    stylistName: 'Karishma Mam',
    date: todayIso,
    timeSlot: '11:30 AM',
    notes: 'Sensitive skin — prefer gentle rose mask.',
    totalAmount: 750,
    paymentMethod: 'UPI (Demo)',
    paymentStatus: 'Demo Paid',
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'SB-1042',
    customerName: 'Meera Joshi',
    customerPhone: '+91 98201 00022',
    customerEmail: 'meera.demo@example.com',
    serviceIds: ['srv-haircut', 'srv-hair-spa'],
    serviceNames: ['Signature Haircut & Finish', 'Nourishing Hair Spa & Steamer'],
    stylistName: 'Karishma Mam',
    date: todayIso,
    timeSlot: '03:30 PM',
    notes: 'Trim split ends, keep length.',
    totalAmount: 850,
    paymentMethod: 'Pay at Parlour',
    paymentStatus: 'Pay at Visit',
    status: 'Pending',
    createdAt: new Date(Date.now() - 43200000).toISOString(),
  },
  {
    id: 'SB-1043',
    customerName: 'Pooja Sawant',
    customerPhone: '+91 98201 00033',
    customerEmail: 'pooja.demo@example.com',
    serviceIds: ['srv-bridal-prep'],
    serviceNames: ['Bridal & Wedding Event Preparation'],
    stylistName: 'Karishma Mam',
    date: todayIso,
    timeSlot: '05:00 PM',
    notes: 'Sangeet trial & pre-bridal planning.',
    totalAmount: 2500,
    paymentMethod: 'Card (Demo)',
    paymentStatus: 'Demo Paid',
    status: 'Completed',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 'SB-1044',
    customerName: 'Ananya Deshmukh',
    customerPhone: '+91 98201 00044',
    customerEmail: 'ananya.demo@example.com',
    serviceIds: ['srv-manicure', 'srv-pedicure'],
    serviceNames: ['Classic Manicure & Cuticle Care', 'Relaxing Spa Pedicure'],
    stylistName: 'Skin, Waxing & Nail Specialist',
    date: todayIso,
    timeSlot: '06:30 PM',
    totalAmount: 750,
    paymentMethod: 'UPI (Demo)',
    paymentStatus: 'Demo Refunded',
    status: 'Cancelled',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
  },
];
