/**
 * Single source of truth for every piece of copy on the invite.
 * Edit this file (and nothing else) to change names, dates, venues,
 * dress codes or the WhatsApp number.
 *
 * NOTE: values marked PLACEHOLDER are assumptions — replace before sharing.
 */

export type Swatch = { name: string; hex: string };

export type WeddingEvent = {
  id: string;
  name: string;
  tagline: string;
  /** ISO 8601 with the India Standard Time offset. */
  startISO: string;
  /** Duration in minutes, used for the .ics end time. */
  durationMinutes: number;
  dayLabel: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  dressCode: string;
  dressNote: string;
  swatches: Swatch[];
  accent: string;
  accentSoft: string;
  particles: ParticleVariant;
  icon: EventIconName;
};

export type ParticleVariant = 'dhol' | 'sparkle' | 'petal' | 'gold' | 'lotus';
export type EventIconName = 'dhol' | 'sparkle' | 'sunflower' | 'ring' | 'onkar';

export const couple = {
  bride: 'Kavneet',
  brideFull: 'Kavneet Kaur',
  groom: 'Shubham',
  groomFull: 'Shubham Chaudhary',
  hashtag: '#KavneetSHUBHhogyi',
  monogram: 'KS',
  /** The headline wedding date — drives the countdown. */
  weddingISO: '2027-01-25T18:30:00+05:30',
  weddingDateLabel: '25 · 01 · 2027',
  weddingDayLabel: 'Monday, 25 January 2027',
  invitationLine:
    'Together with their families, request the pleasure of your company',
  blessing: 'ੴ',
};

/** PLACEHOLDER — international format, digits only (country code first). */
export const whatsapp = {
  number: '919999999999',
  message:
    'Hi! Confirming my presence for ' +
    couple.hashtag +
    ' — Kavneet & Shubham, 25 January 2027. Number of guests: ',
};

/** PLACEHOLDER — the Google Maps embed is keyless, any address works. */
export const mainVenue = {
  name: 'Wedding Venue — To Be Announced',
  addressLines: ['Grand Trunk Road', 'Amritsar, Punjab 143001', 'India'],
  mapQuery: 'Amritsar, Punjab, India',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Amritsar%2C%20Punjab%2C%20India',
};

export const events: WeddingEvent[] = [
  {
    id: 'dhol-night',
    name: 'Dhol Night',
    tagline: 'Bhangra boots on. The dhol decides the tempo.',
    startISO: '2027-01-22T19:00:00+05:30',
    durationMinutes: 240,
    dayLabel: 'Friday',
    dateLabel: '22 January 2027',
    timeLabel: '7:00 PM onwards',
    venue: 'Family Residence Lawns',
    address: mainVenue.addressLines.join(', '),
    dressCode: 'Indigo & Silver',
    dressNote: 'Comfortable jutti strongly advised — nobody will be sitting down.',
    swatches: [
      { name: 'Midnight Indigo', hex: '#3C3A8C' },
      { name: 'Moonlit Silver', hex: '#C9CED6' },
      { name: 'Deep Plum', hex: '#5B2A55' },
    ],
    accent: '#4B3B96',
    accentSoft: '#EAE7FA',
    particles: 'dhol',
    icon: 'dhol',
  },
  {
    id: 'shagun-night',
    name: 'Shagun Night',
    tagline: 'Blessings, sangeet, and far too many family performances.',
    startISO: '2027-01-23T19:30:00+05:30',
    durationMinutes: 240,
    dayLabel: 'Saturday',
    dateLabel: '23 January 2027',
    timeLabel: '7:30 PM onwards',
    venue: 'Banquet Hall',
    address: mainVenue.addressLines.join(', '),
    dressCode: 'Emerald & Gold',
    dressNote: 'Sparkle encouraged. The camera crew will find you.',
    swatches: [
      { name: 'Emerald', hex: '#1F7A5A' },
      { name: 'Antique Gold', hex: '#C9A227' },
      { name: 'Ivory', hex: '#F6ECD9' },
    ],
    accent: '#1F7A5A',
    accentSoft: '#DDF1E8',
    particles: 'sparkle',
    icon: 'sparkle',
  },
  {
    id: 'haldi-carnival',
    name: 'Haldi Carnival',
    tagline: 'Sunflowers, turmeric, and absolutely no mercy.',
    startISO: '2027-01-24T11:00:00+05:30',
    durationMinutes: 210,
    dayLabel: 'Sunday',
    dateLabel: '24 January 2027',
    timeLabel: '11:00 AM onwards',
    venue: 'Garden Courtyard',
    address: mainVenue.addressLines.join(', '),
    dressCode: 'Marigold & White',
    dressNote: 'Wear something you are happy to sacrifice to the haldi.',
    swatches: [
      { name: 'Marigold', hex: '#E9A11B' },
      { name: 'Sunflower', hex: '#F5C542' },
      { name: 'Fresh White', hex: '#FFFFFF' },
    ],
    accent: '#DE9612',
    accentSoft: '#FDF0D2',
    particles: 'petal',
    icon: 'sunflower',
  },
  {
    id: 'wedding-day',
    name: 'Wedding Day',
    tagline: 'Baraat, jaimala, and the reason we are all here.',
    startISO: '2027-01-25T18:30:00+05:30',
    durationMinutes: 300,
    dayLabel: 'Monday',
    dateLabel: '25 January 2027',
    timeLabel: '6:30 PM onwards',
    venue: mainVenue.name,
    address: mainVenue.addressLines.join(', '),
    dressCode: 'Maroon & Gold',
    dressNote: 'Full traditional finery — this is the photo that stays on the wall.',
    swatches: [
      { name: 'Deep Maroon', hex: '#7A1B26' },
      { name: 'Temple Gold', hex: '#C9A227' },
      { name: 'Rose Blush', hex: '#E7B7B0' },
    ],
    accent: '#7A1B26',
    accentSoft: '#F8E3E2',
    particles: 'gold',
    icon: 'ring',
  },
  {
    id: 'anand-karaj',
    name: 'Anand Karaj',
    tagline: 'Four laavan, one lifetime. Please join us in the sangat.',
    startISO: '2027-01-26T09:00:00+05:30',
    durationMinutes: 180,
    dayLabel: 'Tuesday',
    dateLabel: '26 January 2027',
    timeLabel: '9:00 AM · Ardaas at 11:00 AM',
    venue: 'Gurudwara Sahib',
    address: mainVenue.addressLines.join(', '),
    dressCode: 'Ivory & Pastels',
    dressNote: 'Heads covered please — scarves available at the entrance.',
    swatches: [
      { name: 'Ivory', hex: '#FDF8EF' },
      { name: 'Powder Blue', hex: '#A9C4DE' },
      { name: 'Soft Rose', hex: '#E3B7C6' },
    ],
    accent: '#6E8FB8',
    accentSoft: '#E6EFF7',
    particles: 'lotus',
    icon: 'onkar',
  },
];

export type GalleryItem = { src: string; alt: string; ratio: number };

/** Placeholder art lives in /public/gallery — drop in real .jpg files with the same names. */
export const gallery: GalleryItem[] = [
  { src: '/gallery/01.svg', alt: 'Kavneet and Shubham, portrait one', ratio: 3 / 4 },
  { src: '/gallery/02.svg', alt: 'Kavneet and Shubham, portrait two', ratio: 4 / 3 },
  { src: '/gallery/03.svg', alt: 'Kavneet and Shubham, portrait three', ratio: 1 },
  { src: '/gallery/04.svg', alt: 'Kavneet and Shubham, portrait four', ratio: 3 / 4 },
  { src: '/gallery/05.svg', alt: 'Kavneet and Shubham, portrait five', ratio: 4 / 3 },
  { src: '/gallery/06.svg', alt: 'Kavneet and Shubham, portrait six', ratio: 2 / 3 },
  { src: '/gallery/07.svg', alt: 'Kavneet and Shubham, portrait seven', ratio: 1 },
  { src: '/gallery/08.svg', alt: 'Kavneet and Shubham, portrait eight', ratio: 4 / 3 },
];

export const story = [
  {
    year: 'The Meeting',
    text: 'A film set, a borrowed clapperboard, and one very badly timed retake.',
  },
  {
    year: 'The Falling',
    text: 'Sunflowers on every second date, and a nazar taveez for the rest.',
  },
  {
    year: 'The Forever',
    text: 'Two families, one ardaas, and a hashtag that wrote itself.',
  },
];

export const sections = [
  { id: 'hero', label: 'Invitation' },
  { id: 'story', label: 'Our Story' },
  { id: 'events', label: 'Events' },
  { id: 'dress-code', label: 'Dress Code' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'venue', label: 'Venue' },
  { id: 'rsvp', label: 'RSVP' },
] as const;
