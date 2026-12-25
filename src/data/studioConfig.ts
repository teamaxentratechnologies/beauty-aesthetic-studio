/**
 * Centralized editable configuration for BEAUTY Aesthetic Studio.
 * Replace placeholder contact details, hours, and service notes with verified studio information.
 */

export const STUDIO_IMAGES = {
  heroPortrait: '/src/assets/images/beutry_hero_portrait_1798116884169.jpg',
  facialTreatment: '/src/assets/images/beutry_facial_treatment_1798116888196.jpg',
  studioInterior: '/src/assets/images/beutry_studio_interior_1798116888679.jpg',
  skincareProducts: '/src/assets/images/beutry_skincare_products_1798116889282.jpg',
  skinMacro: '/src/assets/images/beutry_skin_macro_1798116890103.jpg',
  spaSuite: '/src/assets/images/beutry_spa_suite_1798116890388.jpg',
} as const;

export const STUDIO_CONTACT = {
  brandName: 'BEAUTY',
  fullName: 'BEAUTY Aesthetic Studio',
  tagline: 'Bespoke Skin & Aesthetic Sanctuary',
  addressLine1: '[Placeholder Suite / Building Name]',
  addressLine2: '[Placeholder Street Address, District, City]',
  phoneDisplay: '+00 000 000 0000',
  phoneHref: 'tel:+000000000000',
  whatsappNumber: '000000000000', // Replace with studio WhatsApp number (digits only, country code included)
  whatsappDisplay: '+00 000 000 0000 (WhatsApp Placeholder)',
  email: 'hello@beautystudio.example',
  instagramHandle: '@beauty.studio',
  instagramUrl: 'https://instagram.com/', // Replace with official Instagram profile URL
  hours: [
    { days: 'Tuesday — Friday', time: '10:00 — 19:00 (Placeholder)' },
    { days: 'Saturday', time: '10:00 — 17:00 (Placeholder)' },
    { days: 'Sunday — Monday', time: 'By Private Request' },
  ],
  note: 'All contact details, hours, and pricing notes shown here are editable placeholders ready to be updated with final studio information.',
};

export type ServiceCategory = 'all' | 'facial' | 'aesthetic' | 'rituals';

export interface StudioService {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  duration: string;
  feeNote: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'luminous-signature-facial',
    index: '01',
    category: 'facial',
    categoryLabel: 'Facial & Skin',
    title: 'Signature Luminous Facial',
    duration: '75 min',
    feeNote: 'Upon consultation',
    summary:
      'A calm, multi-step dermal ritual focused on hydration, barrier comfort, and luminous natural radiance.',
    description:
      'Tailored following an unhurried skin observation, this placeholder service outline blends gentle cleansing, botanical infusions, soothing manual techniques, and targeted moisture layering.',
    highlights: [
      'Individual skin comfort assessment',
      'Gentle cleansing and soft enzymatic prep',
      'Warm botanical serum layering & sculptural massage',
    ],
    image: STUDIO_IMAGES.facialTreatment,
    imageAlt: 'Aesthetician applying golden botanical serum during a serene facial ritual',
    objectPosition: 'center 25%',
  },
  {
    id: 'sculptural-buccal-ritual',
    index: '02',
    category: 'rituals',
    categoryLabel: 'Rituals',
    title: 'Sculptural Facial Massage',
    duration: '60 min',
    feeNote: 'Upon consultation',
    summary:
      'Rhythmic, tension-releasing facial bodywork designed to soften expression strain and support natural tone.',
    description:
      'An intentional, slow-paced treatment focusing on the jawline, cheekbones, temples, and décolletage. Edit this description with your studio’s exact technique and modality details.',
    highlights: [
      'Slow myofascial tension release',
      'Neck, shoulder, and temple relaxation',
      'Calm restorative finishing balm',
    ],
    image: STUDIO_IMAGES.skinMacro,
    imageAlt: 'Close-up beauty portrait showing luminous hydrated natural skin texture',
    objectPosition: 'center 22%',
  },
  {
    id: 'bespoke-skin-consultation',
    index: '03',
    category: 'aesthetic',
    categoryLabel: 'Aesthetic Care',
    title: 'Private Aesthetic Consultation',
    duration: '45 min',
    feeNote: 'Upon consultation',
    summary:
      'An unhurried one-to-one dialogue exploring your personal skin preferences, routine, and seasonal goals.',
    description:
      'Designed as the thoughtful beginning to every studio visit. Update this copy with your studio’s consultation protocol, intake process, and bespoke planning approach.',
    highlights: [
      'One-to-one unhurried conversation',
      'Routine review & minimalist care plan',
      'No-pressure treatment sequencing',
    ],
    image: STUDIO_IMAGES.studioInterior,
    imageAlt: 'Minimalist curved plaster interior reception space bathed in soft morning light',
    objectPosition: 'center center',
  },
  {
    id: 'barrier-restoration-therapy',
    index: '04',
    category: 'facial',
    categoryLabel: 'Facial & Skin',
    title: 'Barrier Restoration Care',
    duration: '60 min',
    feeNote: 'Upon consultation',
    summary:
      'A soothing, fragrance-free treatment protocol for skin seeking calm, replenishment, and gentle balance.',
    description:
      'Crafted as a clean placeholder entry for calming or sensitive-skin treatments. Customize the formulations, masks, and soothing devices offered by BEAUTY Aesthetic Studio.',
    highlights: [
      'Gentle hydration-first preparation',
      'Calming serum and ceramide veil',
      'Post-visit home care notes',
    ],
    image: STUDIO_IMAGES.skincareProducts,
    imageAlt: 'Frosted glass and champagne skincare serum bottles on raw travertine stone',
    objectPosition: 'center center',
  },
  {
    id: 'refined-texture-renewal',
    index: '05',
    category: 'aesthetic',
    categoryLabel: 'Aesthetic Care',
    title: 'Texture & Radiance Renewal',
    duration: '70 min',
    feeNote: 'Upon consultation',
    summary:
      'A measured, consultation-led refinement protocol intended to refresh dullness while respecting skin comfort.',
    description:
      'Use this editable slot for your studio’s signature skin-renewal or resurfacing treatments. No specific clinical claims are asserted until verified studio details are inserted.',
    highlights: [
      'Customized pacing for your skin sensitivity',
      'Targeted botanical hydration recovery',
      'Quiet finishing ritual in a private suite',
    ],
    image: STUDIO_IMAGES.heroPortrait,
    imageAlt: 'Editorial portrait highlighting serene radiant skin in warm champagne light',
    objectPosition: '75% 20%',
  },
  {
    id: 'sanctuary-half-day-pause',
    index: '06',
    category: 'rituals',
    categoryLabel: 'Rituals',
    title: 'The Quiet Sanctuary Pause',
    duration: '120 min',
    feeNote: 'Upon consultation',
    summary:
      'An extended private suite appointment pairing restorative facial care with unhurried stillness.',
    description:
      'Placeholder package description combining cleansing, hydration, soothing facial bodywork, and quiet tea service inside one of the studio’s serene treatment rooms.',
    highlights: [
      'Extended private suite reservation',
      'Combined facial & sculptural massage',
      'Quiet post-treatment herbal infusion',
    ],
    image: STUDIO_IMAGES.spaSuite,
    imageAlt: 'Private luxury aesthetic treatment suite with warm ivory Belgian linen',
    objectPosition: 'center center',
  },
];

export const FEATURED_TREATMENTS = [
  STUDIO_SERVICES[0],
  STUDIO_SERVICES[1],
  STUDIO_SERVICES[3],
  STUDIO_SERVICES[5],
];

export interface BeforeAfterPlaceholder {
  id: string;
  label: string;
  title: string;
  caption: string;
  placeholderNotice: string;
  image: string;
  objectPosition: string;
  beforeFilter: string;
  afterFilter: string;
}

export const BEFORE_AFTER_PLACEHOLDERS: BeforeAfterPlaceholder[] = [
  {
    id: 'slot-radiance',
    label: 'Preview Slot 01',
    title: 'Hydration & Surface Luminosity',
    caption: 'Placeholder comparison visual illustrating lighting and tonal balance. Replace with authentic studio-approved before-and-after photography.',
    placeholderNotice: 'Illustrative tonal preview — not an actual client result',
    image: STUDIO_IMAGES.skinMacro,
    objectPosition: 'center 22%',
    beforeFilter: 'saturate(0.68) contrast(0.95) brightness(0.93)',
    afterFilter: 'saturate(1.04) contrast(1.02) brightness(1.04)',
  },
  {
    id: 'slot-calm',
    label: 'Preview Slot 02',
    title: 'Soothing Ritual Finish',
    caption: 'Reserved gallery frame for future documented facial care cases with written client consent.',
    placeholderNotice: 'Illustrative tonal preview — not an actual client result',
    image: STUDIO_IMAGES.facialTreatment,
    objectPosition: 'center 25%',
    beforeFilter: 'saturate(0.7) contrast(0.94) brightness(0.92)',
    afterFilter: 'saturate(1.06) contrast(1.03) brightness(1.04)',
  },
  {
    id: 'slot-profile',
    label: 'Preview Slot 03',
    title: 'Editorial Portrait Framing',
    caption: 'Demonstrates consistent camera angle, natural daylight, and neutral backdrop for future studio archive imagery.',
    placeholderNotice: 'Illustrative tonal preview — not an actual client result',
    image: STUDIO_IMAGES.heroPortrait,
    objectPosition: '76% 20%',
    beforeFilter: 'saturate(0.72) contrast(0.96) brightness(0.92)',
    afterFilter: 'saturate(1.04) contrast(1.02) brightness(1.04)',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Unhurried Private Pacing',
    body: 'Appointments are spaced generously so each guest experiences quiet privacy from arrival to departure, without crowded waiting rooms or rushed transitions.',
  },
  {
    index: '02',
    title: 'Consultation Before Ritual',
    body: 'Every visit begins with a calm conversation about comfort, daily habits, and preferences so treatment choices remain thoughtful and individualized.',
  },
  {
    index: '03',
    title: 'Restrained, Natural Direction',
    body: 'Our aesthetic philosophy honors authentic skin texture and quiet balance—favoring timeless softness over fleeting excess.',
  },
  {
    index: '04',
    title: 'Architectural Stillness',
    body: 'Warm limewash walls, natural stone, soft linen, and daylight work together to make every minute inside the studio feel grounding and serene.',
  },
];

export interface PlaceholderTestimonial {
  id: string;
  slotLabel: string;
  quote: string;
  attribution: string;
  serviceNote: string;
}

export const PLACEHOLDER_TESTIMONIALS: PlaceholderTestimonial[] = [
  {
    id: 'review-slot-1',
    slotLabel: 'Placeholder Review 01',
    quote:
      'Reserve this editorial quote space for a verified guest reflection describing the calm atmosphere, personal attention, and post-treatment comfort at BEAUTY Aesthetic Studio.',
    attribution: '[Verified Client Name]',
    serviceNote: 'Service visited · Replace with authentic review',
  },
  {
    id: 'review-slot-2',
    slotLabel: 'Placeholder Review 02',
    quote:
      'Insert a genuine client note here once authentic feedback is collected. We intentionally avoid fabricated reviews so every published word reflects a real guest experience.',
    attribution: '[Verified Client Name]',
    serviceNote: 'Service visited · Replace with authentic review',
  },
  {
    id: 'review-slot-3',
    slotLabel: 'Placeholder Review 03',
    quote:
      'A third reserved editorial slot formatted for future verified testimonials—ready to showcase real client impressions about your consultation process and private suite.',
    attribution: '[Verified Client Name]',
    serviceNote: 'Service visited · Replace with authentic review',
  },
];
