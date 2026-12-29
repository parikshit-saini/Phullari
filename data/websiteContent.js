/**
 * All website copy lives here (from docs/CONTENT_STRATEGY.md).
 * Replace every value marked PLACEHOLDER before launch.
 */

export const site = {
  name: 'Phullari Homestay',
  legalName: 'Phullari Hospitality Service', // shown in the footer copyright line
  shortName: 'Phullari',
  tagline: 'A little distance from everything.',
  url: 'https://www.phullarihomestay.com', // PLACEHOLDER: production domain
  locality: 'Kanatal',
  region: 'Uttarakhand',
  country: 'IN',
};

export const contact = {
  // Digits only for WhatsApp (country code first).
  phoneDisplay: '+91 88604 88709',
  phoneHref: 'tel:+918860488709',
  whatsappNumber: '918860488709',
  email: 'phullari@gmail.com',
  addressLines: ['Phullari Homestay', 'Kanatal, Tehri Garhwal', 'Uttarakhand, India'],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/phullari_homestay/' },
    { label: 'Facebook', href: 'https://www.facebook.com/phullarihomestay/' },
  ],
  isPlaceholder: false,
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Stay', href: '/stay' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Location', href: '/location' },
  { label: 'Contact', href: '/contact' },
];

/** Hero copy and SEO for each inner page. */
export const pages = {
  about: {
    label: 'About Us',
    lead: 'Our story,',
    accent: 'rooted in the hills.',
    intro: 'A small homestay on a Kanatal hillside, built around stillness, open land and time together.',
    seoTitle: 'About Us',
    seoDescription:
      'The story of Phullari Homestay in Kanatal, Uttarakhand: a small hillside retreat of traditional mud rooms, a private cottage and open farmland.',
  },
  stay: {
    label: 'Stay With Us',
    lead: 'Mud rooms &',
    accent: 'a private cottage.',
    intro: 'Four traditionally styled mud rooms and one independent cottage, all opening onto the same peaceful hillside.',
    seoTitle: 'Stay: Mud Rooms & Private Cottage',
    seoDescription:
      'Stay in one of four traditional mud rooms (sharing three common washrooms) or an independent private cottage at Phullari Homestay, Kanatal.',
  },
  experiences: {
    label: 'Experiences & Activities',
    lead: 'Slow days,',
    accent: 'open skies.',
    intro: 'Farmland to wander, forest trails to walk, a lawn to play on and a cozy common room for the evenings.',
    seoTitle: 'Experiences & Activities',
    seoDescription:
      'Farmland walks, forest treks, an open lawn, badminton, outdoor seating with mountain views and a common room with a mini theatre, books and games at Phullari Homestay.',
  },
  gallery: {
    label: 'Gallery',
    lead: 'Every season',
    accent: 'tells a story.',
    intro: 'Our rooms, the common room, forest treks and every season on the hillside. These are real moments from Phullari through the year.',
    seoTitle: 'Gallery: Seasonal Photographs',
    seoDescription:
      'Photographs of Phullari Homestay in Kanatal through spring, summer, autumn and winter: mountain views, gardens, rooms and outdoor spaces.',
  },
  location: {
    label: 'Location & How to Reach',
    lead: 'Finding your way',
    accent: 'to Kanatal.',
    intro: 'Where we are, how to get here, and what to expect on the short walk down from the road.',
    seoTitle: 'Location & How to Reach',
    seoDescription:
      'How to reach Phullari Homestay in Kanatal, Uttarakhand by road, rail and air, plus parking and walking-access information.',
  },
  contact: {
    label: 'Contact & Reservations',
    lead: 'Let’s plan',
    accent: 'your stay.',
    intro: 'Send us your dates and we’ll get back to you with availability.',
    seoTitle: 'Contact & Reservations',
    seoDescription:
      'Enquire about a stay at Phullari Homestay, Kanatal. Send your dates by WhatsApp or email, or call us directly.',
  },
};

export const hero = {
  // Visually hidden page heading (slide titles change, the h1 stays stable for SEO).
  srTitle: 'Phullari Homestay: a peaceful Himalayan homestay in Kanatal, Uttarakhand',
  autoplayMs: 6500,
  /** Slide copy. Images for each slide live in data/images.js → heroSlides (same order). */
  slides: [
    {
      label: 'Kanatal · Uttarakhand',
      lead: 'Find your peace',
      accent: 'in the heart of the Himalayas.',
      text: 'Escape the ordinary. Wake to wide valley views, earthy mud-walled rooms and the kind of quiet only the mountains can offer.',
      primary: { label: 'Discover Phullari', href: '#welcome' },
      secondary: { label: 'Explore Your Stay', href: '/stay' },
      card: { title: 'Valley View / Sunset View', sub: 'From the outdoor seating' },
    },
    {
      label: 'Stay With Us',
      lead: 'Mud walls,',
      accent: 'mountain air.',
      text: 'Four traditionally styled mud rooms and one independent cottage, set on a quiet hillside above the valley.',
      primary: { label: 'Explore Your Stay', href: '/stay' },
      secondary: { label: 'Plan Your Stay', href: '/contact' },
      card: { title: 'The stay', sub: 'Mud rooms & a private cottage' },
    },
    {
      label: 'Movie Nights',
      lead: 'Films, books',
      accent: 'and a glowing room.',
      text: 'When the evening cools, gather in the glass-walled common room for a film on the projector, a board game or a quiet read.',
      primary: { label: 'See the Common Room', href: '/experiences#common-room' },
      secondary: { label: 'Plan Your Stay', href: '/contact' },
      card: { title: 'Movie nights', sub: 'In the common room' },
    },
    {
      label: 'Slow Mornings',
      lead: 'Mornings worth',
      accent: 'waking up for.',
      text: 'Watch first light spill across the valley from the outdoor seating, with nowhere you need to be.',
      primary: { label: 'See Experiences', href: '/experiences' },
      secondary: { label: 'Plan Your Stay', href: '/contact' },
      card: { title: 'Sunrise', sub: 'Over the valley' },
    },
    {
      label: 'Summer',
      lead: 'Gardens in',
      accent: 'full bloom.',
      text: 'Climbing roses, open lawns and farmland made for wandering. Summer at Phullari is all colour and long afternoons.',
      primary: { label: 'View the Gallery', href: '/gallery' },
      secondary: { label: 'Plan Your Stay', href: '/contact' },
      card: { title: 'The gardens', sub: 'Roses & open lawns' },
    },
    {
      label: 'Winter',
      lead: 'Snow on',
      accent: 'the hillside.',
      text: 'Every season brings a different Phullari. Crisp skies, snowy terraces and clear views of the ranges.',
      primary: { label: 'Plan Your Stay', href: '/contact' },
      secondary: { label: 'How to Reach', href: '/location' },
      card: { title: 'Winter', sub: 'Snowy terraces' },
    },
  ],
};

export const intro = {
  label: 'Welcome to Phullari',
  headingLead: 'A quiet home',
  headingAccent: 'above the valley.',
  body: 'Tucked into the hillside of Kanatal, Phullari is a small mountain homestay surrounded by open farmland and far-reaching Himalayan views. There is no rush here and no crowd. You’ll find warm mud-walled rooms, a lawn to stretch out on and long, unhurried hours with the people you came with.',
  note: 'Small by design. Peaceful by nature.',
  link: { label: 'Read our story', href: '/about' },
};

export const facts = [
  { value: '4', label: 'Traditional mud rooms' },
  { value: '1', label: 'Independent private cottage' },
  { value: '3', label: 'Shared washrooms for the mud rooms' },
  { value: '4', label: 'Seasons worth returning for' },
];

export const about = {
  label: 'Our Story',
  headingLead: 'Rooted in the land,',
  headingAccent: 'made for slowing down.',
  paragraphs: [
    'Phullari began with a simple idea: that a mountain holiday should feel like a mountain holiday. Instead of a hotel block, we built a handful of traditionally styled mud rooms and a single private cottage, then left the rest of the land open: farmland, a wide lawn and quiet corners to sit and look out at the hills.',
    'We keep things small so that the place stays peaceful and every guest has room to breathe. Come for the views. Stay for the slow mornings, the games on the lawn and the conversations that run late in the common room.',
  ],
  values: ['Stay small', 'Build with the land', 'Make time for each other'],
};

export const stay = {
  label: 'Stay With Us',
  headingLead: 'Two ways to',
  headingAccent: 'call the mountains home.',
  intro: 'Choose the earthy charm of our traditional mud rooms or the privacy of an independent cottage. Both open onto the same peaceful hillside.',
  options: [
    {
      id: 'mud-rooms',
      imageKey: 'mudRooms',
      eyebrow: '4 Rooms',
      name: 'The Mud Rooms',
      tagline: 'Rustic, earthy, wonderfully cozy',
      description:
        'Four traditionally styled rooms with thick mud walls and a warm, natural character. They’re ideal for families and groups who want to stay close together while keeping a space of their own.',
      details: ['4 cozy rooms', 'Traditional mud-house styling', '3 common washrooms, shared and outside the rooms'],
      cta: 'Enquire about the Mud Rooms',
      preference: 'Mud Rooms',
      airbnb: 'https://www.airbnb.co.in/rooms/34500779',
    },
    {
      id: 'cottage',
      imageKey: 'cottage',
      eyebrow: '1 Cottage',
      name: 'The Private Cottage',
      tagline: 'Your own quiet corner of the hillside',
      description:
        'An independent cottage set apart for guests who want a little more privacy. It suits couples, or anyone who wants a peaceful base of their own.',
      details: ['Independent, standalone cottage', 'Additional privacy', 'Peaceful mountain retreat'],
      cta: 'Enquire about the Cottage',
      preference: 'Private Cottage',
      airbnb: 'https://www.airbnb.co.in/rooms/630675319065029892',
    },
  ],
  moreLink: { label: 'See the rooms', href: '/stay' },
  detailsLabel: 'Around the rooms',
  detailsLead: 'Stone, timber',
  detailsAccent: 'and climbing roses.',
  goodToKnow: [
    {
      icon: 'Bath',
      title: 'Shared washrooms',
      text: 'The four mud rooms share three common washrooms, located just outside the rooms. They do not have attached washrooms.',
    },
    {
      icon: 'Footprints',
      title: 'A short walk from the road',
      text: 'Parking is along the main road. From there, a short downhill path with a few stairs leads to the property, and the same path is climbed on the way back.',
      link: { label: 'Arrival details', href: '/location#arriving' },
    },
  ],
  notice: {
    title: 'Good to know',
    body: 'The four mud rooms share three common washrooms, located just outside the rooms. They do not have attached washrooms.',
  },
};

export const experiences = {
  label: 'Experiences',
  headingLead: 'Days spent',
  headingAccent: 'outdoors, together.',
  intro: 'At Phullari, the best plans are the simple ones: a game on the lawn, a walk along the fields and a long sit with a view.',
  items: [
    { imageKey: 'farmland', title: 'Expansive Farmland', text: 'Wander through open fields that roll gently down the hillside. Fresh air, open sky and plenty of room to roam.' },
    { imageKey: 'lawn', title: 'Open Lawn', text: 'A wide green lawn for morning stretches, afternoon naps in the sun and children with energy to spare.' },
    { imageKey: 'badminton', title: 'Badminton Area', text: 'Pick up a racquet and start a friendly match with the mountains as your backdrop.' },
    { imageKey: 'seating', title: 'Outdoor Seating', text: 'Find a quiet seat, settle in and let the hours drift by with a book or good company.' },
    { imageKey: 'views', title: 'Mountain & Valley Views', text: 'Watch light move across the valley from morning to evening. It never looks the same twice.' },
    { imageKey: 'trekking', title: 'Forest Treks', text: 'Set out on foot from the hillside along forest trails and open ridges, with wide views across the ranges.' },
  ],
};

export const experiencesMore = { label: 'Explore all experiences', href: '/experiences' };

export const ctaBand = {
  lead: 'Your mountain escape',
  accent: 'begins here.',
  text: 'Tell us your dates and who\u2019s coming along. We\u2019ll take care of the rest.',
  cta: { label: 'Plan Your Stay', href: '/contact' },
};

export const commonRoom = {
  label: 'The Common Room',
  headingLead: 'When the evening',
  headingAccent: 'draws everyone in.',
  body: 'As the mountain air cools, the common room becomes the heart of the house. It’s a cozy shared space to watch a film, lose yourself in a book or turn a board game into a family tournament.',
  features: [
    { icon: 'Clapperboard', title: 'Mini Theatre', text: 'Movie nights with everyone you came with.' },
    { icon: 'BookOpen', title: 'Books & Reading Corner', text: 'A quiet nook for slow reading.' },
    { icon: 'Dices', title: 'Indoor Games', text: 'Friendly competition for all ages.' },
    { icon: 'Sofa', title: 'Comfortable Seating', text: 'Sink in and stay a while.' },
  ],
};

export const moment = {
  lead: 'Sometimes, all you need is',
  accent: 'a little distance from everything.',
  sub: 'Mountain air, open land and the people who matter most.',
};

export const gallery = {
  label: 'Gallery',
  headingLead: 'Seasons in',
  headingAccent: 'Kanatal.',
  intro: 'Spring blossom, summer roses, golden autumn sunrises and winter snow. Here’s a glimpse of life on the hillside.',
  teaserLabel: 'Through the seasons',
  teaserLead: 'Life on',
  teaserAccent: 'the hillside.',
  allLabel: 'All photos',
};

export const location = {
  label: 'Location',
  headingLead: 'Find us in',
  headingAccent: 'Kanatal, Uttarakhand.',
  intro: 'Kanatal is a quiet hill destination in the Tehri Garhwal district of Uttarakhand, set along the road between Chamba and Mussoorie. It’s known for its forested slopes, open valleys and views of the Himalayan ranges. It’s a peaceful alternative to busier hill stations.',
  routes: [
    { icon: 'Car', title: 'By road', text: 'Kanatal is reached by road through the hills of Garhwal, including the Chamba–Mussoorie route. We’ll share the exact location and directions when you book.' },
    { icon: 'TrainFront', title: 'By train', text: 'Dehradun and Rishikesh are the nearest major railway towns. From there, continue by taxi or private vehicle.' },
    { icon: 'Plane', title: 'By air', text: 'Jolly Grant Airport in Dehradun is the nearest airport, with onward travel by road.' },
  ],
  access: {
    title: 'Arriving at Phullari',
    body: 'Parking is available along the main road. From there, guests take a short downhill walk with a few stairs to reach the property. The same path needs to be climbed when returning to the parking area.',
    help: 'If anyone in your group has limited mobility, or you’re carrying heavy luggage, please let us know before you arrive so we can help you plan.',
    steps: ['Park along the main road', 'Short downhill path with a few stairs', 'Arrive at Phullari'],
  },
  // PLACEHOLDER: paste the Google Maps "Embed a map" src here once available.
  mapEmbedSrc: '',
};

export const reservation = {
  label: 'Reservations',
  headingLead: 'Your mountain escape',
  headingAccent: 'begins here.',
  body: 'Tell us when you’d like to visit and who’s coming along. We’ll get back to you with availability and everything you need to plan your stay.',
  preferences: ['Mud Rooms', 'Private Cottage', 'Not sure yet'],
};

export const footer = {
  description:
    'A small Himalayan homestay in Kanatal, Uttarakhand, with traditional mud rooms, a private cottage and open farmland made for slowing down.',
  columns: [
    { title: 'Explore', links: navLinks.slice(1) },
    {
      title: 'Stay',
      links: [
        { label: 'The Mud Rooms', href: '/stay#mud-rooms' },
        { label: 'The Private Cottage', href: '/stay#cottage' },
        { label: 'Good to know', href: '/stay#good-to-know' },
      ],
    },
    {
      title: 'Experiences',
      links: [
        { label: 'Farmland & Lawn', href: '/experiences' },
        { label: 'Badminton', href: '/experiences' },
        { label: 'Common Room', href: '/experiences#common-room' },
      ],
    },
  ],
};

export const seo = {
  title: 'Phullari Homestay, Kanatal | Mud House Stay & Private Cottage in Uttarakhand',
  description:
    'A peaceful Himalayan homestay in Kanatal, Uttarakhand, with traditional mud rooms, a private cottage, open farmland, a lawn, badminton and a cozy common room. Plan your mountain stay.',
  keywords: [
    'homestay in Kanatal',
    'Kanatal homestay',
    'mud house stay Uttarakhand',
    'private cottage Kanatal',
    'Himalayan homestay Uttarakhand',
    'farm stay Uttarakhand',
    'peaceful mountain stay Tehri Garhwal',
  ],
  ogTitle: 'Phullari Homestay: A little distance from everything',
  ogDescription: 'Traditional mud rooms, a private cottage and open farmland in Kanatal, Uttarakhand.',
};
