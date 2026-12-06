import portfolioBareshellImg from '../assets/images/portfolio_bareshell_reinstatement_1796516516988.jpg';
import portfolioFashionImg from '../assets/images/portfolio_fashion_boutique_1796516515516.jpg';
import portfolioFbCafeImg from '../assets/images/portfolio_fb_cafe_1796516516440.jpg';
import type { ServiceOption } from '../utils/whatsapp';

export const HERO_METRICS = [
  { value: '15+ Years', label: 'Mall Experience' },
  { value: '350+', label: 'Retail Units Delivered' },
  { value: '100%', label: 'Deposit Handover Pass Rate' },
  { value: '4.9 ★', label: 'Verified Client Rating' },
] as const;

export const HERITAGE_HIGHLIGHTS = [
  {
    title: 'Architectural Plaster Ceilings',
    iconClass: 'fa-solid fa-compass-drafting',
    description:
      'Fire-rated gypsum systems, multi-tier bulkheads, acoustic baffles, and seamless L-box cove lighting engineered around mall M&E and Bomba sprinkler grids.',
  },
  {
    title: 'Mall Management Liaison',
    iconClass: 'fa-solid fa-file-shield',
    description:
      'End-to-end submission of tenant fit-out drawings, work permits, Contractor All Risks (CAR) insurance, public liability policies, and full-height hoarding compliance.',
  },
] as const;

export interface ServiceComparisonItem {
  id: 'opening' | 'closing';
  phaseLabel: string;
  title: string;
  subtitle: string;
  targetService: ServiceOption;
  ctaLabel: string;
  items: { heading: string; detail: string }[];
}

export const SERVICE_COMPARISON: ServiceComparisonItem[] = [
  {
    id: 'opening',
    phaseLabel: 'Phase 01',
    title: 'New Store Opening & Fit-Out',
    subtitle: 'Turnkey retail & F&B build-outs engineered for strict mall opening deadlines.',
    targetService: 'New Store Opening (Mall Fit-Out & Ceiling)',
    ctaLabel: 'Select Opening Scope',
    items: [
      {
        heading: 'Mall Hoarding & Perimeter Protection',
        detail:
          'Fire-retardant timber or gypsum hoarding built to exact mall graphic and height specifications, plus common-corridor floor protection.',
      },
      {
        heading: 'Custom Plaster Ceilings & Bulkheads',
        detail:
          'Precision galvanized framing, fire-rated plasterboard, curved architectural drops, recessed track channels, and warm L-box cove lighting.',
      },
      {
        heading: 'Shopfront Glazing & Bespoke Joinery',
        detail:
          '12mm tempered frameless shopfront glazing, motorized security shutters, display cabinetry, and durable commercial stone or timber flooring.',
      },
      {
        heading: 'M&E Coordination & Bomba Compliance',
        detail:
          'Sprinkler head realignment, smoke detector drop adjustments, DB load balancing, and certified testing prior to Mall Management pre-opening inspection.',
      },
    ],
  },
  {
    id: 'closing',
    phaseLabel: 'Phase 02',
    title: 'Store Closure & Reinstatement',
    subtitle: 'Systematic bare-shell restoration engineered to protect and recover 100% of your security deposit.',
    targetService: 'Store Closure (Bare-Shell Reinstatement)',
    ctaLabel: 'Select Reinstatement Scope',
    items: [
      {
        heading: 'Night-Shift Demolition & Cargo Lift Haulage',
        detail:
          'Controlled after-hours strip-out (10:30 PM – 6:30 AM) with bagged debris carting via designated mall service lifts and licensed disposal.',
      },
      {
        heading: 'Base-Build Ceiling, Floor & Wall Restoration',
        detail:
          'Full hacking of tenant tiles/screed back to level slab, removal of false ceilings, patching of party walls, and two-coat base-build primer finishing.',
      },
      {
        heading: 'M&E Termination & Sprinkler Reset',
        detail:
          'Safe disconnection of tenant sub-DB wiring, air-conditioning duct capping, plumbing termination, and restoration of base-build Bomba sprinkler grid.',
      },
      {
        heading: 'Joint Landlord Handover & Deposit Recovery',
        detail:
          'On-site walkthrough with Mall Fit-Out & Tenancy Engineers to clear every defect checklist item and secure signed handover release for deposit refund.',
      },
    ],
  },
];

export const PROTOCOL_STAGES = [
  {
    step: '01',
    title: 'Site Audit & Tenant Manual Review',
    description:
      'Laser measurement of the retail lot, existing M&E/sprinkler tap-off survey, and clause-by-clause review of the specific shopping mall Fit-Out & Reinstatement Manual.',
  },
  {
    step: '02',
    title: 'Itemized BQ & Mall Permit Filing',
    description:
      'Transparent Bill of Quantities with zero hidden variations, paired with submission of layout plans, CAR insurance, worker CIDB Green Cards, and night-work permits.',
  },
  {
    step: '03',
    title: 'Controlled Night / Day Shift Execution',
    description:
      'Dedicated site supervisor managing acoustic-controlled hacking, dust barriers, architectural plaster ceiling framing, and daily photo progress logs to your operations team.',
  },
  {
    step: '04',
    title: 'Landlord Sign-Off & Deposit Release',
    description:
      'Joint technical inspection with Mall Management, immediate rectification of any punch-list remarks, and formal handover certification for full security deposit clearance.',
  },
] as const;

export type ProjectCategory = 'All Projects' | 'New Fit-Out' | 'F&B & Ceiling' | 'Reinstatement';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  mallLocation: string;
  lotSize: string;
  duration: string;
  outcome: string;
  image: string;
  imageAlt: string;
  summary: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'fashion-boutique',
    title: 'Flagship Fashion Boutique Fit-Out',
    category: 'New Fit-Out',
    mallLocation: 'Bukit Bintang Flagship Mall, KL',
    lotSize: '2,400 sq.ft',
    duration: '28 Days',
    outcome: 'Zero-Defect Opening',
    image: portfolioFashionImg,
    imageAlt: 'Completed 2,400 sq.ft luxury fashion boutique with curved architectural plaster ceiling and recessed lighting',
    summary:
      'Multi-curve seamless gypsum ceiling with concealed linear cove illumination, champagne brass hanging fixtures, travertine tiling, and full-height tempered glass shopfront.',
  },
  {
    id: 'specialty-fb-cafe',
    title: 'Specialty F&B & Cafe Ceiling / Interior',
    category: 'F&B & Ceiling',
    mallLocation: 'Petaling Jaya Lifestyle Mall, Selangor',
    lotSize: '3,100 sq.ft',
    duration: '35 Days',
    outcome: 'Bomba & M&E Approved',
    image: portfolioFbCafeImg,
    imageAlt: 'Upscale 3,100 sq.ft specialty cafe featuring sculpted layered plaster ceiling and fluted timber counter',
    summary:
      'Acoustic-rated stepped architectural plaster ceiling integrated with kitchen exhaust hood framing, floor waterproofing, terrazzo finishes, and custom oak service counter.',
  },
  {
    id: 'bareshell-reinstatement',
    title: 'Retail Lot Bare-Shell Reinstatement',
    category: 'Reinstatement',
    mallLocation: 'Mid Valley Commercial Belt, KL',
    lotSize: '1,850 sq.ft',
    duration: '9 Nights',
    outcome: '100% Deposit Refunded',
    image: portfolioBareshellImg,
    imageAlt: 'Reinstated 1,850 sq.ft bare-shell retail unit with restored concrete soffit, sprinkler pipes, and leveled cement screed floor',
    summary:
      'Accelerated night-shift strip-out, complete floor screed restoration, base-build fire sprinkler realignment, M&E capping, and first-inspection landlord clearance.',
  },
];

export const CLIENT_ENDORSEMENTS = [
  {
    quote:
      'They coordinated directly with the mall fit-out engineer on every sprinkler relocation and L-box ceiling detail. We opened four days ahead of our brand launch without a single penalty notice.',
    author: 'Rachel Tan',
    role: 'Regional Retail Operations Director',
    organization: 'Atelier Lumière Malaysia',
    metric: '2,400 sq.ft · Zero Penalties',
  },
  {
    quote:
      'When we consolidated two outlets in Klang Valley, their night-shift reinstatement team stripped the entire unit back to bare shell in nine nights and secured our full RM 85,000 security deposit refund on the first joint inspection.',
    author: 'Encik Hafizuddin Mansor',
    role: 'Head of Store Development',
    organization: 'Kopi & Craft Holdings Sdn Bhd',
    metric: '100% Security Deposit Recovered',
  },
  {
    quote:
      'Their plaster ceiling finishing is surgical. Clean shadow gaps, dead-level bulkheads, and transparent itemized quotations that our finance board can sign off immediately.',
    author: 'Kenneth Chong',
    role: 'Franchise Managing Partner',
    organization: 'Nordic Living Concepts',
    metric: '6 Outlets Delivered Since 2019',
  },
] as const;

export const COVERAGE_MALLS = [
  'Suria KLCC & Pavilion KL',
  'The Exchange TRX',
  'Mid Valley & The Gardens',
  'Sunway Pyramid & Velocity',
  '1 Utama & Curve',
  'IOI City Mall Putrajaya',
] as const;
