export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  fullCompanyName?: string;
  flag: string;
  location: string;
  period: string;
  startYear: string;
  endYear: string;
  isCurrent?: boolean;
  dotType: "current" | "solid" | "ring";
  isRemote?: boolean;
  remoteDesignation?: string;
  summary: string;
  keyContributions: string[];
  skills: string[];
}

/**
 * Work experience history extracted directly from Jatin Chauhan's career timeline.
 * Supports both chronological (2011 -> Present) and reverse-chronological (Present -> 2011) views.
 */
export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    id: "lis",
    role: "UI/UX + Frontend Designer - Team Leader",
    company: "LIS",
    fullCompanyName: "LIS",
    flag: "🇮🇳",
    location: "India",
    period: "Apr 2022 - Present",
    startYear: "2022",
    endYear: "Present",
    isCurrent: true,
    dotType: "current",
    isRemote: false,
    summary:
      "Leading multidisciplinary design workflows, architecting modular enterprise design systems, and bridging user experience with frontend engineering implementation.",
    keyContributions: [
      "Orchestrating end-to-end UX/UI strategy across complex web and mobile platforms",
      "Building scalable atomic design token systems in Figma and translating them into production components",
      "Mentoring design team members and driving collaborative design reviews with engineering leadership",
    ],
    skills: ["Design Leadership", "Design Systems", "UI/UX Architecture", "Frontend Integration", "Figma", "User Research"],
  },
  {
    id: "engine-b",
    role: "UI/UX Designer – Remote Staff",
    company: "Engine B",
    fullCompanyName: "Engine B Ltd",
    flag: "🇬🇧",
    location: "United Kingdom (Remote)",
    period: "Feb 2022 - Dec 2022",
    startYear: "2022",
    endYear: "2022",
    isCurrent: false,
    dotType: "solid",
    isRemote: true,
    remoteDesignation: "Remote Staff 🇬🇧",
    summary:
      "Spearheaded user experience design for enterprise data analytics, knowledge graphs, and complex audit technology platforms for UK enterprise clients.",
    keyContributions: [
      "Designed data-dense analytics dashboards with high readability and frictionless interaction models",
      "Collaborated remotely with London-based product stakeholders, engineers, and domain experts",
      "Streamlined high-volume audit workflows into intuitive, structured interface flows",
    ],
    skills: ["Enterprise SaaS", "Audit & RegTech", "Data Visualization", "Information Architecture", "Remote UK"],
  },
  {
    id: "differenz-system-lead",
    role: "Sr. UI/UX Designer and Frontend Designer + Team Leader",
    company: "Differenz System",
    fullCompanyName: "Differenz System Pvt Ltd",
    flag: "🇮🇳",
    location: "India",
    period: "Apr 2020 - 2021",
    startYear: "2020",
    endYear: "2021",
    isCurrent: false,
    dotType: "ring",
    isRemote: false,
    summary:
      "Promoted to Team Leader to guide design sprints, establish design quality benchmarks, and oversee production UI delivery for international web and mobile applications.",
    keyContributions: [
      "Directed UX wireframing, high-fidelity prototypes, and interactive customer journeys",
      "Mentored junior and mid-level designers in UI craft, interaction patterns, and user testing",
      "Coordinated directly with client stakeholders across North America and Europe",
    ],
    skills: ["Team Leadership", "Mobile App UI", "Interactive Prototyping", "Client Collaboration", "Sprint Planning"],
  },
  {
    id: "differenz-system-sr",
    role: "Sr. Web & Graphics Designer",
    company: "Differenz System",
    fullCompanyName: "Differenz System Pvt Ltd",
    flag: "🇮🇳",
    location: "India",
    period: "Apr 2018 - Apr 2020",
    startYear: "2018",
    endYear: "2020",
    isCurrent: false,
    dotType: "ring",
    isRemote: false,
    summary:
      "Engineered bespoke responsive web portals, marketing collaterals, visual design systems, and client brand assets with pixel-level precision.",
    keyContributions: [
      "Delivered responsive web interfaces optimized for high engagement and conversion rates",
      "Formulated brand identity guidelines, marketing graphics, and custom digital illustrations",
      "Partnered with frontend developers to ensure design integrity throughout production builds",
    ],
    skills: ["Responsive Web Design", "Visual Design", "Brand Guidelines", "Design-to-Code QA", "Wireframing"],
  },
  {
    id: "sfwm-ltd",
    role: "Web And UI Designer ( Level 2 ) - Remote Staff",
    company: "SFWM LTD (Super future Multi Services)",
    fullCompanyName: "SFWM LTD (Super Future Multi Services)",
    flag: "🇬🇧",
    location: "United Kingdom (Remote)",
    period: "Jan 2014 - Mar 2016",
    startYear: "2014",
    endYear: "2016",
    isCurrent: false,
    dotType: "ring",
    isRemote: true,
    remoteDesignation: "Remote Staff 🇬🇧 (Level 2)",
    summary:
      "Provided dedicated remote UI and web design expertise for UK operations, crafting responsive user interfaces, digital styleguides, and marketing touchpoints.",
    keyContributions: [
      "Engineered interactive UI components and layout systems adhering to UK web accessibility standards",
      "Facilitated rapid turnaround of marketing landing pages and digital product mockups",
      "Collaborated across international time zones in agile, cross-functional remote sprints",
    ],
    skills: ["UI Design", "Remote UK Delivery", "Web Standards", "Responsive Grids", "Component Styling"],
  },
  {
    id: "virtual-assistant-staffing",
    role: "Web & Graphics Designer – Remote Staff",
    company: "Virtual Assistant Staffing",
    fullCompanyName: "Virtual Assistant Staffing LLC",
    flag: "🇺🇸",
    location: "United States (Remote)",
    period: "Feb 2013 - May 2014",
    startYear: "2013",
    endYear: "2014",
    isCurrent: false,
    dotType: "ring",
    isRemote: true,
    remoteDesignation: "Remote Staff 🇺🇸",
    summary:
      "Delivered high-impact graphic design, corporate marketing collaterals, and conversion-focused web layouts for US-based clients and staffing partners.",
    keyContributions: [
      "Crafted promotional landing pages, banner campaigns, and visual presentation decks",
      "Refined brand assets and marketing materials for diverse North American businesses",
      "Maintained tight delivery schedules with clear asynchronous communication",
    ],
    skills: ["Digital Graphic Design", "Remote US Delivery", "Landing Pages", "Marketing Collateral", "Visual Communication"],
  },
  {
    id: "siya-soft",
    role: "Web Designer",
    company: "Siya Soft",
    fullCompanyName: "Siya Soft",
    flag: "🇮🇳",
    location: "India",
    period: "Apr 2011 - Mar 2018",
    startYear: "2011",
    endYear: "2018",
    isCurrent: false,
    dotType: "ring",
    isRemote: false,
    summary:
      "Career foundation mastering core web design, semantic HTML/CSS structures, layout architecture, and client-centric digital experiences.",
    keyContributions: [
      "Designed and launched end-to-end client websites across diverse commercial domains",
      "Cultivated deep expertise in typography, visual hierarchy, and cross-browser consistency",
      "Laid rigorous technical foundations combining aesthetic sense with frontend code structure",
    ],
    skills: ["Web Design Fundamentals", "HTML5 & CSS3", "Visual Hierarchy", "Typography", "Client Delivery"],
  },
];
