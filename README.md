# Phullari Homestay: Website

A premium, multi-page Next.js website for Phullari Homestay, Kanatal (Uttarakhand).

**Pages:** `/` Home · `/about` · `/stay` · `/experiences` · `/gallery` · `/location` · `/contact`

- **Stack:** Next.js 15 (App Router) · React 19 · SCSS Modules · Framer Motion · Lucide React
- **Fonts:** Cormorant Garamond + Manrope, self-hosted via Fontsource (no external font requests)
- **Content & strategy:** see [`docs/CONTENT_STRATEGY.md`](docs/CONTENT_STRATEGY.md)

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 18.18+ (20 LTS recommended).

## Project structure

```
app/
  layout.jsx          Root layout: fonts, Header, Footer, default SEO metadata
  template.jsx        Soft fade between pages
  page.jsx            Home (+ LodgingBusiness JSON-LD)
  about/ stay/ experiences/ gallery/ location/ contact/   one page.jsx each, with its own metadata
  not-found.jsx       404 page
  globals.scss        Reset & base styles
  sitemap.js, robots.js
lib/
  seo.js              pageMetadata() helper + route list for the sitemap
components/
  Header/  Hero/  Introduction/  About/  StaySection/  ExperienceSection/
  CommonRoom/  Moment/  Gallery/ (+ Lightbox)  Location/  Reservation/  Footer/
  PageHero/  CtaBand/  GalleryTeaser/  StayDetails/
  ui/                 Reusable: Button, Photo, Reveal/RevealGroup, SectionHeading
styles/
  _variables.scss     Colours, type, spacing, radii, easing
  _responsive.scss    Breakpoint mixins (up / down / hover / reduced-motion)
  _mixins.scss        container, section, eyebrow, display, glass, zoom-image...
  _typography.scss    Global type rules
  _animations.scss    Keyframes + reduced-motion overrides
  _abstracts.scss     Forwards the above → `@use 'abstracts' as *;` in modules
data/
  websiteContent.js   ALL copy, contact details, SEO
  images.js           ALL image paths, crops + alt text (single place to swap photos)
public/
  images/photos/      Phullari photos, resized to 2000px (portrait)
  images/wide/        16:9 crops of selected photos for banners
```

## Before launch: checklist

1. **Contact details:** in `data/websiteContent.js` → `contact`: phone, WhatsApp number (digits only, with country code), email and social links. Then set `isPlaceholder: false`.
2. **Domain:** set `site.url` (used for canonical URLs, the sitemap and Open Graph).
3. **Confirm the building photos:** `mudRooms` (stone house) and `cottage` (wooden cabin) in `data/images.js` are our best reading of which building is which. Swap them if needed.
4. **Common room photo:** there's no interior photo yet. The section uses an evening exterior shot, so add an interior photo to `images.commonRoom` when you have one.
5. **Map:** paste a Google Maps embed URL into `location.mapEmbedSrc`.
6. **Cottage details:** confirm the cottage's washroom arrangement and capacity, then add them to `stay.options[1].details`.
7. **Owner story:** add host names and history to `about.paragraphs` if you like.

## How the enquiry form works

There is no backend. The form validates the input, builds a pre-filled message and lets the guest send it through **WhatsApp** (`wa.me`) or **email** (`mailto:`), using the details in `contact`. To collect enquiries server-side later, add a route handler at `app/api/enquiry/route.js` and post to it from `components/Reservation/Reservation.jsx`.

Clicking "Enquire about the Mud Rooms / Cottage" on a stay card opens `/contact?stay=…` with that option pre-selected.

## Adding or changing photos

1. Put the file in `public/images/photos/` (portrait) or `public/images/wide/` (16:9 banner crop). Long edge about 2000–2400px, JPG.
2. Reference it in `data/images.js`. Gallery entries need `season`, `caption`, `alt`, `width` and `height`.
3. Use `position` (CSS object-position, e.g. `'50% 70%'`) to control what stays in frame when a photo is cropped.

HEIC files from iPhones won't display in browsers, so convert them to JPG first.

## Accessibility & performance notes

- Semantic landmarks, one `h1`, ordered headings, skip link, visible focus rings
- The lightbox traps nothing it shouldn't: Esc closes it, arrow keys navigate, swipe works on touch, and focus returns to the trigger
- All motion respects `prefers-reduced-motion`
- Images use `next/image` (AVIF/WebP, responsive `sizes`, lazy by default, `priority` on the hero), with a soft gradient fallback if a URL fails
