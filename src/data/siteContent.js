export const BUSINESS_INFO = {
  name: 'Cesar Palma Landscaping',
  shortName: 'Cesar Palma',
  tagline: 'East Wake County Sod Authority',
  location: 'Knightdale & East Wake County, NC',
  phoneDisplay: '(984) 356-0341',
  phoneHref: 'tel:+19843560341',
  smsHref: 'sms:+19843560341',
  serviceAreas: [
    'Knightdale',
    'Wendell',
    'Zebulon',
    'Rolesville',
    'East Raleigh',
    'Wake Forest',
  ],
  minimumScope: '$4,000+ Full-Yard Transformations',
  hours: 'Mon – Sat: 7:00 AM – 6:30 PM',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Before & After', to: '/gallery' },
  { label: 'Estimator', to: '/estimator' },
  { label: 'Grass Guide', to: '/grass-guide' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'Knightdale & East Wake County, NC • Independent Local Experts',
  headline: 'Premium Sod Installation & Irrigation Specialists in Knightdale & East Wake County',
  subheadline:
    'Transform your property with the thickest, healthiest turf in North Carolina. Hand-laid by independent local experts.',
  primaryCta: 'Call Now: (984) 356-0341',
  secondaryCta: 'Text for a Free Estimate',
  trustMetrics: [
    { value: '$4,000+', label: 'Full-Yard Transformation Focus' },
    { value: '48 Hours', label: 'Typical Knightdale Turnaround' },
    { value: 'Zero Seams', label: 'Hand-Rolled Edge Alignment' },
  ],
};

export const IRRIGATION_SERVICES = [
  {
    id: 'custom-system',
    badge: 'Precision Hydration Engineering',
    title: 'Custom System Installation',
    description:
      'Tailored zone mapping matching Knightdale soil consistency. Includes micro-drip setups and high-efficiency rotary sprinkler layouts to eliminate water runoff.',
    highlights: [
      'Hydro-zone mapping matched to NC red clay infiltration rates',
      'High-efficiency pressure-regulated rotary heads & micro-drip lines',
      'Smart Wi-Fi weather controllers with rain-delay sensors',
      'Clean trenching & seamless sod integration with zero visible scars',
    ],
  },
  {
    id: 'winterization-startup',
    badge: 'Year-Round Asset Protection',
    title: 'Seasonal Winterization & Spring Startup Protocols',
    description:
      'Full system blowouts before the East Wake winter ground freeze to protect lines from bursting, alongside spring re-pressurization and backflow compliance certification checks.',
    highlights: [
      'Compressed-air zone-by-zone blowouts prior to first East Wake freeze',
      'Spring pressurized leak inspection & head-by-head arc calibration',
      'Backflow preventer testing & municipal compliance verification',
      'Seasonal controller scheduling tuned to Fescue or Bermuda root cycles',
    ],
  },
];

export const GRASS_COMPARISON = [
  {
    metric: 'Peak Vibrant Season',
    fescue: 'Fall, Winter, & Spring (Stays green all winter long)',
    bermuda: 'Late Spring & Summer (Peak thickness in July heat)',
  },
  {
    metric: 'Drought / Heat Tolerance',
    fescue: 'Moderate (Requires dedicated summer watering schedules)',
    bermuda: 'Exceptional (Thrives in 90°F+ direct NC sun)',
  },
  {
    metric: 'Shade Compatibility',
    fescue: 'Excellent (Thrives under East Wake tree canopies)',
    bermuda: 'Poor (Requires 6+ hours of completely unfiltered sun)',
  },
  {
    metric: 'Best Planting Windows',
    fescue: 'September – November (Prime rooting season)',
    bermuda: 'April – June (Establishes fast in warm soil)',
  },
];

export const ESTIMATOR_PRESETS = [
  { label: 'Small Yard', sqFt: 2500, display: '2,500 sq ft' },
  { label: 'Average Yard', sqFt: 5000, display: '5,000 sq ft' },
  { label: 'Large / Full Estate', sqFt: 10000, display: '10,000+ sq ft' },
];

export const GRASS_CATEGORIES = [
  {
    id: 'fescue',
    name: 'Premium Tall Fescue',
    subtitle: 'Best for year-round green shade/mix',
    rateLow: 1.45,
    rateHigh: 1.85,
    note: 'Cool-season turf ideal for East Wake shaded lots and 4-season curb appeal.',
  },
  {
    id: 'bermuda-zoysia',
    name: 'Warm-Season Bermuda / Zoysia',
    subtitle: 'Best for high NC summer heat & heavy traffic',
    rateLow: 1.65,
    rateHigh: 2.15,
    note: 'Dense, self-repairing warm-season carpet built for full NC sun and active yards.',
  },
];

export function buildSmsLink(message) {
  const encoded = encodeURIComponent(message);
  return `${BUSINESS_INFO.smsHref}?&body=${encoded}`;
}
