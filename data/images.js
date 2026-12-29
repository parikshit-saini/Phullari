/**
 * Central image registry: every photo on the site is referenced from here.
 * All photographs are of Phullari Homestay (supplied by the owners, Dec 2026).
 *
 *   public/images/photos/  portrait originals, resized to 2000px (cards, gallery)
 *   public/images/wide/    16:9 crops of the same photos (banners and heroes)
 *
 * Fields:
 *   position  CSS object-position used when an image is cropped
 *   mobile    optional portrait version served on phones (art direction)
 *
 * ⚠️  OWNERS, PLEASE CONFIRM: `mudRooms` and `cottage` are our best reading
 *     of which building is which. Swap the files if it's the other way round.
 */

// next/image does not add basePath to src strings, so prefix it here (GitHub Pages sub-path).
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const p = (name) => `${base}/images/photos/${name}.jpg`;
const w = (name) => `${base}/images/wide/${name}.jpg`;
// Owner-supplied photos of the rooms, common room and treks (Dec 2026).
const h = (folder, n) => `${base}/images/hotel_images/${folder}/${folder}-${String(n).padStart(2, '0')}.jpg`;

/** Brand logo (registered mark), transparent PNGs made from the owner-supplied artwork. */
export const brandLogo = {
  src: `${base}/images/brand/phullari-logo.png`, // dark lettering, for light backgrounds
  lightSrc: `${base}/images/brand/phullari-logo-light.png`, // light lettering, for dark backgrounds and photos
  width: 720,
  height: 662,
};

export const images = {
  // ── Banners ─────────────────────────────────────────────
  hero: {
    src: w('spring-0534'),
    alt: 'Pink fruit blossom on the hillside as the sun sets behind Himalayan ridges',
    position: '50% 40%',
    mobile: { src: p('spring-0534'), position: '50% 30%' },
  },
  moment: { src: w('autumn-0416'), alt: 'The gazebo at Phullari framing a sunrise over the valley', position: '50% 55%' },
  ctaBand: { src: w('autumn-0321'), alt: 'Sunlit Himalayan peak in soft evening light', position: '50% 60%' },
  reservation: { src: w('autumn-0219'), alt: 'Roses in the garden at night with valley lights in the distance', position: '50% 50%' },

  // ── Page heroes ─────────────────────────────────────────
  pageAbout: { src: w('spring-0943'), alt: 'Stone houses at Phullari in golden late-afternoon light', position: '50% 55%' },
  pageStay: { src: w('summer-5813'), alt: 'Deep red roses climbing beside a stone wall and white wooden doors', position: '50% 50%' },
  pageExperiences: { src: w('summer-2022'), alt: 'Mountains and fields framed by a rose arch', position: '50% 50%' },
  pageGallery: { src: w('autumn-1371'), alt: 'The gazebo at sunrise with the valley in soft haze', position: '50% 50%' },
  pageLocation: { src: w('winter-peaks'), alt: 'Snow-covered terraces beneath rugged mountains in winter', position: '50% 45%' },
  pageContact: { src: w('autumn-0028'), alt: 'Guests in the gazebo as the sky turns orange at dusk', position: '50% 50%' },

  // ── Sections ────────────────────────────────────────────
  introMain: { src: p('autumn-0409'), alt: 'Golden sunrise clouds above the gazebo and the valley', position: '50% 60%' },
  introSecondary: { src: p('autumn-0366'), alt: 'Wooden birdhouse among pink roses on an earthen wall', position: '50% 50%' },
  about: { src: p('spring-0943'), alt: 'Stone houses and outdoor seating at Phullari in spring', position: '50% 70%' },
  aboutDetail: { src: p('summer-5813'), alt: 'Red roses climbing beside a stone wall and white wooden doors', position: '50% 50%' },

  mudRooms: { src: h('mud-rooms', 1), alt: 'Mud room with a double bed, striped throw and jute rug', position: '50% 55%' },
  cottage: { src: h('cottage', 0), alt: 'Private cottage bedroom with a pine ceiling and woven rug', position: '50% 60%' },

  farmland: { src: p('autumn-1318'), alt: 'Marigolds and green fields below forested mountains', position: '50% 55%' },
  lawn: { src: p('spring-0381'), alt: 'Green terraced lawn with wooden fencing under clear sky', position: '50% 65%' },
  badminton: { src: p('spring-0521'), alt: 'Open lawn scattered with clover', position: '50% 40%' },
  seating: { src: p('autumn-0497'), alt: 'Outdoor chairs under a pergola facing the mountains', position: '50% 65%' },
  views: { src: w('autumn-1463'), alt: 'A Himalayan peak glowing pink at sunset', position: '50% 40%' },
  trekking: { src: h('trekking', 3), alt: 'A hiker looking out over forested ridges and blue sky', position: '50% 45%' },

  commonRoom: { src: h('common-room', 9), alt: 'The common room with floor cushions, a live-edge table, books and a projector', position: '50% 60%' },
  location: { src: p('winter-cabin-2'), alt: 'Wooden cabin on a snowy slope under a blue winter sky', position: '50% 45%' },
};

/**
 * Home hero slider, one entry per slide (copy in websiteContent.js → hero.slides).
 *   bg    full-screen background (wide crop on desktop, portrait on phones)
 *   card  photo for that slide's card in the side carousel
 */
export const heroSlides = [
  {
    bg: { ...images.hero },
    card: { src: p('autumn-0309'), alt: 'Alpenglow on a peak seen from the covered seating', position: '50% 45%' },
  },
  {
    bg: {
      src: w('spring-0943'),
      alt: 'Stone houses at Phullari in golden late-afternoon light',
      position: '50% 55%',
      mobile: { src: p('spring-0943'), position: '50% 72%' },
    },
    card: { src: h('mud-rooms', 5), alt: 'A mud room with a checked bedspread and wooden shelf', position: '50% 55%' },
  },
  {
    bg: {
      src: h('common-room', 3),
      alt: 'The common room at dusk, with a projector on the live-edge table and the mountains beyond the glass',
      position: '50% 55%',
      mobile: { src: h('common-room', 3), position: '30% 50%' },
    },
    card: { src: h('common-room', 7), alt: 'The glass-walled common room glowing at night with a film on the projector screen', position: '50% 45%' },
  },
  {
    bg: {
      src: w('autumn-1371'),
      alt: 'The gazebo at sunrise with the valley in soft haze',
      position: '50% 55%',
      mobile: { src: p('autumn-1371'), position: '50% 45%' },
    },
    card: { src: p('autumn-0409'), alt: 'Golden sunrise clouds above the gazebo', position: '50% 50%' },
  },
  {
    bg: {
      src: w('summer-2022'),
      alt: 'Mountains and fields framed by a rose arch',
      position: '50% 50%',
      mobile: { src: p('summer-2022'), position: '50% 40%' },
    },
    card: { src: p('summer-1777'), alt: 'Day bed beneath an arch of climbing roses', position: '50% 60%' },
  },
  {
    bg: {
      src: w('winter-peaks'),
      alt: 'Snow-covered terraces beneath rugged mountains in winter',
      position: '50% 40%',
      mobile: { src: p('winter-peaks'), position: '50% 35%' },
    },
    card: { src: p('winter-cabin-1'), alt: 'Snowy path leading to the wooden cabin', position: '50% 50%' },
  },
];

/** Slideshow photos for each stay card (keys match stay.options[].id in websiteContent.js). */
export const roomPhotos = {
  'mud-rooms': [
    { src: h('mud-rooms', 1), alt: 'Mud room with a double bed, striped throw and jute rug', position: '50% 55%' },
    { src: h('mud-rooms', 5), alt: 'Mud room with a checked bedspread and a lantern above the bed', position: '50% 60%' },
    { src: h('mud-rooms', 6), alt: 'Mud room with a red-and-striped bed, wardrobe and fan', position: '50% 62%' },
    { src: h('mud-rooms', 8), alt: 'Bed beneath a shelf of copper bowls in a whitewashed mud room', position: '50% 60%' },
    { src: h('mud-rooms', 9), alt: 'Mud room in warm evening lamplight', position: '50% 60%' },
    { src: h('mud-rooms', 10), alt: 'Double bed with a woven wall hanging and lantern', position: '50% 60%' },
    { src: h('washrooms', 0), alt: 'Mud rooms washroom with a pine ceiling, slate-tiled walls, a geyser and a pedestal basin', position: '50% 55%' },
  ],
  cottage: [
    { src: h('cottage', 0), alt: 'Private cottage bedroom with a pine ceiling and woven rug', position: '50% 60%' },
    { src: h('cottage', 3), alt: 'Cottage bedroom with a patterned bedspread, round rug and hill views', position: '50% 60%' },
    { src: h('cottage', 2), alt: 'Cottage bed, wooden wardrobe and window onto the trees', position: '50% 62%' },
    { src: h('cottage', 4), alt: 'The cottage bed dressed in blue, with a pendant lamp above', position: '50% 62%' },
    { src: h('cottage', 1), alt: 'Cottage bed beside a window looking out to the mountains', position: '50% 55%' },
    { src: h('washrooms', 1), alt: 'Cottage washroom with a rain shower, geyser and a carved wooden mirror', position: '50% 50%' },
    { src: h('washrooms', 2), alt: 'Cottage washroom with dark walls, a pine ceiling and a window at the far end', position: '50% 55%' },
  ],
};

/** Photos shown in the "Around the property" strip on the Stay page. */
export const stayDetails = [
  { src: p('summer-1427'), alt: 'Pink roses climbing a stone wall beside a garden bench', caption: 'Stone walls & climbing roses', position: '50% 50%' },
  { src: p('summer-1363'), alt: 'Weathered blue table and chairs among red roses', caption: 'Garden tables', position: '50% 50%' },
  { src: p('spring-0386'), alt: 'Wooden cabin wall beneath a flowering tree', caption: 'Timber & blossom', position: '50% 70%' },
  { src: p('summer-1777'), alt: 'A day bed beneath an arch of climbing roses', caption: 'The rose arch', position: '50% 65%' },
];

/** Home-page teaser: a fan of five portrait photos. */
export const teaserImages = [
  { src: p('winter-cabin-1'), alt: 'Snow-covered path leading to the wooden cabin', position: '50% 50%' },
  { src: p('summer-1777'), alt: 'Day bed beneath an arch of climbing roses', position: '50% 55%' },
  { src: p('autumn-0409'), alt: 'Sunrise above the gazebo and the valley', position: '50% 55%' },
  { src: p('spring-0534'), alt: 'Pink blossom and a Himalayan sunset', position: '50% 35%' },
  { src: p('autumn-1442'), alt: 'A smiling cream-coloured dog on the hillside', position: '50% 55%' },
];

/** Full gallery, grouped by season (filters are built from `season`). */
export const galleryImages = [
  ...[
    [h('mud-rooms', 1), 1280, 960, 'Mud room', 'Mud room with a double bed, striped throw and jute rug'],
    [h('mud-rooms', 5), 960, 1280, 'Mud walls, warm light', 'Mud room with a checked bedspread and a lantern above the bed'],
    [h('mud-rooms', 6), 960, 1280, 'Room to unpack', 'Mud room with a wardrobe, bed and fan'],
    [h('mud-rooms', 8), 960, 1280, 'Copper and clay', 'Bed beneath a shelf of copper bowls in a whitewashed mud room'],
    [h('mud-rooms', 9), 960, 1280, 'Lamplight', 'Mud room in warm evening lamplight'],
    [h('cottage', 0), 960, 1280, 'The private cottage', 'Cottage bedroom with a pine ceiling and woven rug'],
    [h('cottage', 3), 960, 1280, 'Cottage mornings', 'Cottage bedroom with a patterned bedspread and round rug'],
    [h('cottage', 2), 960, 1280, 'Pine and plaster', 'Cottage bed, wooden wardrobe and window onto the trees'],
    [h('cottage', 4), 960, 1280, 'Ready for you', 'The cottage bed dressed in blue under a pendant lamp'],
  ].map(([src, width, height, caption, alt]) => ({ src, season: 'Rooms', caption, alt, width, height })),
  ...[
    [h('common-room', 9), 960, 1280, 'The common room', 'Floor cushions and a live-edge table in the common room'],
    [h('common-room', 0), 720, 1280, 'Movie night', 'A film playing on the projector screen at night'],
    [h('common-room', 2), 672, 887, 'Tea and a film', 'Two cups of tea in front of the projector screen'],
    [h('common-room', 3), 1280, 1280, 'Dusk through the glass', 'Cushioned seating facing glass walls and the mountains at dusk'],
    [h('common-room', 7), 958, 1280, 'Lit up at night', 'The glass-walled common room glowing at night with a film on screen'],
    [h('common-room', 8), 960, 1280, 'Evening glow', 'Guests in the common room as the sky fades outside'],
    [h('common-room', 10), 960, 1280, 'Window seat', 'A day bed by a big window looking out at the mountains'],
    [h('common-room', 13), 1156, 867, 'Books and cushions', 'Bookshelf, framed photos and cushions in the common room'],
    [h('common-room', 4), 960, 1280, 'House guard', 'A Labrador sitting on the rug by the glass doors at night'],
    [h('common-room', 1), 720, 1280, 'Reading corner', 'Low seating, a lamp and a shelf of books'],
  ].map(([src, width, height, caption, alt]) => ({ src, season: 'Common Room', caption, alt, width, height })),
  ...[
    [h('trekking', 3), 1024, 1280, 'Above the forest', 'A hiker looking out over forested ridges'],
    [h('trekking', 0), 960, 1280, 'Forest trail', 'A hiker on a leaf-covered trail through the forest'],
    [h('trekking', 2), 960, 1280, 'Into the green', 'Two friends on a narrow trail through dense greenery'],
    [h('trekking', 1), 720, 1280, 'Walking into the mist', 'A hiker walking towards a lone tree in the mist'],
  ].map(([src, width, height, caption, alt]) => ({ src, season: 'Trekking', caption, alt, width, height })),
  ...[
    [h('washrooms', 0), 960, 1280, 'Washroom', 'Mud rooms washroom with a pine ceiling, slate-tiled walls, a geyser and a pedestal basin'],
    [h('washrooms', 1), 960, 1280, 'Hot water and a rain shower', 'Cottage washroom with a rain shower, geyser and a carved wooden mirror'],
    [h('washrooms', 2), 960, 1280, 'Clean and bright', 'Long cottage washroom with dark walls, a pine ceiling and a window at the far end'],
  ].map(([src, width, height, caption, alt]) => ({ src, season: 'Washrooms', caption, alt, width, height })),
  { src: p('spring-0534'), season: 'Spring', caption: "Blossom at sunset", alt: "Pink fruit blossom on the hillside with the sun setting behind Himalayan ridges", width: 1125, height: 2000 },
  { src: p('spring-0932'), season: 'Spring', caption: "Stone walls, slate roof", alt: "Traditional stone house with a slate roof framed by spring blossom", width: 1125, height: 2000 },
  { src: p('spring-0527'), season: 'Spring', caption: "The wooden cabin", alt: "Wooden cabin with white steps, wrapped in climbing greenery", width: 1125, height: 2000 },
  { src: p('spring-0381'), season: 'Spring', caption: "Terraced lawns", alt: "Green terraced lawns and wooden fencing under a clear spring sky", width: 1125, height: 2000 },
  { src: p('spring-0943'), season: 'Spring', caption: "Golden hour at home", alt: "Stone houses and outdoor seating glowing in late-afternoon light", width: 1125, height: 2000 },
  { src: p('spring-0538'), season: 'Spring', caption: "A friendly local", alt: "A cream-coloured dog on the hillside beside a blossoming branch, peaks beyond", width: 1125, height: 2000 },
  { src: p('spring-0288'), season: 'Spring', caption: "Glass and garden", alt: "A glass-fronted room with a red frame and terraces behind", width: 1125, height: 2000 },
  { src: p('spring-0521'), season: 'Spring', caption: "Clover underfoot", alt: "A lawn scattered with white clover flowers", width: 1125, height: 2000 },
  { src: p('spring-0304'), season: 'Spring', caption: "Open hillside", alt: "Wide grassy terraces stretching across the hillside", width: 1125, height: 2000 },
  { src: p('spring-0386'), season: 'Spring', caption: "Timber and blossom", alt: "Wooden cabin wall beneath a flowering tree", width: 1125, height: 2000 },
  { src: p('spring-0528'), season: 'Spring', caption: "Afternoon on the lawn", alt: "A dog resting on the lawn in front of the wooden cabin", width: 1125, height: 2000 },
  { src: p('spring-0483'), season: 'Spring', caption: "Night blossom", alt: "A single white blossom on a bare branch at night", width: 1125, height: 2000 },
  { src: p('summer-1777'), season: 'Summer', caption: "The rose arch", alt: "A cushioned day bed beneath an arch of climbing roses, with mountains behind", width: 1125, height: 2000 },
  { src: p('summer-5813'), season: 'Summer', caption: "Roses at the door", alt: "Deep red roses climbing beside a stone wall and white wooden doors", width: 1500, height: 2000 },
  { src: p('summer-1427'), season: 'Summer', caption: "Climbing roses", alt: "Pink roses climbing a stone wall beside a garden bench", width: 1125, height: 2000 },
  { src: p('summer-2022'), season: 'Summer', caption: "Framed by roses", alt: "Valley and mountains seen through a rose arch over a day bed", width: 1125, height: 2000 },
  { src: p('summer-1469'), season: 'Summer', caption: "Up the white stairs", alt: "Glass-fronted room above red roses and outdoor tables", width: 1125, height: 2000 },
  { src: p('summer-1783'), season: 'Summer', caption: "Roses and timber", alt: "Rose bushes along a fence with a wooden hut on the slope above", width: 1125, height: 2000 },
  { src: p('summer-1361'), season: 'Summer', caption: "Under a full moon", alt: "Stone house wrapped in roses under a moonlit night sky", width: 1125, height: 2000 },
  { src: p('summer-1363'), season: 'Summer', caption: "Evening in the garden", alt: "A weathered blue table and chairs among red roses at dusk", width: 1500, height: 2000 },
  { src: p('summer-2027'), season: 'Summer', caption: "A wall of roses", alt: "A tall rose bush in full bloom between white curtains", width: 1125, height: 2000 },
  { src: p('summer-1445'), season: 'Summer', caption: "Roses by the stairs", alt: "Red roses at the foot of white stairs beside a stone wall", width: 1125, height: 2000 },
  { src: p('summer-1459'), season: 'Summer', caption: "Glass and roses", alt: "Glass-fronted room reached by white stairs, roses below", width: 1125, height: 2000 },
  { src: p('summer-1431'), season: 'Summer', caption: "Petals on the table", alt: "Pink roses above a weathered blue garden table", width: 1125, height: 2000 },
  { src: p('summer-1786'), season: 'Summer', caption: "Summer bloom", alt: "Climbing roses with a wooden hut on the hillside behind", width: 1125, height: 2000 },
  { src: p('summer-2026'), season: 'Summer', caption: "Along the fence", alt: "Pink roses spilling along a wooden fence on the lawn", width: 1125, height: 2000 },
  { src: p('autumn-0416'), season: 'Autumn', caption: "First light", alt: "The gazebo framing a sunrise over the valley", width: 1125, height: 2000 },
  { src: p('autumn-1318'), season: 'Autumn', caption: "Marigold season", alt: "Marigolds and green fields below forested mountains", width: 1125, height: 2000 },
  { src: p('autumn-0309'), season: 'Autumn', caption: "Peak in pink", alt: "Alpenglow on a mountain peak, seen from the covered seating area", width: 1125, height: 2000 },
  { src: p('autumn-0487'), season: 'Autumn', caption: "Roses and ridgelines", alt: "Pink roses in front of the gazebo and a jagged mountain ridge", width: 1125, height: 2000 },
  { src: p('autumn-0028'), season: 'Autumn', caption: "Dusk conversations", alt: "Guests seated in the gazebo as the sky turns orange at dusk", width: 1122, height: 2000 },
  { src: p('autumn-1442'), season: 'Autumn', caption: "Our welcome committee", alt: "A smiling cream-coloured dog sitting on the hillside", width: 1125, height: 2000 },
  { src: p('autumn-0409'), season: 'Autumn', caption: "Sunrise over the gazebo", alt: "Golden clouds and sunrise above the gazebo and valley", width: 1125, height: 2000 },
  { src: p('autumn-1408'), season: 'Autumn', caption: "Fire and moonlight", alt: "Outdoor seating by a small fire under a moonlit sky", width: 1125, height: 2000 },
  { src: p('autumn-0366'), season: 'Autumn', caption: "Little details", alt: "A wooden birdhouse hanging among pink roses on an earthen wall", width: 1125, height: 2000 },
  { src: p('autumn-1463'), season: 'Autumn', caption: "Alpenglow", alt: "A mountain glowing pink at sunset beyond the outdoor tables", width: 1125, height: 2000 },
  { src: p('autumn-0497'), season: 'Autumn', caption: "Seats with a view", alt: "Outdoor chairs and table under a pergola facing the mountains", width: 1125, height: 2000 },
  { src: p('autumn-1371'), season: 'Autumn', caption: "Morning stillness", alt: "The gazebo at sunrise with the valley in soft haze", width: 1125, height: 2000 },
  { src: p('autumn-0321'), season: 'Autumn', caption: "Moonrise", alt: "A full moon rising above a sunlit mountain peak", width: 1125, height: 2000 },
  { src: p('autumn-0219'), season: 'Autumn', caption: "Night garden", alt: "Pink roses in the garden at night, valley lights in the distance", width: 1125, height: 2000 },
  { src: p('winter-peaks'), season: 'Winter', caption: "Snow on the terraces", alt: "Snow-covered terraces beneath rugged mountains on a clear winter day", width: 900, height: 2000 },
  { src: p('winter-cabin-1'), season: 'Winter', caption: "Snowy path", alt: "A snow-covered path leading down to the wooden cabin", width: 900, height: 2000 },
  { src: p('winter-sunset-1'), season: 'Winter', caption: "Winter sunset", alt: "The sun setting over snow-covered lawns and the valley", width: 900, height: 2000 },
  { src: p('winter-cabin-2'), season: 'Winter', caption: "After the snowfall", alt: "The wooden cabin on a snowy slope under blue sky", width: 903, height: 2000 },
  { src: p('winter-sunset-2'), season: 'Winter', caption: "Last light on snow", alt: "Snowy garden terraces at sunset", width: 903, height: 2000 },
];
