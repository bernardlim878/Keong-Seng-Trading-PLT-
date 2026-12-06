import portfolioBareshellImg from '../assets/images/portfolio_bareshell_reinstatement_1796516516988.jpg';
import portfolioFashionImg from '../assets/images/portfolio_fashion_boutique_1796516515516.jpg';
import portfolioFbCafeImg from '../assets/images/portfolio_fb_cafe_1796516516440.jpg';
import portfolioOfficeImg from '../assets/images/portfolio_office_ceiling_1796532851894.jpg';
import type { ServiceOption } from '../utils/whatsapp';

export const HERO_METRICS = [
  { value: '15+ Years', label: 'Commercial Experience' },
  { value: '350+', label: 'Mall & Office Units' },
  { value: '100%', label: 'On-Time Handover Rate' },
  { value: '4.9 ★', label: 'Verified Client Rating' },
] as const;

export const HERITAGE_HIGHLIGHTS = [
  {
    title: 'Architectural Plaster Ceilings',
    iconClass: 'fa-solid fa-compass-drafting',
    description:
      'Flush gypsum systems, multi-tier bulkheads, acoustic office ceilings, partition walls, and seamless L-box cove lighting built to retail and corporate workplace standards.',
  },
  {
    title: 'Management & Permit Liaison',
    iconClass: 'fa-solid fa-file-shield',
    description:
      'Smooth coordination of renovation applications, work permits, Contractor All Risks (CAR) insurance, public liability policies, and hoarding compliance for malls and office towers.',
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
    title: 'New Store & Office Setup',
    subtitle: 'Turnkey plaster ceiling and interior build-outs for shopping mall outlets and corporate office workspaces.',
    targetService: 'New Setup (Mall & Office Plaster Ceiling / Fit-Out)',
    ctaLabel: 'Select Setup Scope',
    items: [
      {
        heading: 'Mall & Tower Hoarding Protection',
        detail:
          'Timber or gypsum perimeter hoarding built to building management height and graphic rules, plus common-corridor and lift-lobby floor protection.',
      },
      {
        heading: 'Custom Plaster Ceilings & Bulkheads',
        detail:
          'Precision galvanized framing, flush gypsum plasterboard, acoustic office ceiling grids, curved architectural drops, and warm L-box cove lighting.',
      },
      {
        heading: 'Office Partitions, Glazing & Joinery',
        detail:
          'Gypsum and tempered glass meeting room partitions, retail shopfront glazing, display cabinetry, and durable commercial flooring finishes.',
      },
      {
        heading: 'Lighting Cutouts & Pre-Opening Readiness',
        detail:
          'Coordinated ceiling light cutouts, electrical conduit trunking prep, final paint touch-ups, and clean site handover ready for move-in or store launch.',
      },
    ],
  },
  {
    id: 'closing',
    phaseLabel: 'Phase 02',
    title: 'Store & Office Closure Reinstatement',
    subtitle: 'Systematic physical strip-out and bare-shell restoration so you vacate cleanly and pass landlord site checks on schedule.',
    targetService: 'Store / Office Closure (Bare-Shell Reinstatement)',
    ctaLabel: 'Select Closure Scope',
    items: [
      {
        heading: 'Night-Shift Demolition & Service Lift Haulage',
        detail:
          'Controlled after-hours strip-out (10:30 PM – 6:30 AM) with bagged debris carting via designated mall or office cargo lifts and licensed disposal.',
      },
      {
        heading: 'Bare-Shell Ceiling, Floor & Wall Restoration',
        detail:
          'Full hacking of tenant tiles and screed back to level slab, removal of false ceilings and office partitions, wall patching, and base-build primer finishing.',
      },
      {
        heading: 'Tenant Fixture & Signage Dismantling',
        detail:
          'Safe physical removal of built-in cabinetry, display counters, glass partitions, shopfront signage, and non-base-build interior fittings.',
      },
      {
        heading: 'Joint Landlord Physical Walkthrough',
        detail:
          'On-site inspection with Mall or Office Building Management to verify bare-shell physical condition and clear every physical reinstatement checklist item.',
      },
    ],
  },
];

export const PROTOCOL_STAGES = [
  {
    step: '01',
    title: 'Site Audit & Building Manual Review',
    description:
      'Laser measurement of the retail lot or office floor, existing ceiling grid inspection, and careful review of your mall or corporate tower renovation guidelines.',
  },
  {
    step: '02',
    title: 'Itemized Scope & Permit Filing',
    description:
      'Clear itemized scope quotation paired with layout drawings, CAR insurance, worker CIDB Green Cards, and day or night work permit applications.',
  },
  {
    step: '03',
    title: 'Controlled Day / Night Shift Execution',
    description:
      'Dedicated site supervisor managing dust barriers, acoustic-controlled dismantling, architectural plaster ceiling framing, and daily photo progress updates.',
  },
  {
    step: '04',
    title: 'Landlord Technical Sign-Off',
    description:
      'Joint physical inspection with Mall or Office Building Management, immediate rectification of any punch-list remarks, and clean physical handover completion.',
  },
] as const;

export type ProjectCategory =
  | 'All Projects'
  | 'New Fit-Out'
  | 'Office & Ceiling'
  | 'Reinstatement';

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
    id: 'corporate-office-ceiling',
    title: 'Corporate Office Workspace & Plaster Ceiling',
    category: 'Office & Ceiling',
    mallLocation: 'KLCC & TRX Corporate Corridor, KL',
    lotSize: '4,200 sq.ft',
    duration: '30 Days',
    outcome: 'On-Schedule Move-In',
    image: portfolioOfficeImg,
    imageAlt: 'Completed 4,200 sq.ft corporate office workspace featuring tiered architectural plaster ceiling, warm cove lighting, and bronze-framed acoustic glass meeting rooms',
    summary:
      'Tiered flush architectural plaster ceiling with warm L-box cove lighting, double-glazed aluminum boardroom partitions, acoustic drywall dividers, and walnut executive reception.',
  },
  {
    id: 'specialty-fb-cafe',
    title: 'Specialty F&B & Cafe Ceiling / Interior',
    category: 'Office & Ceiling',
    mallLocation: 'Petaling Jaya Lifestyle Mall, Selangor',
    lotSize: '3,100 sq.ft',
    duration: '35 Days',
    outcome: 'Handover Approved',
    image: portfolioFbCafeImg,
    imageAlt: 'Upscale 3,100 sq.ft specialty cafe featuring sculpted layered plaster ceiling and fluted timber counter',
    summary:
      'Sculpted stepped architectural plaster ceiling with concealed linear lighting, moisture-resistant back-of-house wall finishes, terrazzo flooring, and fluted oak service counter.',
  },
  {
    id: 'bareshell-reinstatement',
    title: 'Retail & Office Bare-Shell Reinstatement',
    category: 'Reinstatement',
    mallLocation: 'Mid Valley Commercial Belt, KL',
    lotSize: '1,850 sq.ft',
    duration: '9 Nights',
    outcome: 'First-Inspection Pass',
    image: portfolioBareshellImg,
    imageAlt: 'Reinstated 1,850 sq.ft bare-shell commercial unit with restored concrete soffit and leveled cement screed floor',
    summary:
      'Accelerated night-shift strip-out, full hacking of partitions and false ceilings, floor screed leveling, perimeter wall restoration, and first-inspection physical clearance.',
  },
];

export const CLIENT_ENDORSEMENTS = [
  {
    quote:
      'They coordinated every L-box ceiling detail and bulkhead alignment smoothly with mall management. We opened four days ahead of our brand launch without a single delay.',
    author: 'Rachel Tan',
    role: 'Regional Retail Operations Director',
    organization: 'Atelier Lumière Malaysia',
    metric: '2,400 sq.ft · Ahead of Schedule',
  },
  {
    quote:
      'When we closed two retail outlets in Klang Valley, their night-shift reinstatement team stripped each unit back to bare shell in nine nights and passed the landlord physical handover inspection on the very first walkthrough.',
    author: 'Encik Hafizuddin Mansor',
    role: 'Head of Store Development',
    organization: 'Kopi & Craft Holdings Sdn Bhd',
    metric: '9 Nights · First-Pass Handover',
  },
  {
    quote:
      'Their plaster ceiling and partition workmanship is surgical across both our shopping mall stores and our Petaling Jaya corporate office—clean shadow gaps, dead-level bulkheads, and always delivered on time.',
    author: 'Kenneth Chong',
    role: 'Managing Partner',
    organization: 'Nordic Living Concepts',
    metric: 'Mall & Office Projects Since 2019',
  },
] as const;

export const COVERAGE_MALLS = [
  'Suria KLCC & Pavilion KL',
  'TRX Mall & Corporate Office Towers',
  'Mid Valley, Gardens & Bangsar South',
  'Sunway Pyramid & Sunway Offices',
  '1 Utama, Damansara & PJ Hubs',
  'IOI City Mall & Putrajaya Towers',
] as const;
