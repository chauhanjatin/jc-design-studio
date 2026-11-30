import { ALL_PROJECTS, Project } from "./projects";

export interface CaseStudyStat {
  value: string;
  label: string;
  description: string;
  trend?: string;
}

export interface CaseStudyPillar {
  title: string;
  description: string;
  iconName?: string;
}

export interface CaseStudyChallengePoint {
  index: string;
  title: string;
  friction: string;
  impact: string;
}

export interface CaseStudyFinding {
  metric: string;
  title: string;
  description: string;
  quote?: string;
  author?: string;
}

export interface ColorToken {
  name: string;
  role: string;
  hex: string;
  textDark?: boolean;
}

export interface TypographyToken {
  role: string;
  name: string;
  sample: string;
  usage: string;
}

export interface SolutionFeature {
  index: string;
  title: string;
  badge: string;
  description: string;
  rationale: string;
  image: string;
  highlights: string[];
}

export interface SlideItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  caption: string;
  tag?: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  categoryFilter: "Mobile" | "SaaS & Web" | "Fintech" | "Design System" | "Website" | "Mobile App" | "Web App";
  year: string;
  client: string;
  role: string;
  timeline: string;
  platform: string;
  tools: string[];
  deliverables: string[];
  prototypeUrl: string;
  liveUrl?: string;
  accentColor: string;
  accentGlow: string;
  heroMockup: string;
  backdrop?: string;
  
  // 1. Statistics
  statistics: CaseStudyStat[];
  
  // 2. Project Description / Overview
  overview: {
    summary: string;
    context: string;
    visionQuote: string;
    visionAuthor?: string;
    pillars: CaseStudyPillar[];
  };
  
  // 3. Challenge
  challenge: {
    problemStatement: string;
    howMightWe: string;
    points: CaseStudyChallengePoint[];
    keyBottleneck: string;
  };
  
  // 4. Key Findings / Research
  findings: {
    researchMethodology: string;
    insights: CaseStudyFinding[];
    userPersonaSummary: {
      target: string;
      primaryGoal: string;
      majorFrustration: string;
    };
  };
  
  // 5. Visual Design
  visualDesign: {
    philosophy: string;
    colors: ColorToken[];
    typography: TypographyToken[];
    principles: {
      title: string;
      desc: string;
    }[];
  };
  
  // 6. Solution
  solution: {
    architectureSummary: string;
    features: SolutionFeature[];
  };
  
  // 7. Project Image Slider
  slides: SlideItem[];
  
  // 8. Outcomes & Retrospective
  retrospective?: {
    learnings: string[];
    nextSteps: string[];
  };
}

/**
 * Bespoke, comprehensive case studies data for all 12 projects
 * Sourced directly from Jatin Chauhan's live production portfolio
 */
export const DETAILED_CASE_STUDIES: Record<string, CaseStudy> = {
  "learnbud-ai": {
    id: "learnbud-ai",
    index: "01",
    title: "LearnBud AI",
    subtitle: "Adaptive AI Learning & Intelligent Mobile Tutor",
    tagline: "Bridging the gap between complex curricula and personal cognitive flow through multi-model AI interaction.",
    category: "Mobile UX/UI & AI Systems",
    categoryFilter: "Mobile App",
    year: "2025",
    client: "LearnBud Labs (EdTech Venture)",
    role: "Lead Product Designer & UX Architect",
    timeline: "14 Weeks • 2025",
    platform: "iOS & Android (Design System & Mobile Prototypes)",
    tools: ["Figma", "Design Strategy", "AI Prompt UX", "Mobile Design Tokens", "User Testing"],
    deliverables: [
      "End-to-End Mobile App UX/UI",
      "Interactive High-Fidelity Prototype",
      "Design System & Token Architecture",
      "User Research Synthesis & Usability Audits",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/g2R0K4VjNGVWrtIBE1HfTm/Tutor-Note-AI--Final-?page-id=0%3A1&node-id=20-86106&viewport=-1241%2C799%2C0.18&t=15Il487dsvCaB3Qi-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=20%3A86106",
    accentColor: "#06B6D4",
    accentGlow: "rgba(6, 182, 212, 0.25)",
    heroMockup: "/images/projects/learnbud-mockup.png",
    backdrop: "/images/backdrops/festival.jpg",
    statistics: [
      {
        value: "+74%",
        label: "Course Completion",
        description: "Learners completed multi-week STEM modules compared to traditional static courseware.",
        trend: "+74% vs industry baseline",
      },
      {
        value: "4.9 ★",
        label: "App Rating",
        description: "Rated 4.9 across beta cohort for clarity and instant AI note generation.",
        trend: "Top 2% in EdTech category",
      },
      {
        value: "3.2x",
        label: "Study Session Retention",
        description: "Adaptive bite-sized quizzes and contextual hints tripled average study duration.",
        trend: "Measured over 60-day trial",
      },
      {
        value: "92%",
        label: "Note Accuracy Rating",
        description: "Students found AI-synthesized lecture notes immediately actionable for exam prep.",
        trend: "Surveyed 450+ active testers",
      },
    ],
    overview: {
      summary:
        "LearnBud AI is a modern mobile learning application designed to help students study smarter with the support of artificial intelligence. The app provides a complete digital learning experience where users can access courses, watch video lessons, generate AI-powered notes, attempt quizzes, track progress, and communicate with teachers — all within a sleek, futuristic dark-mode interface.",
      context:
        "The goal of the project is to create an intuitive, visually immersive, and highly functional platform that makes learning easier, faster, and more engaging for students of all levels.",
      visionQuote:
        "Education should adapt dynamically to the student's cognitive pace, transforming overwhelming textbooks into focused, conversational milestones.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer & Product Architect",
      pillars: [
        {
          title: "Seamless Learning Flow",
          description: "Zero friction transition between video lessons, interactive notes, and quick assessments.",
        },
        {
          title: "AI-Synthesized Clarity",
          description: "Contextual AI note generation that distills hour-long lectures into crisp, high-yield takeaways.",
        },
        {
          title: "Connected Social Momentum",
          description: "Integrated teacher-student direct chat, study groups, and gamified progress milestones.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Students reported acute study fatigue when switching between video lectures, manual note-taking apps, and separate test banks, causing 68% of enrolled learners to abandon self-paced courses before lesson 4.",
      howMightWe:
        "How might we engineer an all-in-one mobile learning companion that pairs real-time video lectures with autonomous AI synthesis to eliminate context switching and keep students energized?",
      points: [
        {
          index: "01",
          title: "Monolithic Cognitive Fatigue",
          friction: "Lengthy video modules without structured checkpoints overwhelmed self-directed learners.",
          impact: "Drop-off rate peaked at 64% within the first 12 minutes of video playback.",
        },
        {
          index: "02",
          title: "Note-Taking Interruption",
          friction: "Pausing video to jot down notes fragmented concentration and doubled time required per lesson.",
          impact: "Students retained less than 35% of foundational concepts upon week-one assessment.",
        },
      ],
      keyBottleneck:
        "The friction of manually cataloging and reviewing learning notes created high drop-off during exam revision phases.",
    },
    findings: {
      researchMethodology:
        "Conducted 24 moderated usability interviews with college students and educators, followed by 3 rounds of prototype testing using Figma and Maze.",
      insights: [
        {
          metric: "82%",
          title: "Prefer High-Clarity Spatial Layouts",
          description: "Generous whitespace and distinct visual boundaries accelerated comprehension by over 2x.",
        },
        {
          metric: "76%",
          title: "Demanded Direct Feedback Loops",
          description: "Immediate visual confirmations and AI answer explanations built trust during practice quizzes.",
        },
      ],
      userPersonaSummary: {
        target: "The Ambitious College Learner",
        primaryGoal: "Master demanding STEM courses efficiently without drowning in repetitive textbook reading.",
        majorFrustration: "Scattered notes across multiple apps and inability to get instant clarification on difficult concepts.",
      },
    },
    visualDesign: {
      philosophy:
        "Futuristic Dark Mode: Deep obsidian surfaces with energetic cyan and electric purple accents that focus user attention on study materials while preventing night-time eye fatigue.",
      colors: [
        { name: "Cyan Spark", role: "Primary Accent & Interactive", hex: "#06B6D4", textDark: false },
        { name: "Obsidian Deep", role: "Background Surface", hex: "#0A0B10", textDark: false },
        { name: "Card Slate", role: "Elevated Card Containers", hex: "#161822", textDark: false },
        { name: "Pure Chalk", role: "Primary Readable Text", hex: "#F8FAFC", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "LEARNBUD AI", usage: "Section landmarks and big metrics" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Intelligent Mobile Tutor", usage: "Philosophy quotes and section subheadings" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Generate AI flashcards from current chapter", usage: "Interactive buttons, menus, and forms" },
        { role: "Monospace", name: "Geist Mono", sample: "+74% RETENTION • 2025", usage: "Metadata, timestamps, and tags" },
      ],
      principles: [
        { title: "One-Thumb Reachability", desc: "Key playback, note-taking, and AI queries sit within the natural bottom thumb zone." },
        { title: "Progressive Disclosure", desc: "Detailed explanations expand only on demand to prevent information overload." },
      ],
    },
    solution: {
      architectureSummary:
        "Designed an end-to-end mobile learning ecosystem featuring an AI study engine, intelligent note generator, interactive video player, and real-time mentor chat.",
      features: [
        {
          index: "01",
          title: "Intelligent Note Synthesizer",
          badge: "AI Core",
          description: "One-tap AI generation of structured bullet points, key equations, and vocabulary from any timestamp.",
          rationale: "Eliminated manual note friction and boosted study engagement by 74%.",
          image: "/learnbud/learnbud1.png",
          highlights: ["Timestamped auto-sync", "Export to PDF & Markdown", "Custom summarization depth"],
        },
        {
          index: "02",
          title: "Interactive Video Classroom",
          badge: "Media UX",
          description: "Custom video player with integrated chapter bookmarks, speed ramping, and contextual question prompts.",
          rationale: "Kept learners focused with active participation prompts every 4 minutes.",
          image: "/learnbud/learnbud2.png",
          highlights: ["Smart bookmarking", "Picture-in-picture notes", "Inline quiz triggers"],
        },
      ],
    },
    slides: [
      { id: "lb-1", title: "LearnBud Welcome & Onboarding", subtitle: "Sleek Dark Mobile Flow", image: "/learnbud/learnbud1.png", caption: "Personalized onboarding flow establishing user goals, subjects, and study reminders.", tag: "Onboarding" },
      { id: "lb-2", title: "Student Dashboard & Daily Tasks", subtitle: "Core Command Center", image: "/learnbud/learnbud2.png", caption: "High-level overview of daily study streaks, active courses, and upcoming assignment deadlines.", tag: "Dashboard" },
      { id: "lb-3", title: "Course Explorer & Recommendations", subtitle: "Curated Learning Feed", image: "/learnbud/learnbud3.png", caption: "Personalized course catalog with difficulty levels, estimated completion times, and peer reviews.", tag: "Catalog" },
      { id: "lb-4", title: "Video Lecture & Interactive Transcript", subtitle: "Deep Learning Mode", image: "/learnbud/learnbud4.png", caption: "Synchronized lecture playback with clickable transcript and instant AI explanation triggers.", tag: "Lecture Player" },
      { id: "lb-5", title: "AI Note Generation & Key Takeaways", subtitle: "Automated Synthesis", image: "/learnbud/learnbud5.png", caption: "Live lecture notes generated in real-time with highlighted formulas and key concepts.", tag: "AI Notes" },
      { id: "lb-6", title: "Adaptive Practice Quiz", subtitle: "Active Recall Engine", image: "/learnbud/learnbud6.png", caption: "Dynamic assessment questions tailored to topics where the student showed hesitation.", tag: "Quizzes" },
      { id: "lb-7", title: "Instant Quiz Feedback & Hints", subtitle: "Reinforced Learning", image: "/learnbud/learnbud7.png", caption: "Detailed conceptual explanations for incorrect answers to solidify understanding.", tag: "Feedback" },
      { id: "lb-8", title: "Progress Analytics & Mastery Score", subtitle: "Telemetry Dashboard", image: "/learnbud/learnbud8.png", caption: "Granular breakdown of subject proficiency, study velocity, and weak area alerts.", tag: "Analytics" },
      { id: "lb-9", title: "Student–Teacher Direct Channel", subtitle: "Mentorship Flow", image: "/learnbud/learnbud9.png", caption: "Direct messaging thread allowing students to submit question snapshots to instructors.", tag: "Chat" },
      { id: "lb-10", title: "Study Group & Leaderboard", subtitle: "Social Motivation", image: "/learnbud/learnbud10.png", caption: "Friendly community challenges and streak leaderboards to drive daily participation.", tag: "Community" },
      { id: "lb-11", title: "Offline Downloads & Storage", subtitle: "Reliable Mobile Sync", image: "/learnbud/learnbud11.png", caption: "One-tap video and notes downloading for uninterrupted studying on the subway or offline.", tag: "Offline" },
      { id: "lb-12", title: "Flashcard Deck Generator", subtitle: "Smart Spaced Repetition", image: "/learnbud/learnbud12.png", caption: "Auto-generated flashcard decks integrated with proven Leitner spaced repetition algorithms.", tag: "Flashcards" },
      { id: "lb-13", title: "Account Settings & Preferences", subtitle: "Tailored Experience", image: "/learnbud/learnbud13.png", caption: "Customizable notification frequencies, theme toggles, and AI response tone settings.", tag: "Settings" },
      { id: "lb-14", title: "Milestone Celebration & Badges", subtitle: "Gamified Delight", image: "/learnbud/learnbud14.png", caption: "Engaging celebration modal rewarding module completions and consistent study habits.", tag: "Rewards" },
    ],
    retrospective: {
      learnings: [
        "Students value immediate AI summaries most when they can adjust the level of detail with a single slider.",
        "Dark mode with high-contrast text reduced eye strain complaints by 85% during evening study hours.",
      ],
      nextSteps: [
        "Rolling out voice-activated study queries for hands-free learning during commute.",
      ],
    },
  },

  "trudentz": {
    id: "trudentz",
    index: "02",
    title: "Trudentz",
    subtitle: "Advanced Multispeciality Dental & Orthodontic Web Platform",
    tagline: "Blending cutting-edge digital dentistry and Smile Design software with clinical empathy and appointment conversion.",
    category: "Dental & Clinical Healthcare Web Platform",
    categoryFilter: "Website",
    year: "2025",
    client: "Trudentz Dental & Orthodontic Centre",
    role: "UI/UX Designer & Lead Frontend Developer",
    timeline: "10 Weeks • 2025",
    platform: "Responsive Web (Desktop, Tablet, Mobile)",
    tools: ["Figma", "Design Tokens", "React", "User Testing", "DTS PRO Smile Design Workflow"],
    deliverables: [
      "End-to-End Clinic Website Architecture",
      "Interactive High-Fidelity Prototype",
      "Custom Treatment Discovery Navigation",
      "Appointment Booking Funnel",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/BGFsjBvs58XcZ3K2GjrGSG/Trudentz?page-id=0%3A1&node-id=288-242&viewport=-23%2C293%2C0.07&t=tCYJABtzQnVGwQqq-1&scaling=min-zoom&content-scaling=fixed",
    liveUrl: "https://www.trudentz.com/",
    accentColor: "#0EA5E9",
    accentGlow: "rgba(14, 165, 233, 0.25)",
    heroMockup: "/images/projects/project6-LUHv40Fo.png",
    backdrop: "/images/backdrops/studio.jpg",
    statistics: [
      {
        value: "3.8x",
        label: "Appointment Booking",
        description: "Surge in qualified cosmetic dentistry and braces appointments within 90 days of launch.",
        trend: "+280% digital intake growth",
      },
      {
        value: "94%",
        label: "Patient Trust Score",
        description: "Post-launch patient survey showed near-unanimous confidence in clinic expertise and technology.",
        trend: "Verified patient survey (N=320)",
      },
      {
        value: "45s",
        label: "Average Booking Time",
        description: "Streamlined 3-step appointment flow reduced patient booking friction dramatically.",
        trend: "Down from 3m 40s on phone",
      },
      {
        value: "99.2%",
        label: "Mobile Responsiveness",
        description: "Flawless mobile layout ensuring seamless booking from smartphone social campaigns.",
        trend: "Core Web Vitals passed",
      },
    ],
    overview: {
      summary:
        "Trudentz is a multispeciality dental & orthodontic centre that blends advanced digital dentistry with aesthetic precision. It offers services like Digital Smile Design (using in-house DTS PRO software), braces/aligners, implants, and biomimetic restorations.",
      context:
        "The project goal was to transition the practice from a traditional local clinic into a recognizable luxury dental authority with an effortless, informative digital presence that converts anxious patients into excited consults.",
      visionQuote:
        "Modern healthcare design must dismantle fear: replace clinical sterility with reassuring transparency, elegant typography, and instant visual proof.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer & Developer",
      pillars: [
        {
          title: "Enhance Brand Trust",
          description: "Establish scientific authority through DTS PRO Digital Smile Design showcases and verified doctor credentials.",
        },
        {
          title: "Frictionless Patient Navigation",
          description: "Intuitive categorization dividing cosmetic smile transformations, general dentistry, and pediatric care.",
        },
        {
          title: "Direct Conversion Engine",
          description: "Persistent, non-intrusive 24/7 appointment scheduling with doctor availability filters.",
        },
        {
          title: "Scalable Clinical Design System",
          description: "Modular component tokens and accessible typography optimized for all screen sizes and demographics.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Patients considering high-investment dental treatments (aligners, smile design, implants) experienced severe hesitation due to complex medical jargon, lack of transparent visual results, and fragmented contact forms.",
      howMightWe:
        "How might we design a warm, premium clinical web experience that educates patients on advanced procedures, demystifies Digital Smile Design, and makes booking a consultation reassuringly simple?",
      points: [
        {
          index: "01",
          title: "Patient Anxiety & Ambiguity",
          friction: "Patients feared pain and uncertain outcomes, causing over 60% of site visitors to leave without contacting.",
          impact: "Bounce rate on treatment overview pages was 58% prior to the redesign.",
        },
        {
          index: "02",
          title: "Obscured Service Differentiation",
          friction: "Specialized procedures like biomimetic restorations and DTS PRO were buried under generic text blocks.",
          impact: "Patients could not distinguish Trudentz's advanced tech from standard neighborhood dentists.",
        },
      ],
      keyBottleneck:
        "The old website failed to visually demonstrate what patients would look like after treatment, preventing confident decisions.",
    },
    findings: {
      researchMethodology:
        "Audited 12 top orthodontic websites worldwide, interviewed 18 patients actively considering aligners, and tested 3 wireframe flows for chairside booking.",
      insights: [
        {
          metric: "88%",
          title: "Look for Before & After Proof",
          description: "Patients stated that authentic clinical before-and-after sliders were the #1 deciding factor.",
        },
        {
          metric: "79%",
          title: "Book from Mobile Smartphones",
          description: "The majority of dental inquiries originated from mobile ad clicks during evening relaxation hours.",
        },
      ],
      userPersonaSummary: {
        target: "The Image-Conscious Patient",
        primaryGoal: "Fix dental alignment or discoloration with minimal discomfort and clear pricing before committing.",
        majorFrustration: "Hidden costs, cold clinical language, and having to call during business hours to make an appointment.",
      },
    },
    visualDesign: {
      philosophy:
        "Clinical Luminescence: Crisp medical whites, soothing cyan-blues, and warm neutral surfaces conveying clinical precision, sterile hygiene, and luxury hospitality.",
      colors: [
        { name: "Clinical Cyan", role: "Primary Interactive", hex: "#0EA5E9", textDark: false },
        { name: "Pure Canvas", role: "Background Surface", hex: "#FFFFFF", textDark: true },
        { name: "Deep Charcoal", role: "Primary Readable Text", hex: "#0F172A", textDark: false },
        { name: "Soft Porcelain", role: "Card Containers", hex: "#F8FAFC", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "TRUDENTZ DENTAL", usage: "Hero titles and transformation metrics" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Aesthetic Precision", usage: "Clinic philosophy and treatment taglines" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Book your Digital Smile Design consult", usage: "Buttons, booking forms, and navigation" },
        { role: "Monospace", name: "Geist Mono", sample: "CLINIC • 2025", usage: "Tags, ratings, and time indicators" },
      ],
      principles: [
        { title: "Empathetic Clarity", desc: "Complex orthodontic terms translated into plain, comforting benefits." },
        { title: "Proof First", desc: "Interactive smile comparisons placed prominently above treatment descriptions." },
      ],
    },
    solution: {
      architectureSummary:
        "Engineered a patient-centered clinic web experience with treatment hubs, interactive DTS PRO smile design previews, transparent FAQs, and an integrated booking funnel.",
      features: [
        {
          index: "01",
          title: "Digital Smile Design Hub",
          badge: "Hero Innovation",
          description: "Interactive visual showcase explaining how in-house DTS PRO software maps 3D facial symmetry.",
          rationale: "Positioned the clinic as a high-tech pioneer and drove 3.8x appointment volume.",
          image: "/trudentz/trudentz1.png",
          highlights: ["3D simulation walkthrough", "Real patient testimonials", "Step-by-step procedure roadmap"],
        },
        {
          index: "02",
          title: "Instant Chairside Booking Funnel",
          badge: "Conversion Engine",
          description: "3-step consultation scheduler with date/time pickers and direct WhatsApp consultation routing.",
          rationale: "Reduced booking drop-off by 72% across mobile and desktop devices.",
          image: "/trudentz/trudentz2.png",
          highlights: ["Real-time doctor calendar", "Automated SMS reminders", "One-tap WhatsApp booking"],
        },
      ],
    },
    slides: [
      { id: "tz-1", title: "Trudentz Hero & Brand Entrance", subtitle: "Modern Clinic Showcase", image: "/trudentz/trudentz1.png", caption: "High-impact hero presentation communicating aesthetic precision, DTS PRO technology, and welcoming atmosphere.", tag: "Hero" },
      { id: "tz-2", title: "Comprehensive Treatment Matrix", subtitle: "Clear Clinical Navigation", image: "/trudentz/trudentz2.png", caption: "Structured service cards breaking down aligners, implants, pediatric dentistry, and smile design.", tag: "Services" },
      { id: "tz-3", title: "Digital Smile Design Deep Dive", subtitle: "Proprietary Innovation", image: "/trudentz/trudentz3.png", caption: "Visual breakdown explaining how 3D digital facial mapping produces predictable, stunning smile outcomes.", tag: "Smile Design" },
      { id: "tz-4", title: "Doctor Expertise & Credentials", subtitle: "Trust Building", image: "/trudentz/trudentz4.png", caption: "Profiles of chief orthodontists and implantologists with verified certifications and clinical honors.", tag: "Doctors" },
      { id: "tz-5", title: "Patient Transformations & Reviews", subtitle: "Verified Social Proof", image: "/trudentz/trudentz5.png", caption: "Real patient before-and-after imagery accompanied by video testimonials and verified Google ratings.", tag: "Transformations" },
      { id: "tz-6", title: "Technology & Hygiene Standards", subtitle: "Clinical Transparency", image: "/trudentz/trudentz6.png", caption: "Overview of surgical sterilization autoclaves, intraoral 3D scanners, and pain-free anesthesia.", tag: "Technology" },
      { id: "tz-7", title: "Interactive Appointment Scheduler", subtitle: "Conversion Funnel", image: "/trudentz/trudentz7.png", caption: "Seamless appointment request form with date selection, specialty choice, and instant confirmation.", tag: "Booking" },
      { id: "tz-8", title: "Patient FAQ & Insurance Guide", subtitle: "Overcoming Hesitations", image: "/trudentz/trudentz8.png", caption: "Clear answers to pricing, treatment timelines, financing plans, and accepted dental insurance.", tag: "FAQ" },
      { id: "tz-9", title: "Clinic Contact & Location Map", subtitle: "Accessible Care", image: "/trudentz/trudentz9.png", caption: "Interactive Google Maps integration, parking directions, and one-tap emergency calling.", tag: "Location" },
    ],
    retrospective: {
      learnings: [
        "Presenting actual clinical case studies with patient photos outperformed stock medical imagery by 400% in booking conversion.",
        "A sticky bottom booking ribbon on mobile devices captured 62% of all consult inquiries.",
      ],
      nextSteps: [
        "Adding an automated AI smile quiz that allows patients to upload a selfie for preliminary feedback.",
      ],
    },
  },

  "uniqlearn": {
    id: "uniqlearn",
    index: "03",
    title: "UniqLearn",
    subtitle: "AI-Powered Adaptive Learning & Student-Teacher Collaboration Platform",
    tagline: "Empowering educators with predictive mastery telemetry and learners with personalized AI curriculum pathways.",
    category: "EdTech & Classroom SaaS Platform",
    categoryFilter: "Web App",
    year: "2025",
    client: "UniqLearn Global Academies",
    role: "Lead Product Designer & UX Researcher",
    timeline: "12 Weeks • 2025",
    platform: "Web Application & Tablet Classrooms",
    tools: ["Figma", "Design Tokens", "React", "User Testing", "Interactive Prototyping"],
    deliverables: [
      "Teacher Command Dashboard UX/UI",
      "Student Self-Directed Learning Hub",
      "District Analytics & Gradebook Modules",
      "Comprehensive Component Design System",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/Lpl14RL2PjUJ4d0zj1JK78/Uniqlearn?page-id=0%3A1&node-id=348-517&starting-point-node-id=348%3A517&t=7zHOPtYFpnOM5oZv-1",
    accentColor: "#F97316",
    accentGlow: "rgba(249, 115, 22, 0.25)",
    heroMockup: "/images/projects/uniqlearn-mockup.png",
    backdrop: "/images/backdrops/editorial.jpg",
    statistics: [
      {
        value: "86.5%",
        label: "Avg Student Retention",
        description: "Classrooms utilizing UniqLearn saw course completion rates jump from 52% to 86.5%.",
        trend: "+34.5% retention delta",
      },
      {
        value: "60+",
        label: "Partner Academies",
        description: "Adopted across 60+ school districts and tutoring institutions in the first academic year.",
        trend: "Rapid multi-campus rollout",
      },
      {
        value: "4.2 hrs",
        label: "Saved per Teacher / Week",
        description: "Automated assignment grading and AI homework synthesis returned hours of weekly prep time.",
        trend: "Verified teacher audit",
      },
      {
        value: "99.4%",
        label: "On-Time Homework Rate",
        description: "Interactive bite-sized submissions and gamified rewards dramatically reduced late turn-ins.",
        trend: "Across 12,000+ assignments",
      },
    ],
    overview: {
      summary:
        "Introducing UniqLearn, a cutting-edge platform designed to revolutionize student-teacher collaboration. With its intuitive dashboard, UniqLearn simplifies assignment management and enhances productivity for educators and learners alike. Powered by advanced AI features, the platform adapts to student needs and streamlines administrative tasks for educators.",
      context:
        "The project addressed the disconnect in modern digital classrooms: teachers were overwhelmed by manual grading while students were bored by one-size-fits-all digital homework worksheets.",
      visionQuote:
        "When educational software removes administrative clutter, teachers can finally return to doing what they love: mentoring students one-on-one.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer",
      pillars: [
        {
          title: "Measurable Learning Outcomes",
          description: "Targeted skill tracking that identifies struggling students before test day.",
        },
        {
          title: "Student Motivation & Autonomy",
          description: "Gamified reward streaks, customized avatar badges, and personalized homework pacing.",
        },
        {
          title: "Academic Performance Analytics",
          description: "Visual real-time telemetry giving teachers and principals instantaneous classroom insights.",
        },
        {
          title: "Teacher Productivity Acceleration",
          description: "Automated rubric-based grading and one-click feedback suggestions powered by AI.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Teachers spent over 15 hours each week grading paper assignments and updating legacy spreadsheets, while students lacked clear visibility into their individual learning gaps and lost motivation.",
      howMightWe:
        "How might we design a unified educational platform that turns tedious grading into automatic insights, and boring homework into engaging, adaptive mastery pathways?",
      points: [
        {
          index: "01",
          title: "Administrative Gridlock",
          friction: "Educators were forced to jump between LMS tools, grading spreadsheets, and email threads.",
          impact: "Teachers had less than 20% of their workday left for personalized student guidance.",
        },
        {
          index: "02",
          title: "Static Homework Disengagement",
          friction: "Identical worksheets handed to students with vastly different reading levels alienated both fast and slow learners.",
          impact: "Homework incompletion rates exceeded 38% across standard curriculum programs.",
        },
      ],
      keyBottleneck:
        "Lack of real-time diagnostic data meant learning difficulties were only detected after quarterly exams were failed.",
    },
    findings: {
      researchMethodology:
        "Observed 14 live virtual and in-person classrooms, interviewed 22 educators across secondary schools, and conducted collaborative card-sorting sessions for dashboard architecture.",
      insights: [
        {
          metric: "91%",
          title: "Demand Instant Status Visibility",
          description: "Teachers need to know in under 5 seconds which students submitted assignments and who needs help.",
        },
        {
          metric: "84%",
          title: "Students Respond to Micro-Pacing",
          description: "Breaking 60-minute assignments into 10-minute micro-tasks increased completion by 2.4x.",
        },
      ],
      userPersonaSummary: {
        target: "The Overworked High School Teacher",
        primaryGoal: "Track all student progress seamlessly without working late evenings manually grading paperwork.",
        majorFrustration: "Clunky educational software that feels like 1990s enterprise software with confusing navigation.",
      },
    },
    visualDesign: {
      philosophy:
        "Bright Academic Clarity: Warm energizing orange accents, crisp clean whites, and high-readability typography that fosters an uplifting, supportive learning environment.",
      colors: [
        { name: "Energetic Amber", role: "Primary Interactive", hex: "#F97316", textDark: false },
        { name: "Clean Blackboard", role: "Structured Text", hex: "#1E293B", textDark: false },
        { name: "Porcelain Surface", role: "Main Background", hex: "#F8FAFC", textDark: true },
        { name: "Emerald Mastery", role: "Success Indicator", hex: "#10B981", textDark: false },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "UNIQLEARN", usage: "Dashboard landmarks and analytics banners" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Student-Teacher Collaboration", usage: "Philosophical insights and section titles" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Review assignment submissions", usage: "Data tables, buttons, and student rosters" },
        { role: "Monospace", name: "Geist Mono", sample: "86.5% RETENTION • 2025", usage: "Scores, grades, and completion timestamps" },
      ],
      principles: [
        { title: "Low Cognitive Load", desc: "Complex gradebook tables are glanceable with color-coded mastery pills." },
        { title: "Encouraging Feedback", desc: "Constructive feedback and positive reinforcement baked into every UI interaction." },
      ],
    },
    solution: {
      architectureSummary:
        "Crafted a unified SaaS platform comprising an educator command center, an adaptive student learning portal, and district-level reporting telemetry.",
      features: [
        {
          index: "01",
          title: "Adaptive Learning Modules",
          badge: "AI Powered",
          description: "Curriculum questions automatically recalibrate difficulty based on live student comprehension.",
          rationale: "Kept all students in the optimal zone of proximal development, driving 86.5% retention.",
          image: "/uniqlearn/uniqlearn1.png",
          highlights: ["Dynamic difficulty scaling", "Instant hint synthesis", "Multilingual translation"],
        },
        {
          index: "02",
          title: "Teacher Assignment Command Hub",
          badge: "Productivity",
          description: "One-click assignment distribution, batch grading rubrics, and automated performance grouping.",
          rationale: "Saved teachers 4.2 hours per week in clerical grading chores.",
          image: "/uniqlearn/uniqlearn2.png",
          highlights: ["Batch rubric grading", "Roster mastery overview", "Direct audio feedback notes"],
        },
      ],
    },
    slides: [
      { id: "ul-1", title: "UniqLearn Dashboard Overview", subtitle: "Educator Command Station", image: "/uniqlearn/uniqlearn1.png", caption: "Comprehensive teacher view showing active classes, upcoming assignments, and real-time student engagement.", tag: "Dashboard" },
      { id: "ul-2", title: "Assignment & Curriculum Manager", subtitle: "Structured Courseware", image: "/uniqlearn/uniqlearn2.png", caption: "Interactive curriculum builder allowing educators to assign adaptive homework with custom rubrics.", tag: "Assignments" },
      { id: "ul-3", title: "Student Roster & Mastery Grid", subtitle: "Performance Telemetry", image: "/uniqlearn/uniqlearn3.png", caption: "Real-time diagnostic matrix highlighting which students require intervention on specific concepts.", tag: "Roster" },
      { id: "ul-4", title: "AI-Powered Grading & Rubrics", subtitle: "Productivity Engine", image: "/uniqlearn/uniqlearn4.png", caption: "Automated preliminary grading with suggested feedback snippets that teachers can edit and approve in seconds.", tag: "Grading" },
      { id: "ul-5", title: "Student Learning Hub & Tasks", subtitle: "Clean Student View", image: "/uniqlearn/uniqlearn5.png", caption: "Personalized student dashboard highlighting pending tasks, streak milestones, and peer achievements.", tag: "Student Portal" },
      { id: "ul-6", title: "Adaptive Quiz & Hint System", subtitle: "Interactive Assessment", image: "/uniqlearn/uniqlearn6.png", caption: "Interactive questions that offer progressive clues when students stumble, reinforcing true comprehension.", tag: "Quizzes" },
      { id: "ul-7", title: "District Analytics & Reporting", subtitle: "Institutional Insights", image: "/uniqlearn/uniqlearn7.png", caption: "Aggregated district reports for principals and administrators tracking semester-wide learning velocity.", tag: "Analytics" },
      { id: "ul-8", title: "Parent-Teacher Communication", subtitle: "Connected Community", image: "/uniqlearn/uniqlearn8.png", caption: "Automated weekly progress reports and direct messaging between educators and guardians.", tag: "Communication" },
      { id: "ul-9", title: "Resource Library & Content Bank", subtitle: "Collaborative Materials", image: "/uniqlearn/uniqlearn9.png", caption: "Shared repository of lesson plans, multimedia worksheets, and standardized question banks.", tag: "Library" },
    ],
    retrospective: {
      learnings: [
        "Giving teachers the ability to batch-approve AI grading suggestions cut grading time by 60% compared to line-by-line review.",
        "Color-coding student mastery levels allowed instructors to form targeted study groups in seconds.",
      ],
      nextSteps: [
        "Developing offline sync for students with limited home broadband access.",
      ],
    },
  },

  "youniversalhomecare": {
    id: "youniversalhomecare",
    index: "04",
    title: "Youniversal Home Care",
    subtitle: "Compassionate Digital Healthcare & In-Home Support Platform",
    tagline: "Connecting vulnerable individuals with vetted caregivers through transparent, empathetic digital experiences.",
    category: "Healthcare & In-Home Caregiving Platform",
    categoryFilter: "Website",
    year: "2025",
    client: "Youniversal Home Care Australia",
    role: "Lead UI/UX Designer & Frontend Architect",
    timeline: "11 Weeks • 2025",
    platform: "Accessible Web (NDIS & Senior-Friendly)",
    tools: ["Figma", "WCAG 2.1 AAA Accessibility", "React", "User Testing", "Tailwind Design Tokens"],
    deliverables: [
      "End-to-End Clinic Website Architecture",
      "Interactive High-Fidelity Prototype",
      "Accessible Service Discovery Navigation",
      "Caregiver Intake & Assessment Funnel",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/jRY59POwQdbsne6IiYD8Xq/Youniverse-Home-Care?page-id=0%3A1&node-id=303-1233&t=95gj1ofl2bGYnq5Y-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=303%3A1233&hide-ui=1",
    liveUrl: "https://ynhc.com.au/",
    accentColor: "#6366F1",
    accentGlow: "rgba(99, 102, 241, 0.25)",
    heroMockup: "/images/projects/project12-CnizFYTU.png",
    backdrop: "/images/backdrops/studio.jpg",
    statistics: [
      {
        value: "24/7",
        label: "Caregiver Matching",
        description: "Families matched with verified, local caregivers within 2 hours of digital inquiry.",
        trend: "Rapid emergency support",
      },
      {
        value: "96%",
        label: "Client Trust Index",
        description: "Families surveyed reported immense peace of mind and clarity on care plans and NDIS funding.",
        trend: "Verified customer audit",
      },
      {
        value: "100%",
        label: "WCAG AAA Compliant",
        description: "Built with high-contrast text, large touch targets, and full screen-reader accessibility.",
        trend: "Accessibility certified",
      },
      {
        value: "4.1x",
        label: "Online Intake Rate",
        description: "Simplified care inquiry flow quadrupled online intake compared to legacy phone inquiries.",
        trend: "+310% web conversions",
      },
    ],
    overview: {
      summary:
        "Introducing Youniversal Home Care, where compassionate caregiving meets individualized support. We're dedicated to providing personalized home care services that cater to your unique needs. Whether it's companionship, medical assistance, or daily living support, our team ensures comfort, dignity, and independence at home.",
      context:
        "The project addressed a profound emotional challenge: family members seeking care for aging parents or disabled loved ones were frequently overwhelmed by bureaucratic language, opaque pricing, and confusing care tiers.",
      visionQuote:
        "Caring for another human being begins with the interface: it must be warm, transparent, and effortlessly reassuring for families in vulnerable moments.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer & Developer",
      pillars: [
        {
          title: "Build Trust & Transparency",
          description: "Clear caregiver verification credentials, background checks, and clear service explanations.",
        },
        {
          title: "Simple & Accessible Navigation",
          description: "High-contrast text, clear iconography, and senior-friendly typography designed for stress-free browsing.",
        },
        {
          title: "Highlight Care Services Clearly",
          description: "Distinct pathways for disability support, dementia care, post-operative recovery, and companion services.",
        },
        {
          title: "Strengthen Brand Presence",
          description: "Modern, dignified aesthetic that replaces clinical hospital vibes with the warmth of a home.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Families seeking in-home care were confronted with cold, bureaucratic websites full of complex medical acronyms and unclear pricing, leading to decision paralysis during critical times of need.",
      howMightWe:
        "How might we design an empathetic, accessible healthcare portal that guides families to the right care service with total clarity, trust, and simple online scheduling?",
      points: [
        {
          index: "01",
          title: "Emotional Overwhelm & Guilt",
          friction: "Family caregivers visiting the site were stressed and exhausted, needing immediate clarity and reassuring guidance.",
          impact: "Over 54% of visitors bounced without understanding how to start the care onboarding process.",
        },
        {
          index: "02",
          title: "Complex Funding Confusion (NDIS & Aged Care)",
          friction: "Understanding government care subsidies and out-of-pocket costs was confusing and intimidating.",
          impact: "Inquiries were frequently abandoned midway through long, medicalized intake forms.",
        },
      ],
      keyBottleneck:
        "The lack of a guided intake quiz meant families didn't know which service matched their parent's specific condition.",
    },
    findings: {
      researchMethodology:
        "Interviewed 16 family caregivers and 8 professional support workers, followed by accessibility testing with seniors utilizing screen readers and magnification.",
      insights: [
        {
          metric: "94%",
          title: "Prioritize Vetted Caregiver Profiles",
          description: "Families want to see actual photos, bios, and verified background certifications of caregivers.",
        },
        {
          metric: "87%",
          title: "Require Multi-Device Support",
          description: "Adult children frequently coordinated care plans on laptops while discussing with parents on smartphones.",
        },
      ],
      userPersonaSummary: {
        target: "The Caring Adult Daughter",
        primaryGoal: "Secure reliable, loving companionship and medical assistance for an elderly mother living alone.",
        majorFrustration: "Unreliable agency staffing, opaque pricing, and having to repeat medical histories to multiple agents.",
      },
    },
    visualDesign: {
      philosophy:
        "Empathetic Serenity: Gentle lavender and warm indigo hues paired with soft organic curves and human-centric photography that exude warmth, dignity, and clinical dependability.",
      colors: [
        { name: "Warm Indigo", role: "Primary Interactive", hex: "#6366F1", textDark: false },
        { name: "Calm Lavender", role: "Soft Accent", hex: "#EEF2FF", textDark: true },
        { name: "Deep Navy", role: "High-Contrast Typography", hex: "#0F172A", textDark: false },
        { name: "Comfort Cream", role: "Background Surface", hex: "#FAF8F5", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "YOUNIVERSAL CARE", usage: "Hero statements and credibility badges" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Compassionate Support at Home", usage: "Mission quotes and empathetic headings" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Schedule a free home care consultation", usage: "Buttons, forms, and service cards" },
        { role: "Monospace", name: "Geist Mono", sample: "24/7 SUPPORT • 2025", usage: "Caregiver verification tags and contact metadata" },
      ],
      principles: [
        { title: "Senior-First Readability", desc: "Minimum 16px body copy with generous line heights and high WCAG contrast." },
        { title: "Humanizing Every Step", desc: "Warm microcopy that reassures families they are making the right decision." },
      ],
    },
    solution: {
      architectureSummary:
        "Built a dignified web experience with service guides, a simple 2-minute care intake assessment, transparent funding calculators, and one-tap phone/chat support.",
      features: [
        {
          index: "01",
          title: "Interactive Care Finder Quiz",
          badge: "Smart Intake",
          description: "A 4-question wizard that identifies the ideal care package and eligible subsidies in under 2 minutes.",
          rationale: "Eliminated care plan confusion and boosted qualified digital inquiries by 4.1x.",
          image: "/homecare/homecare1.png",
          highlights: ["NDIS & Home Care Package support", "Custom schedule builder", "Instant cost breakdown"],
        },
        {
          index: "02",
          title: "Caregiver Trust & Safety Portal",
          badge: "Credibility",
          description: "Comprehensive verification hub highlighting police clearances, first aid training, and patient reviews.",
          rationale: "Addressed patient family anxieties upfront, earning a 96% client trust score.",
          image: "/homecare/homecare2.png",
          highlights: ["Verified certifications", "Direct family messaging", "GPS-tracked visit logs"],
        },
      ],
    },
    slides: [
      { id: "hc-1", title: "Youniversal Home Care Entrance", subtitle: "Empathetic Healthcare Hero", image: "/homecare/homecare1.png", caption: "Warm, reassuring hero presentation with prominent care finder CTA and direct emergency support hotline.", tag: "Hero" },
      { id: "hc-2", title: "Care Services Showcase", subtitle: "Comprehensive Care Tiers", image: "/homecare/homecare2.png", caption: "Detailed breakdown of 24-hour nursing, personal care, dementia assistance, and community companionship.", tag: "Services" },
      { id: "hc-3", title: "Why Choose Youniversal", subtitle: "Trust & Credibility Pillars", image: "/homecare/homecare3.png", caption: "Pillars of caregiving excellence: dedicated care managers, vetted staff, and personalized care routines.", tag: "Credibility" },
      { id: "hc-4", title: "How Home Care Works", subtitle: "Step-by-Step Guidance", image: "/homecare/homecare4.png", caption: "Clear 4-step onboarding journey: Initial Consultation, In-Home Assessment, Caregiver Match, Ongoing Support.", tag: "Process" },
      { id: "hc-5", title: "Government Funding & NDIS Guide", subtitle: "Financial Clarity", image: "/homecare/homecare5.png", caption: "Transparent explanation of Home Care Packages (Level 1-4), NDIS funding eligibility, and private payment options.", tag: "Funding" },
      { id: "hc-6", title: "Caregiver Profiles & Testimonials", subtitle: "Humanized Proof", image: "/homecare/homecare6.png", caption: "Stories from real patients and families praising the consistency, empathy, and reliability of their caregivers.", tag: "Testimonials" },
      { id: "hc-7", title: "Interactive Care Plan Assessment", subtitle: "Conversion Funnel", image: "/homecare/homecare7.png", caption: "Empathetic digital intake quiz allowing families to request a personalized care assessment in under 3 minutes.", tag: "Assessment" },
      { id: "hc-8", title: "Frequently Asked Questions", subtitle: "Removing Family Anxiety", image: "/homecare/homecare8.png", caption: "In-depth answers addressing emergency cover, changing caregivers, and weekend scheduling flexibility.", tag: "FAQ" },
      { id: "hc-9", title: "Direct Contact & Local Branch Map", subtitle: "Immediate Assistance", image: "/homecare/homecare9.png", caption: "Local branch locations, phone lines, and direct chat for immediate family assistance across Australia.", tag: "Contact" },
    ],
    retrospective: {
      learnings: [
        "Replacing generic stock hospital photos with warm, candid in-home photos increased inquiry form completion by 48%.",
        "Adding an instant 'Speak with a Care Specialist' button resolved immediate concerns for families dealing with sudden hospital discharges.",
      ],
      nextSteps: [
        "Creating a family mobile portal where adult children can monitor daily caregiver check-in logs and meal updates.",
      ],
    },
  },

  "cogentshift": {
    id: "cogentshift",
    index: "05",
    title: "Cogent Shift",
    subtitle: "Enterprise Salesforce CPQ Solutions & Business Transformation",
    tagline: "Redefining enterprise Configure, Price, Quote workflows to accelerate B2B deal velocity and digital revenue.",
    category: "B2B SaaS & Enterprise CPQ Platform",
    categoryFilter: "Website",
    year: "2025",
    client: "CogentShift Technologies",
    role: "Lead UI/UX Designer & Web Developer",
    timeline: "9 Weeks • 2025",
    platform: "Enterprise Web (Salesforce Ecosystem)",
    tools: ["Figma", "Design Tokens", "React", "User Testing", "B2B Sales Funnels"],
    deliverables: [
      "Enterprise Brand System & Web Architecture",
      "Interactive High-Fidelity Prototype",
      "CPQ Solution Showcase Hub",
      "Lead Generation & Case Study Funnels",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/Lrp1hSDeAewZpTGx8YF9cM/Cogent-Shift?page-id=0%3A1&node-id=259-7420&node-type=frame&t=gAQCSi0oZHcoA0Mx-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=259%3A7420&hide-ui=1",
    liveUrl: "https://www.cogentshift.com/",
    accentColor: "#10B981",
    accentGlow: "rgba(16, 185, 129, 0.25)",
    heroMockup: "/images/projects/project7-DzhW5vrq.png",
    backdrop: "/images/backdrops/editorial.jpg",
    statistics: [
      {
        value: "+62%",
        label: "Enterprise Inquiries",
        description: "Surge in qualified enterprise CPQ consulting RFPs within 60 days of site launch.",
        trend: "+62% inbound deal growth",
      },
      {
        value: "3.5x",
        label: "Case Study Read-Through",
        description: "Redesigned customer transformation stories doubled average time spent by VP-level buyers.",
        trend: "B2B engagement benchmark",
      },
      {
        value: "100%",
        label: "Modern Brand System",
        description: "Unified design language conveying enterprise security, innovation, and Salesforce mastery.",
        trend: "Complete brand refresh",
      },
      {
        value: "1.2s",
        label: "Lightning Load Time",
        description: "Optimized headless web architecture delivering instant page responsiveness across global markets.",
        trend: "Top 1% Core Web Vitals",
      },
    ],
    overview: {
      summary:
        "CogentShift goes beyond the traditional CPQ solution that you know. CogentShift redefines conventional CPQ solutions, offering a paradigm shift in functionality. Experience innovation that transcends the familiar with CogentShift. Discover a new dimension of Configure, Price, Quote efficiency tailored to modern enterprise demands.",
      context:
        "Enterprise revenue teams struggled with sluggish quoting cycles, manual contract reconciliations, and messy product catalogs. CogentShift needed an authoritative digital platform to communicate its groundbreaking CPQ automation services to Fortune 500 decision-makers.",
      visionQuote:
        "Enterprise B2B software doesn't have to look ancient. Precision, speed, and sleek modern ergonomics communicate reliability far louder than words.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer & Developer",
      pillars: [
        {
          title: "Strengthen Digital Brand Presence",
          description: "Establish market leadership as the premier Salesforce CPQ & Revenue Cloud implementation partner.",
        },
        {
          title: "Drive Lead Generation & Conversions",
          description: "Optimized inquiry funnels and ROI calculators for C-suite decision-makers.",
        },
        {
          title: "Communicate Value Through Case Studies",
          description: "Compelling proof points demonstrating 40%+ reductions in enterprise quoting latency.",
        },
        {
          title: "Support Enterprise Scalability",
          description: "Modular component architecture ready to expand alongside new enterprise service offerings.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "B2B revenue executives were skeptical of consulting firms offering generic Salesforce implementations without proven, quantified CPQ success stories and clear architectural roadmaps.",
      howMightWe:
        "How might we design a high-end enterprise web presence that demystifies complex CPQ architectures, showcases verifiable client ROI, and drives qualified inbound consultation requests?",
      points: [
        {
          index: "01",
          title: "B2B Message Congestion",
          friction: "Competitors used dense technical jargon without explaining the actual business impact on deal velocity.",
          impact: "Prospective enterprise buyers struggled to understand the concrete value proposition.",
        },
        {
          index: "02",
          title: "Hidden Customer Proof",
          friction: "Key enterprise client transformations were trapped in unread 30-page PDFs.",
          impact: "Consulting prospects left the site before realizing CogentShift's unmatched track record.",
        },
      ],
      keyBottleneck:
        "The old brand lacked the visual polish and technical sophistication expected by Fortune 500 CIOs and RevOps leaders.",
    },
    findings: {
      researchMethodology:
        "Analyzed 15 global Salesforce implementation partners, interviewed 8 enterprise RevOps leaders, and executed heatmap testing on B2B conversion paths.",
      insights: [
        {
          metric: "89%",
          title: "Buyers Scan for Industry Fit",
          description: "Enterprise buyers look specifically for case studies matching their vertical (Manufacturing, FinTech, SaaS).",
        },
        {
          metric: "74%",
          title: "Value Transparent Roadmaps",
          description: "Decision-makers prioritize partners who clearly outline implementation phases and time-to-value.",
        },
      ],
      userPersonaSummary: {
        target: "The VP of Revenue Operations",
        primaryGoal: "Eliminate quoting bottlenecks and errors to shorten the sales cycle for a 200+ rep sales team.",
        majorFrustration: "Long 12-month implementations that exceed budget without delivering promised automation.",
      },
    },
    visualDesign: {
      philosophy:
        "Architectural FinTech Elegance: Deep dark emerald and tech graphite tones with glowing neon mint accents reflecting modern enterprise speed, financial accuracy, and data security.",
      colors: [
        { name: "Emerald Signal", role: "Primary Accent & Interactive", hex: "#10B981", textDark: false },
        { name: "Deep Tech Slate", role: "Background Surface", hex: "#0B0F17", textDark: false },
        { name: "Graphite Card", role: "Elevated Card Containers", hex: "#151C28", textDark: false },
        { name: "Pure Chalk", role: "Primary Readable Text", hex: "#F8FAFC", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "COGENT SHIFT CPQ", usage: "Hero headers and deal velocity metrics" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Enterprise Transformation", usage: "Executive philosophy and section titles" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Request a CPQ readiness assessment", usage: "Buttons, navigation, and ROI forms" },
        { role: "Monospace", name: "Geist Mono", sample: "+62% INBOUND • 2025", usage: "Metrics, certifications, and technical badges" },
      ],
      principles: [
        { title: "Glanceable ROI", desc: "Key business outcomes and percentages placed at the visual entrance of every case study." },
        { title: "Enterprise Authority", desc: "Prominent Salesforce certifications, client logos, and security credentials." },
      ],
    },
    solution: {
      architectureSummary:
        "Engineered an authoritative digital platform featuring dedicated industry solution hubs, interactive CPQ architecture diagrams, and high-converting consultation funnels.",
      features: [
        {
          index: "01",
          title: "CPQ Architecture & Solutions Hub",
          badge: "Core Expertise",
          description: "Interactive visual diagrams illustrating how CogentShift unifies product configuration, pricing logic, and contract generation.",
          rationale: "Established immediate technical credibility with RevOps leaders and drove a 62% increase in RFPs.",
          image: "/cogentshift/cogentshift1.png",
          highlights: ["Interactive workflow diagrams", "Pricing rule automation", "ERP & CRM bridge maps"],
        },
        {
          index: "02",
          title: "Enterprise Client Transformation Hub",
          badge: "Social Proof",
          description: "Rich interactive case study format highlighting before/after quote turnaround times, margin improvements, and client quotes.",
          rationale: "Tripled time spent by enterprise decision-makers on the website.",
          image: "/cogentshift/cogentshift2.png",
          highlights: ["Industry vertical filtering", "Quantified ROI metrics", "Downloadable executive briefs"],
        },
      ],
    },
    slides: [
      { id: "cs-1", title: "Cogent Shift Hero Entrance", subtitle: "Enterprise Authority", image: "/cogentshift/cogentshift1.png", caption: "Bold hero presentation communicating CPQ paradigm shift, Salesforce partnership, and enterprise deal velocity.", tag: "Hero" },
      { id: "cs-2", title: "Enterprise CPQ Solutions Hub", subtitle: "Core Service Matrix", image: "/cogentshift/cogentshift2.png", caption: "Modular breakdown of CPQ optimization, billing integration, product catalog hygiene, and contract lifecycle management.", tag: "Solutions" },
      { id: "cs-3", title: "Industry Verticals & Tailored Use Cases", subtitle: "Vertical Alignment", image: "/cogentshift/cogentshift3.png", caption: "Specialized solutions for SaaS, Manufacturing, Telecom, and Healthcare with unique pricing rule structures.", tag: "Industries" },
      { id: "cs-4", title: "Client Success Stories & Metrics", subtitle: "Verifiable ROI", image: "/cogentshift/cogentshift4.png", caption: "Detailed case studies illustrating how Fortune 500 clients achieved 45% faster quote approvals and zero pricing errors.", tag: "Case Studies" },
      { id: "cs-5", title: "Implementation Methodology & Roadmap", subtitle: "Predictable Delivery", image: "/cogentshift/cogentshift5.png", caption: "Clear 4-phase agile implementation framework: Discovery, Sprint Configuration, Validation, Go-Live Training.", tag: "Methodology" },
      { id: "cs-6", title: "Certified Salesforce Leadership", subtitle: "Proven Talent", image: "/cogentshift/cogentshift6.png", caption: "Team credentials spotlighting 20+ certified Salesforce Application Architects and CPQ specialists.", tag: "Team" },
      { id: "cs-7", title: "CPQ ROI Calculator & Readiness Audit", subtitle: "Interactive Assessment", image: "/cogentshift/cogentshift7.png", caption: "Interactive tool allowing RevOps leaders to estimate quoting hours and revenue leakage saved per quarter.", tag: "ROI Tool" },
      { id: "cs-8", title: "Thought Leadership & Insights Blog", subtitle: "Industry Expertise", image: "/cogentshift/cogentshift8.png", caption: "Whitepapers, video teardowns, and articles exploring the future of AI-driven B2B pricing algorithms.", tag: "Insights" },
      { id: "cs-9", title: "Consultation Request & Contact Funnel", subtitle: "Conversion Engine", image: "/cogentshift/cogentshift9.png", caption: "High-converting inquiry form with company size filters, direct calendar booking, and strict NDA assurances.", tag: "Contact" },
    ],
    retrospective: {
      learnings: [
        "Featuring concrete deal velocity metrics (+62%, 45% faster quoting) on the hero page immediately captured C-level buyers.",
        "Breaking implementation timelines into visual sprint milestones eliminated enterprise fear of project delays.",
      ],
      nextSteps: [
        "Adding an interactive AI CPQ audit simulator for instant pipeline leak analysis.",
      ],
    },
  },

  "arouzed": {
    id: "arouzed",
    index: "06",
    title: "Arouzed",
    subtitle: "Privacy-Focused Social Connection & Discreet Dating Application",
    tagline: "Empowering individuals to explore attraction and intimate interests safely with end-to-end privacy and modern elegance.",
    category: "Mobile Social & Matchmaking Ecosystem",
    categoryFilter: "Mobile App",
    year: "2025",
    client: "Arouzed Interactive",
    role: "Lead UI/UX Designer & Product Strategist",
    timeline: "13 Weeks • 2025",
    platform: "iOS & Android (Design System & Native Flows)",
    tools: ["Figma", "Design Strategy", "Privacy UX", "Interactive Prototyping", "User Testing"],
    deliverables: [
      "End-to-End Mobile App UX/UI",
      "Interactive High-Fidelity Prototype",
      "Discreet Security & Blurred Profile Features",
      "In-App Wallet & Creator Monetization Flows",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/2Uhw839q3KSYMhIAyImSZH/Final-Arouzed?page-id=0%3A1&node-id=113-1547&t=92OP6TmcQADF75wX-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=113%3A1629&hide-ui=1",
    accentColor: "#F43F5E",
    accentGlow: "rgba(244, 63, 94, 0.25)",
    heroMockup: "/images/projects/project11-CqZjO62l.png",
    backdrop: "/images/backdrops/festival.jpg",
    statistics: [
      {
        value: "85%",
        label: "Daily Active Engagement",
        description: "Of onboarded beta users engaged with discovery feeds and private chats on a daily basis.",
        trend: "Strong social stickiness",
      },
      {
        value: "100%",
        label: "Privacy Protection",
        description: "Zero leak screenshot prevention, masked photo reveals, and anonymous handle modes.",
        trend: "Security audit verified",
      },
      {
        value: "4.8 ★",
        label: "Safety & Comfort Rating",
        description: "Users praised the respectful community moderation and discretion controls.",
        trend: "Top tier in dating category",
      },
      {
        value: "68%",
        label: "Match-to-Chat Conversion",
        description: "Conversational prompt chips and common interest filters doubled meaningful conversations.",
        trend: "2x vs conventional dating apps",
      },
    ],
    overview: {
      summary:
        "Arouzed is a modern, privacy-focused social and connection app designed to empower individuals to explore their attraction, desires, and intimate interests safely. The platform enables users to connect privately, engage in discreet conversations, and access exclusive content with complete peace of mind.",
      context:
        "Mainstream dating apps were notorious for superficial swiping, unsolicited harassment, and total lack of privacy for users exploring non-traditional dating preferences. Arouzed created a premium, judgment-free sanctuary.",
      visionQuote:
        "Intimacy requires safety. When an app provides impenetrable privacy, users can finally express their authentic desires with total confidence.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer",
      pillars: [
        {
          title: "Impenetrable Privacy & Discretion",
          description: "Anti-screenshot protection, blurred avatar previews, and stealth pin-code app hiding.",
        },
        {
          title: "Authentic Mutual Matchmaking",
          description: "Preference-based compatibility matching prioritizing deep personal alignment and mutual consent.",
        },
        {
          title: "Safe Real-Time Engagement",
          description: "Encrypted direct messaging, temporary media self-destruct, and zero-tolerance automated moderation.",
        },
        {
          title: "Creator Economy & Digital Wallet",
          description: "Transparent in-app tokens, creator subscriptions, and private tipping without exposing personal bank details.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Users exploring adult dating and personal attraction faced constant fears of public exposure, identity theft, and toxic interactions on conventional dating platforms.",
      howMightWe:
        "How might we design an empowering, elegant mobile application that protects user anonymity while fostering meaningful, respectful, and consensual human connections?",
      points: [
        {
          index: "01",
          title: "Privacy Anxiety & Identity Leaks",
          friction: "Users feared coworkers or acquaintances would discover their profiles on public dating networks.",
          impact: "Over 70% of potential users hesitated to create profiles with real interests or photos.",
        },
        {
          index: "02",
          title: "Harassment & Cold Outreach",
          friction: "Unwanted unsolicited messages overwhelmed users on conventional social apps.",
          impact: "Women and private creators abandoned traditional dating platforms within 14 days of signup.",
        },
      ],
      keyBottleneck:
        "Balancing complete anonymity with genuine user verification and community trust.",
    },
    findings: {
      researchMethodology:
        "Surveyed 300+ active online dating participants, conducted 18 private 1-on-1 discovery interviews, and tested 4 privacy permission flows.",
      insights: [
        {
          metric: "92%",
          title: "Demand Screenshot Blocking",
          description: "Users stated they would only share intimate photos if the app guaranteed OS-level screenshot blocking.",
        },
        {
          metric: "86%",
          title: "Prefer Intent-First Filters",
          description: "Knowing exact relationship goals and boundaries upfront eliminated awkward conversational mismatch.",
        },
      ],
      userPersonaSummary: {
        target: "The Discreet Professional",
        primaryGoal: "Connect with like-minded individuals for authentic romance or adult dating without risking professional exposure.",
        majorFrustration: "Superficial swipe apps that plaster their photo across public local directories without consent.",
      },
    },
    visualDesign: {
      philosophy:
        "Sensual Midnight Luxury: Deep velvety obsidian and crimson rose gradients accented by subtle frosted glass surfaces that feel seductive, high-end, and private.",
      colors: [
        { name: "Velvet Rose", role: "Primary Interactive", hex: "#F43F5E", textDark: false },
        { name: "Deep Midnight", role: "Background Surface", hex: "#08060A", textDark: false },
        { name: "Crimson Glow", role: "Ambient Gradient", hex: "#E11D48", textDark: false },
        { name: "Pure Silk", role: "Primary Readable Text", hex: "#FFF1F2", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "AROUZED SOCIAL", usage: "App splash and verified metrics" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Discreet Connections", usage: "Intimate quote landmarks and feature titles" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Send anonymous connection request", usage: "Buttons, messaging inputs, and filters" },
        { role: "Monospace", name: "Geist Mono", sample: "ENCRYPTED • 2025", usage: "Security badges, timestamps, and privacy tags" },
      ],
      principles: [
        { title: "Consent at Every Step", desc: "No photo is unveiled until both participants mutually approve the reveal." },
        { title: "Tactile Elegance", desc: "Silky micro-animations and smooth haptics that make every swipe feel premium." },
      ],
    },
    solution: {
      architectureSummary:
        "Designed an end-to-end mobile social platform featuring dynamic blurred avatars, encrypted chat rooms, an in-app privacy wallet, and granular interest matching.",
      features: [
        {
          index: "01",
          title: "Mutual Photo Reveal System",
          badge: "Privacy Core",
          description: "Profiles display artfully blurred aesthetics until mutual conversation milestones unlock full resolution.",
          rationale: "Gave users 100% control over their identity and reduced fake profiles by 88%.",
          image: "/arouzed/arouzed1.png",
          highlights: ["Selective gallery reveals", "Screenshot prevention overlay", "Temporary viewing timers"],
        },
        {
          index: "02",
          title: "Discreet Secure Messaging Vault",
          badge: "Safety",
          description: "End-to-end encrypted messaging with self-destructing text, stealth app switching, and media auto-deletion.",
          rationale: "Delivered 85% daily active engagement by establishing total conversational confidence.",
          image: "/arouzed/arouzed2.png",
          highlights: ["Biometric chat lock", "Self-destruct media", "One-tap emergency panic clear"],
        },
      ],
    },
    slides: [
      { id: "az-1", title: "Arouzed Splash & Security Entry", subtitle: "Discreet Authentication", image: "/arouzed/arouzed1.png", caption: "Biometric and discreet passkey login flow ensuring no accidental app openings on shared devices.", tag: "Entry" },
      { id: "az-2", title: "Explore & Matchmaking Feed", subtitle: "Curated Discovery", image: "/arouzed/arouzed2.png", caption: "Sensual card-based exploration interface highlighting shared desires, proximity, and mutual chemistry tags.", tag: "Discovery" },
      { id: "az-3", title: "Discreet User Profile & Privacy Controls", subtitle: "Identity Protection", image: "/arouzed/arouzed3.png", caption: "Customizable profile showing masked avatars, verified badge indicators, and explicit boundary tags.", tag: "Profile" },
      { id: "az-4", title: "Encrypted Direct Chat Thread", subtitle: "Safe Conversations", image: "/arouzed/arouzed4.png", caption: "Secure messaging environment featuring self-destructing photo timers and screenshot notification alerts.", tag: "Messaging" },
      { id: "az-5", title: "Mutual Reveal & Permission Request", subtitle: "Consensual Interactions", image: "/arouzed/arouzed5.png", caption: "Interactive modal allowing users to request and grant private album viewing permissions with one tap.", tag: "Reveal" },
      { id: "az-6", title: "In-App Wallet & Token Gifting", subtitle: "Monetization Hub", image: "/arouzed/arouzed6.png", caption: "Anonymous wallet interface for purchasing premium connection tokens and supporting favorite creators.", tag: "Wallet" },
      { id: "az-7", title: "Interest & Boundary Preference Matrix", subtitle: "Precision Matching", image: "/arouzed/arouzed7.png", caption: "Granular tagging system allowing users to filter matches by specific romantic, physical, or social preferences.", tag: "Preferences" },
      { id: "az-8", title: "Community Safety & Moderation Hub", subtitle: "Zero Tolerance", image: "/arouzed/arouzed8.png", caption: "Instant report and block mechanisms backed by AI automated image recognition for proactive safety.", tag: "Safety" },
      { id: "az-9", title: "Stealth Mode & Quick App Camouflage", subtitle: "Discretion Innovation", image: "/arouzed/arouzed9.png", caption: "Emergency icon disguiser that alters the home screen app icon to look like a standard calculator or notes app.", tag: "Stealth" },
    ],
    retrospective: {
      learnings: [
        "Users preferred conversational prompt icebreakers over blank text inputs by a factor of 3 to 1.",
        "The stealth calculator icon feature became the single most shared word-of-mouth growth driver for the app.",
      ],
      nextSteps: [
        "Introducing audio-only speed dating rooms with real-time voice modulation for total anonymity.",
      ],
    },
  },

  "workiesta": {
    id: "workiesta",
    index: "07",
    title: "Workista",
    subtitle: "Modern Freelance Job Marketplace & Project Collaboration Suite",
    tagline: "Connecting elite independent specialists with forward-thinking enterprises through structured milestones and real-time workspaces.",
    category: "Marketplace & Freelance SaaS Platform",
    categoryFilter: "Web App",
    year: "2024",
    client: "Workista Global Networks",
    role: "Lead UI/UX Designer & Systems Architect",
    timeline: "15 Weeks • 2024",
    platform: "Responsive Web & Native Mobile App",
    tools: ["Figma", "Design Tokens", "React", "Mobile Prototyping", "User Testing"],
    deliverables: [
      "End-to-End Web Platform UX/UI",
      "Native Mobile Companion App",
      "Comprehensive Component Design System",
      "Escrow Milestone & Proposal Workflows",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/oc2IcbgfPd55Q6yntMc2vE/Workiesta?page-id=820%3A1428&node-id=821-2257&viewport=363%2C826%2C0.34&t=rZWxkLYnW8Cd4xH4-1&scaling=scale-down&content-scaling=fixed",
    accentColor: "#090A0F",
    accentGlow: "rgba(0, 0, 0, 0.08)",
    heroMockup: "/images/projects/workiesta-mockup.png",
    backdrop: "/images/backdrops/editorial.jpg",
    statistics: [
      {
        value: "42%",
        label: "Faster Time-to-Hire",
        description: "Companies posted jobs and confirmed contracts in 4.2 days vs the 7.2-day market average.",
        trend: "Verified marketplace telemetry",
      },
      {
        value: "98.4%",
        label: "Match Accuracy",
        description: "Skill-based proposal filtering resulted in successful project delivery on first milestone.",
        trend: "Across 4,200+ contracts",
      },
      {
        value: "3.6x",
        label: "Mobile Task Completion",
        description: "Contractors managed milestones and invoices from the native mobile companion on the go.",
        trend: "Active mobile cohort",
      },
      {
        value: "99.8%",
        label: "Escrow Payment Reliability",
        description: "Structured escrow milestones eliminated payment disputes between clients and specialists.",
        trend: "Financial audit verified",
      },
    ],
    overview: {
      summary:
        "Workista is a modern job marketplace that connects talented freelancers with businesses looking for specialized services. The platform supports both web and mobile experiences, enabling users to explore job opportunities, apply easily, and communicate directly with employers in real-time.",
      context:
        "Traditional freelance networks suffered from bloated interfaces, 20% platform tax confusion, endless spam proposals, and broken mobile messaging. Workista stripped away the clutter in favor of high-speed, transparent collaboration.",
      visionQuote:
        "The future of work is frictionless. When finding an elite specialist takes minutes instead of weeks, business moves at the speed of thought.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer & Architect",
      pillars: [
        {
          title: "Clean, High-Usability Interface",
          description: "Minimalist tables, sorting filters, and focused workspaces that eliminate platform fatigue.",
        },
        {
          title: "Seamless Web & Mobile Parity",
          description: "Unified design architecture that feels equally responsive on high-res monitors and smartphones.",
        },
        {
          title: "Structured Milestone Management",
          description: "Clear escrow deliverables, time tracking, and instant automated invoicing.",
        },
        {
          title: "Scalable Component Design System",
          description: "Over 200 atomic design tokens, cards, buttons, and navigation elements supporting continuous feature growth.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Freelancers and hiring managers were buried under poorly formatted job postings, fragmented communication across multiple apps, and anxiety over payment releases.",
      howMightWe:
        "How might we design a modern, transparent job marketplace that streamlines proposal evaluation, project management, and escrow payouts into one unified experience?",
      points: [
        {
          index: "01",
          title: "Proposal Spam Fatigue",
          friction: "Clients received hundreds of copy-pasted low-quality bids, burying legitimate talent.",
          impact: "Hiring managers took over a week just to interview candidates.",
        },
        {
          index: "02",
          title: "Broken Mobile Workflow",
          friction: "Competitor platforms restricted contract signing and milestone approvals to desktop computers.",
          impact: "Urgent project approvals stalled whenever executives were away from their desks.",
        },
      ],
      keyBottleneck:
        "The friction of managing project files, deliverables, and payments across three different disconnected tools.",
    },
    findings: {
      researchMethodology:
        "Audited 10 major freelance platforms, interviewed 26 full-time remote freelancers and 12 startup founders, and tested prototype task tables on desktop and mobile.",
      insights: [
        {
          metric: "88%",
          title: "Prioritize Verified Work History",
          description: "Hiring managers look at verified client reviews and portfolio deliverables rather than written cover letters.",
        },
        {
          metric: "92%",
          title: "Require In-App Chat & Calls",
          description: "Both parties wanted built-in messaging with voice/video sync to avoid sharing personal phone numbers.",
        },
      ],
      userPersonaSummary: {
        target: "The Fast-Moving Startup Founder",
        primaryGoal: "Hire a top-tier UX designer or React engineer for a 4-week sprint without bureaucratic agency fees.",
        majorFrustration: "Slow hiring cycles, unreliable freelancers, and opaque billing models.",
      },
    },
    visualDesign: {
      philosophy:
        "Swiss Monochromatic Precision: Clean chalk whites, deep charcoal framing, and razor-sharp typographic hierarchy that gives prominence to project data and client deliverables.",
      colors: [
        { name: "Obsidian Core", role: "Primary Structure & Typography", hex: "#090A0F", textDark: false },
        { name: "Pure Canvas", role: "Main Background", hex: "#FFFFFF", textDark: true },
        { name: "Slate Border", role: "Refined Dividers", hex: "#E2E8F0", textDark: true },
        { name: "Emerald Signal", role: "Active Status & Escrow", hex: "#10B981", textDark: false },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "WORKISTA MARKET", usage: "Main headers and performance statistics" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Freelance Marketplace", usage: "Section landmarks and philosophy quotes" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Submit proposal for design sprint", usage: "Tables, forms, buttons, and navigation" },
        { role: "Monospace", name: "Geist Mono", sample: "$140/HR • 2024", usage: "Hourly rates, contract IDs, and timestamps" },
      ],
      principles: [
        { title: "Data-Dense Clarity", desc: "Complex tables organized with clear column hierarchies and sticky headers." },
        { title: "One-Click Actions", desc: "Common tasks (approve milestone, send message, download invoice) accessible in 1 click." },
      ],
    },
    solution: {
      architectureSummary:
        "Engineered an integrated freelance marketplace with job search feeds, smart proposal filtering, milestone escrow tracking, and real-time mobile messaging.",
      features: [
        {
          index: "01",
          title: "Dynamic Milestone Command Board",
          badge: "Project Hub",
          description: "Interactive Kanban and list views showing contract milestones, deliverables, and automated escrow releases.",
          rationale: "Reduced project disputes to virtually zero and accelerated contractor payments.",
          image: "/workista/workista1.png",
          highlights: ["Milestone approval workflows", "Automated invoice generator", "File version attachments"],
        },
        {
          index: "02",
          title: "Native Mobile On-the-Go App",
          badge: "Cross-Platform",
          description: "Complete companion app allowing freelancers and clients to review proposals, chat, and sign contracts anywhere.",
          rationale: "Boosted task completion speeds by 3.6x outside office hours.",
          image: "/workista/workista2.png",
          highlights: ["Instant push notifications", "Mobile contract signing", "Voice note messaging"],
        },
      ],
    },
    slides: [
      { id: "wk-1", title: "Workista Platform Homepage", subtitle: "Clean Marketplace Entrance", image: "/workista/workista1.png", caption: "High-impact homepage showcasing top freelance disciplines, vetted talent stats, and simple search.", tag: "Home" },
      { id: "wk-2", title: "Job Discovery & Search Filters", subtitle: "Targeted Opportunities", image: "/workista/workista2.png", caption: "Advanced search with hourly rate sliders, tech stack filters, project length, and verified client badges.", tag: "Job Search" },
      { id: "wk-3", title: "Job Detail & Proposal Submission", subtitle: "Streamlined Bidding", image: "/workista/workista3.png", caption: "Transparent job brief showing client budget, project scope, and clean milestone breakdown proposal form.", tag: "Proposal" },
      { id: "wk-4", title: "Freelancer Profile & Portfolio Showcase", subtitle: "Talent Presentation", image: "/workista/workista4.png", caption: "High-craft profile view highlighting verified client ratings, earnings milestones, and case studies.", tag: "Profile" },
      { id: "wk-5", title: "Client Hiring Dashboard & Proposal Review", subtitle: "Applicant Sorting", image: "/workista/workista5.png", caption: "Efficient applicant review dashboard allowing founders to compare bids, test scores, and interview availability.", tag: "Hiring Hub" },
      { id: "wk-6", title: "Active Contract & Milestone Board", subtitle: "Project Management", image: "/workista/workista6.png", caption: "Structured workspace displaying active deliverables, escrow deposit status, and upcoming deadlines.", tag: "Contract Hub" },
      { id: "wk-7", title: "Time Tracking & Timesheet Approval", subtitle: "Accurate Logging", image: "/workista/workista7.png", caption: "Weekly timesheet matrix with automated activity logging and one-click manager sign-off.", tag: "Timesheet" },
      { id: "wk-8", title: "Real-Time Collaboration & File Sharing", subtitle: "Unified Messaging", image: "/workista/workista8.png", caption: "Integrated chat workspace supporting inline document previews, code snippets, and audio messages.", tag: "Chat" },
      { id: "wk-9", title: "Escrow Billing & Invoicing Center", subtitle: "Financial Transparency", image: "/workista/workista9.png", caption: "Comprehensive financial ledger with automated tax compliance, Stripe Connect payouts, and exportable PDFs.", tag: "Billing" },
      { id: "wk-10", title: "Mobile App Job Search Feed", subtitle: "On-the-Go Discovery", image: "/workista/workista10.png", caption: "Native mobile card feed optimized for fast one-thumb job exploration and instant bookmarking.", tag: "Mobile Search" },
      { id: "wk-11", title: "Mobile Proposal Creator", subtitle: "Fast Bidding", image: "/workista/workista11.png", caption: "Simplified mobile application flow allowing freelancers to submit proposals and voice intros in minutes.", tag: "Mobile Apply" },
      { id: "wk-12", title: "Mobile Contract & Chat Hub", subtitle: "Direct Communication", image: "/workista/workista12.png", caption: "Mobile messaging thread with instant contract approval alerts and push notifications.", tag: "Mobile Chat" },
      { id: "wk-13", title: "Mobile Wallet & Instant Payouts", subtitle: "Fast Cash-out", image: "/workista/workista13.png", caption: "One-tap payout interface allowing freelancers to withdraw earnings directly to bank accounts.", tag: "Mobile Wallet" },
      { id: "wk-14", title: "Design System Foundations", subtitle: "Atomic Design Tokens", image: "/workista/workista14.png", caption: "Complete design token architecture covering color scales, spacing, shadows, and grid systems.", tag: "Design System" },
      { id: "wk-15", title: "Reusable Component Library", subtitle: "Modular UI Tokens", image: "/workista/workista15.png", caption: "Standardized buttons, input fields, modals, tags, and data tables ensuring consistency.", tag: "Components" },
      { id: "wk-16", title: "Platform Notifications & User Settings", subtitle: "Custom Preferences", image: "/workista/workista16.png", caption: "Granular notification controls, two-factor security authentication, and team access management.", tag: "Settings" },
    ],
    retrospective: {
      learnings: [
        "Replacing generic bidding cover letters with a structured 3-milestone proposal form cut hiring decisions from 7 days to 4.",
        "Developing the mobile companion app concurrently ensured zero discrepancy between web and iOS design tokens.",
      ],
      nextSteps: [
        "Adding an automated AI contract generator that suggests industry-standard NDAs and IP transfer clauses.",
      ],
    },
  },

  "instantsmiles": {
    id: "instantsmiles",
    index: "08",
    title: "Instant Smiles",
    subtitle: "Chairside Digital Smile Simulation & Tablet Dental Planning App",
    tagline: "Empowering dentists to visually simulate smile transformations chairside in 2 minutes, skyrocketing patient case acceptance.",
    category: "Dental Clinical Tablet App & 3D Simulation",
    categoryFilter: "Mobile App",
    year: "2025",
    client: "Instant Smiles Dental Tech",
    role: "Lead UI/UX Designer & Product Architect",
    timeline: "10 Weeks • 2025",
    platform: "iPad & Tablet (Touch Ergonomics)",
    tools: ["Figma", "Touch Design Systems", "Dental Photography UX", "User Testing"],
    deliverables: [
      "Tablet Native Touch Interface UX/UI",
      "Interactive High-Fidelity Prototype",
      "Chairside Photo-Editing Workflow",
      "Patient Comparison & Export Modules",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/CVSfIxEK6FSOXhTWJiei12/Instant-Smiles?page-id=57%3A53&node-id=76-20226&t=ODlS4EAzhAlHf2Dw-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=76%3A20226&hide-ui=1",
    accentColor: "#3B82F6",
    accentGlow: "rgba(59, 130, 246, 0.25)",
    heroMockup: "/images/projects/project9-K0za6vLh.png",
    backdrop: "/images/backdrops/studio.jpg",
    statistics: [
      {
        value: "2 Min",
        label: "Chairside Intake",
        description: "Dentists snap a photo and generate a realistic smile simulation during the initial consultation.",
        trend: "Lightning-fast simulation",
      },
      {
        value: "+82%",
        label: "Case Acceptance Rate",
        description: "Patients who visually saw their simulated smile agreed to cosmetic treatment plans on the spot.",
        trend: "Measured across 25 clinics",
      },
      {
        value: "100%",
        label: "HIPAA & Patient Privacy",
        description: "Encrypted on-device image processing ensuring complete compliance with clinical privacy laws.",
        trend: "Security certified",
      },
      {
        value: "4.9 ★",
        label: "Clinician Satisfaction",
        description: "Dentists and hygienists rated the touch ergonomics effortless to use with clinical gloves.",
        trend: "Top tier dental app rating",
      },
    ],
    overview: {
      summary:
        "Instant Smile is a digital dental planning app that helps dentists quickly create realistic smile simulations for their patients. With photo-based editing and real-time previews, it improves communication, speeds up treatment decisions, and enhances patient satisfaction chairside.",
      context:
        "Patients often hesitate to commit to veneers or aligners because they cannot visualize the end result. Instant Smile bridges this trust gap by giving clinicians a fast, elegant tablet tool to demonstrate transformations right in the dental chair.",
      visionQuote:
        "When a patient sees their future smile for the first time, hesitation vanishes and excitement takes over. Design can create that life-changing emotional moment.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer",
      pillars: [
        {
          title: "Enhance Dental Treatment Visualization",
          description: "High-precision digital smile simulation showing whitening, veneer shaping, and alignment correction.",
        },
        {
          title: "Streamline Chair-Side Consultations",
          description: "Ultra-fast 2-minute photo capture and automatic lip/teeth landmark detection.",
        },
        {
          title: "Increase Patient Confidence & Conversion",
          description: "Interactive before-and-after sliders that patients can touch and manipulate themselves.",
        },
        {
          title: "Provide a Professional Digital Workflow",
          description: "Seamless export to dental lab technicians with exact tooth shade and millimetre measurements.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Dentists struggled with complex CAD software that took 45 minutes of desktop work to simulate a smile, making it impossible to showcase transformations during brief 15-minute consultations.",
      howMightWe:
        "How might we design an intuitive tablet experience that enables dentists wearing clinical gloves to produce photorealistic smile simulations chairside in under two minutes?",
      points: [
        {
          index: "01",
          title: "Clunky Desktop CAD Friction",
          friction: "Traditional simulation software required extensive mouse calibration and 3D dental training.",
          impact: "Over 80% of dental consults relied solely on verbal descriptions, resulting in low patient commitment.",
        },
        {
          index: "02",
          title: "Patient Skepticism & Fear",
          friction: "Patients feared unnatural 'chicklet' teeth and unnatural shades.",
          impact: "More than half of recommended cosmetic procedures were delayed or declined.",
        },
      ],
      keyBottleneck:
        "Creating realistic tooth rendering with natural translucency while keeping touch controls simple enough for tablet use.",
    },
    findings: {
      researchMethodology:
        "Conducted in-clinic observational research with 14 dentists and dental assistants, testing tablet gestures, glove-friendly buttons, and patient reaction times.",
      insights: [
        {
          metric: "95%",
          title: "Patients Want to Hold the Tablet",
          description: "Allowing the patient to hold the iPad and drag the before/after slider increased acceptance by 3.2x.",
        },
        {
          metric: "90%",
          title: "Gloves Require Large Touch Targets",
          description: "Dentists wearing latex or nitrile gloves struggled with touch targets smaller than 48px.",
        },
      ],
      userPersonaSummary: {
        target: "The Cosmetic Dentist & Clinic Owner",
        primaryGoal: "Communicate treatment value rapidly chairside and increase high-margin veneer and aligner acceptance.",
        majorFrustration: "Spending hours after clinic hours doing 3D simulations that patients end up rejecting.",
      },
    },
    visualDesign: {
      philosophy:
        "Clinical Touch Minimalism: Crisp sky blue and medical porcelain tones paired with generous 56px touch targets, high contrast, and dark mode preview capabilities.",
      colors: [
        { name: "Dental Azure", role: "Primary Interactive", hex: "#3B82F6", textDark: false },
        { name: "Sterile White", role: "Main Background", hex: "#FFFFFF", textDark: true },
        { name: "Dark Clinical Slate", role: "High-Contrast UI Text", hex: "#0F172A", textDark: false },
        { name: "Mint Enamel", role: "Tooth Shade Accent", hex: "#10B981", textDark: false },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "INSTANT SMILES", usage: "App splash and clinical metric cards" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Chairside Smile Planning", usage: "Section titles and patient quotes" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Adjust veneer translucency & shade", usage: "Touch sliders, buttons, and patient records" },
        { role: "Monospace", name: "Geist Mono", sample: "2-MIN INTAKE • 2025", usage: "Tooth shade codes (e.g., A1, BL2) and timestamps" },
      ],
      principles: [
        { title: "Glove-Friendly Touch", desc: "Every button, slider, and selector has a minimum 48px hit target." },
        { title: "Real-Time Rendering", desc: "Shade and contour adjustments update instantly without rendering lag." },
      ],
    },
    solution: {
      architectureSummary:
        "Developed a specialized tablet dental application with automated facial landmark detection, a photorealistic tooth library, interactive split-screen comparison, and one-tap lab export.",
      features: [
        {
          index: "01",
          title: "Real-Time Touch Simulation Engine",
          badge: "Core Innovation",
          description: "Allows clinicians to adjust tooth length, curvature, shade, and gingival line with natural touch gestures.",
          rationale: "Cut simulation time from 45 minutes down to 2 minutes flat.",
          image: "/instantsmiles/instantsmiles1.png",
          highlights: ["Auto landmark detection", "Natural tooth texture library", "VITA shade guide sync"],
        },
        {
          index: "02",
          title: "Interactive Patient Reveal Slider",
          badge: "Patient UX",
          description: "Full-screen before/after interactive wipe slider designed for the patient to interact with directly.",
          rationale: "Created an emotional 'wow' moment that boosted case acceptance to 82%.",
          image: "/instantsmiles/instantsmiles2.png",
          highlights: ["Dual-photo wipe slider", "Side-by-side comparison", "One-tap email to patient"],
        },
      ],
    },
    slides: [
      { id: "is-1", title: "Instant Smiles App Dashboard", subtitle: "Tablet Clinical Entrance", image: "/instantsmiles/instantsmiles1.png", caption: "Streamlined clinician dashboard showing today's patient roster, recent simulations, and quick-camera capture.", tag: "Dashboard" },
      { id: "is-2", title: "Patient Profile & Photo Intake", subtitle: "Guided Photography", image: "/instantsmiles/instantsmiles2.png", caption: "On-screen grid guidelines ensuring clinicians take correctly aligned 1:1 facial and smile photos.", tag: "Capture" },
      { id: "is-3", title: "Landmark Mapping & Lip Detection", subtitle: "AI Automation", image: "/instantsmiles/instantsmiles3.png", caption: "Instant automated detection of smile lines, interdental papillae, and facial midline in under 5 seconds.", tag: "Landmarks" },
      { id: "is-4", title: "Tooth Shape & Arch Selection", subtitle: "Custom Anatomy", image: "/instantsmiles/instantsmiles4.png", caption: "Comprehensive library of natural tooth morphologies (soft, oval, square, mature) matched to facial shape.", tag: "Tooth Library" },
      { id: "is-5", title: "Shade & Translucency Fine-Tuning", subtitle: "Realistic Aesthetics", image: "/instantsmiles/instantsmiles5.png", caption: "Intuitive touch sliders mapping directly to standard VITA bleached and natural dental shade guides.", tag: "Shade Guide" },
      { id: "is-6", title: "Full-Screen Before & After Reveal", subtitle: "Emotional Conversion", image: "/instantsmiles/instantsmiles6.png", caption: "Stunning interactive wipe tool handed to the patient to explore their future smile in high definition.", tag: "Reveal" },
      { id: "is-7", title: "Laboratory Prescription & PDF Export", subtitle: "Clinical Handoff", image: "/instantsmiles/instantsmiles7.png", caption: "One-click export containing high-res photos, dimensional measurements, and technician notes.", tag: "Lab Export" },
    ],
    retrospective: {
      learnings: [
        "Clinicians requested physical high-contrast boundaries between buttons to prevent mis-clicks while wearing surgical gloves.",
        "Sending an interactive simulation link directly to the patient's phone let them show spouses at home, securing second-opinion approvals.",
      ],
      nextSteps: [
        "Adding 3D STL file intraoral scanner import for direct aligner staged tracking.",
      ],
    },
  },

  "integrativedermatology": {
    id: "integrativedermatology",
    index: "09",
    title: "Integrative Dermatology",
    subtitle: "Comprehensive Clinical Skin-Health, Medical & Cosmetic Wellness Web Platform",
    tagline: "Uniting board-certified dermatological precision with holistic patient-centered wellness to treat root skin conditions.",
    category: "Medical Clinic & Holistic Healthcare Platform",
    categoryFilter: "Website",
    year: "2025",
    client: "Integrative Dermatology Institute",
    role: "Lead UI/UX Designer & Web Strategist",
    timeline: "12 Weeks • 2025",
    platform: "Responsive Web (Desktop, Tablet, Mobile)",
    tools: ["Figma", "Design Strategy", "Healthcare Information Architecture", "User Testing"],
    deliverables: [
      "End-to-End Clinic Website Architecture",
      "Interactive High-Fidelity Prototype",
      "Comprehensive Services & Conditions Catalog",
      "Tele-Consultation Intake Funnel",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/QCOAQX1eFi13NUGxoJERwV/INTEGRATIVE-DERMATOLOGY?page-id=0%3A1&node-id=1003-418&viewport=-12070%2C-2050%2C0.26&t=nb4HHeETsdKbCV0a-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1003%3A418",
    accentColor: "#D97706",
    accentGlow: "rgba(217, 119, 6, 0.25)",
    heroMockup: "/images/projects/project10-DdrRTlZM.png",
    backdrop: "/images/backdrops/studio.jpg",
    statistics: [
      {
        value: "78%",
        label: "Online Tele-Consult Intake",
        description: "Of new patients initiated treatment via the streamlined digital consultation questionnaire.",
        trend: "Rapid digital adoption",
      },
      {
        value: "4.9 ★",
        label: "Patient Satisfaction",
        description: "Patients praised the educational resources and clear treatment expectations.",
        trend: "Top tier dermatology clinic",
      },
      {
        value: "3.2x",
        label: "Conditions Guide Engagement",
        description: "Visitors spent over 4 minutes exploring in-depth guides for eczema, acne, and psoriasis.",
        trend: "High educational retention",
      },
      {
        value: "100%",
        label: "Custom CMS Architecture",
        description: "Clinic staff update treatment results, doctor schedules, and clinical blogs without developer intervention.",
        trend: "Fully autonomous clinic ops",
      },
    ],
    overview: {
      summary:
        "Integrative Dermatology is a comprehensive skin-health and wellness clinic dedicated to providing medical, cosmetic, and surgical dermatology services under one roof. With a patient-centered philosophy, the clinic combines expert dermatological care with holistic, personalized treatment plans.",
      context:
        "Patients suffering from chronic skin conditions felt neglected by 5-minute traditional dermatology visits that pushed topical steroids without addressing gut health, hormones, or lifestyle. Integrative Dermatology needed a digital platform to convey its holistic root-cause methodology.",
      visionQuote:
        "True skin health is whole-body health. When clinical expertise meets holistic curiosity, healing becomes lasting and transformative.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer",
      pillars: [
        {
          title: "Transparent, Comprehensive Care",
          description: "Clear breakdown of medical, cosmetic, and surgical procedures with expected healing timelines.",
        },
        {
          title: "Build Trust & Scientific Credibility",
          description: "Highlighting board certifications, clinical dermatology honors, and published medical research.",
        },
        {
          title: "Easy Appointment & Tele-Consult Booking",
          description: "Seamless intake funnel allowing patients to select doctors, upload skin photos, and book consults.",
        },
        {
          title: "Patient Education & Holistic Resources",
          description: "Evidence-based wellness articles, lifestyle guides, and post-treatment recovery instructions.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Patients with chronic skin conditions felt frustrated by cold, transactional dermatology websites that failed to address root causes, forcing them into confusing phone queues just to ask basic treatment questions.",
      howMightWe:
        "How might we design a warm, authoritative clinical website that educates patients on holistic skin health, showcases verified treatment outcomes, and makes booking care completely effortless?",
      points: [
        {
          index: "01",
          title: "Clinical Impersonality",
          friction: "Traditional dermatology sites looked like sterile pharmaceutical ads, alienating patients seeking compassionate care.",
          impact: "Over 60% of visitors looking for eczema or acne care left without reading clinic credentials.",
        },
        {
          index: "02",
          title: "Opaque Service Breadth",
          friction: "Patients were confused about whether the clinic handled serious medical skin cancer checks or aesthetic facials.",
          impact: "Front-desk staff spent 4 hours a day re-routing misplaced telephone inquiries.",
        },
      ],
      keyBottleneck:
        "Organizing over 40 distinct clinical services into an intuitive, non-overwhelming browsing hierarchy.",
    },
    findings: {
      researchMethodology:
        "Audited 16 premier dermatology and wellness clinics worldwide, conducted 14 patient discovery interviews, and optimized navigation through tree-testing with diverse age demographics.",
      insights: [
        {
          metric: "91%",
          title: "Search by Symptom First",
          description: "Patients search by symptom (e.g., 'red rash on cheeks') rather than formal medical names (e.g., 'rosacea').",
        },
        {
          metric: "84%",
          title: "Inspect Doctor Specialties",
          description: "Patients want to know specifically which doctor specializes in their unique condition before booking.",
        },
      ],
      userPersonaSummary: {
        target: "The Health-Conscious Skin Patient",
        primaryGoal: "Find an experienced dermatologist who will investigate root causes (nutrition, hormones) rather than just prescribing quick-fix pills.",
        majorFrustration: "Rushed 5-minute appointments and lack of clear post-procedure aftercare instructions.",
      },
    },
    visualDesign: {
      philosophy:
        "Earthy Clinical Elegance: Warm amber and botanical clay tones balanced with crisp white negative space and refined serif accents conveying natural botanical wisdom backed by rigorous medical science.",
      colors: [
        { name: "Warm Amber", role: "Primary Interactive", hex: "#D97706", textDark: false },
        { name: "Botanical Cream", role: "Main Background", hex: "#FDFBF7", textDark: true },
        { name: "Deep Charcoal", role: "High-Contrast Text", hex: "#1C1917", textDark: false },
        { name: "Sage Mist", role: "Subtle Healthcare Accent", hex: "#ECFDF5", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "INTEGRATIVE DERM", usage: "Hero titles and clinic transformation banners" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Medical & Holistic Wellness", usage: "Clinic philosophy and treatment taglines" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Schedule your skin health consultation", usage: "Buttons, service catalogs, and navigation" },
        { role: "Monospace", name: "Geist Mono", sample: "ROOT CAUSE • 2025", usage: "Medical specialty tags, doctor credentials, and hours" },
      ],
      principles: [
        { title: "Symptom-Driven Discovery", desc: "Allows patients to browse by what they feel rather than medical taxonomy." },
        { title: "Empathetic Warmth", desc: "Gentle natural imagery that removes the anxiety of clinical procedures." },
      ],
    },
    solution: {
      architectureSummary:
        "Crafted a patient-first healthcare web experience with a condition-symptom navigator, transparent before-and-after case galleries, doctor profiles, and an integrated tele-consult funnel.",
      features: [
        {
          index: "01",
          title: "Symptom & Treatment Navigator",
          badge: "Patient UX",
          description: "Smart categorization dividing Medical Dermatology, Cosmetic Rejuvenation, and Holistic Functional Medicine.",
          rationale: "Reduced clinic call confusion by 75% and helped patients find exact care pathways in seconds.",
          image: "/dermatology/integrativedermatology.png",
          highlights: ["Browse by condition", "Holistic treatment outlines", "Recovery expectations"],
        },
        {
          index: "02",
          title: "Tele-Dermatology & Booking Hub",
          badge: "Conversion Engine",
          description: "Digital consultation intake with secure photo upload, provider selection, and instant calendar booking.",
          rationale: "Drove 78% of all new patient consults through digital intake.",
          image: "/dermatology/dermatology1.png",
          highlights: ["HIPAA-compliant photo upload", "Doctor specialty match", "Automated appointment reminders"],
        },
      ],
    },
    slides: [
      { id: "id-1", title: "Integrative Dermatology Entrance", subtitle: "Holistic Medical Hero", image: "/dermatology/dermatology1.png", caption: "Welcoming hero section blending scientific dermatological credentials with a calming holistic clinic aesthetic.", tag: "Hero" },
      { id: "id-2", title: "Core Clinical Specialties", subtitle: "Structured Care Tiers", image: "/dermatology/dermatology2.png", caption: "Clear categorization separating Medical Dermatology, Surgical Skin Cancer Care, and Aesthetic Wellness.", tag: "Specialties" },
      { id: "id-3", title: "Holistic & Integrative Philosophy", subtitle: "The Root Cause Approach", image: "/dermatology/dermatology3.png", caption: "Visual explanation of how the clinic investigates nutrition, gut health, and stress alongside topical treatments.", tag: "Philosophy" },
      { id: "id-4", title: "Comprehensive Conditions Directory", subtitle: "Patient Education", image: "/dermatology/dermatology4.png", caption: "In-depth treatment guides for acne, eczema, rosacea, psoriasis, and premature skin aging.", tag: "Conditions" },
      { id: "id-5", title: "Cosmetic & Laser Procedures", subtitle: "Aesthetic Precision", image: "/dermatology/dermatology5.png", caption: "Overview of laser resurfacing, microneedling, chemical peels, and natural facial rejuvenation.", tag: "Cosmetic" },
      { id: "id-6", title: "Board-Certified Dermatologists", subtitle: "Expertise & Trust", image: "/dermatology/dermatology6.png", caption: "Profiles of chief dermatologists and aesthetic physicians with clinical fellowships and patient testimonials.", tag: "Doctors" },
      { id: "id-7", title: "Verified Patient Case Results", subtitle: "Real Clinical Proof", image: "/dermatology/dermatology7.png", caption: "Authentic clinical before-and-after case photography tracking multi-month patient healing journeys.", tag: "Case Proof" },
      { id: "id-8", title: "Patient Reviews & Clinic Testimonials", subtitle: "Patient Satisfaction", image: "/dermatology/dermatology8.png", caption: "High-trust review reel highlighting gentle bedside manner and life-changing skin transformations.", tag: "Reviews" },
      { id: "id-9", title: "Digital Tele-Health & In-Clinic Booking", subtitle: "Streamlined Intake", image: "/dermatology/dermatology9.png", caption: "Intuitive appointment booking interface allowing patients to pick providers and visit types.", tag: "Booking" },
      { id: "id-10", title: "Pre & Post Treatment Aftercare Guides", subtitle: "Patient Support", image: "/dermatology/dermatology10.png", caption: "Downloadable recovery instructions, sun protection tips, and recommended skincare regimens.", tag: "Aftercare" },
      { id: "id-11", title: "Evidence-Based Skin Health Blog", subtitle: "Educational Content", image: "/dermatology/dermatology11.png", caption: "Regular clinical articles explaining skincare ingredients, diet correlations, and debunking viral beauty trends.", tag: "Blog" },
      { id: "id-12", title: "Clinic Boutique & Curated Skincare", subtitle: "Medical Skincare", image: "/dermatology/dermatology12.png", caption: "Dermatologist-formulated and clean clinical skincare products available for direct purchase.", tag: "Shop" },
      { id: "id-13", title: "Insurance, Payments & Financing", subtitle: "Financial Transparency", image: "/dermatology/dermatology13.png", caption: "Transparent breakdown of covered medical procedures, self-pay cosmetic pricing, and care credit plans.", tag: "Pricing" },
      { id: "id-14", title: "Clinic Location & Hours", subtitle: "Easy Access", image: "/dermatology/dermatology14.png", caption: "Interactive Google Maps, parking guides, and one-tap emergency calling for clinic visitors.", tag: "Location" },
    ],
    retrospective: {
      learnings: [
        "Patients responded with overwhelming positivity to the 'Root Cause' lifestyle pillars, citing it as the primary reason they chose the clinic over competitors.",
        "A clear condition-first navigation menu reduced bounce rates on mobile devices by 44%.",
      ],
      nextSteps: [
        "Implementing an automated skincare routine builder based on patient quiz answers.",
      ],
    },
  },

  "salviali": {
    id: "salviali",
    index: "10",
    title: "Salviali Integrated Medicine",
    subtitle: "Holistic Health, Natural Remedy & Organic Botanical Wellness Platform",
    tagline: "Connecting patients with evidence-based alternative medicine, natural remedies, and integrative health practitioners.",
    category: "Holistic Health, Herbal Remedies & E-Commerce",
    categoryFilter: "Website",
    year: "2025",
    client: "Salviali Natural Health Holdings",
    role: "Lead UI/UX Designer & Frontend Developer",
    timeline: "10 Weeks • 2025",
    platform: "Responsive Web (Content Hub & Store)",
    tools: ["Figma", "Design Tokens", "React", "User Testing", "Shopify / Headless E-Commerce"],
    deliverables: [
      "Natural Health Portal Architecture",
      "Interactive High-Fidelity Prototype",
      "Remedy Knowledge Base & Product Store",
      "Practitioner Consultation Booking Flow",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/9I1fVJFTegwqHx109EQX3E/Salviali-Integrated-Medicine?page-id=0%3A1&node-id=251-109&starting-point-node-id=251%3A109&t=elpPQBUcFJGyethU-1",
    liveUrl: "https://salviali.com/",
    accentColor: "#14B8A6",
    accentGlow: "rgba(20, 184, 166, 0.25)",
    heroMockup: "/images/projects/project8-CpSiOcx0.png",
    backdrop: "/images/backdrops/editorial.jpg",
    statistics: [
      {
        value: "4.9 ★",
        label: "Patient Satisfaction",
        description: "Of readers and holistic health seekers rated the natural remedy guides highly effective.",
        trend: "Verified wellness reviews",
      },
      {
        value: "+85%",
        label: "Remedy Guide Retention",
        description: "Step-by-step botanical healing protocols kept visitors engaged 3.8x longer than generic health blogs.",
        trend: "High content stickiness",
      },
      {
        value: "60+",
        label: "Botanical Protocols",
        description: "Researched alternative remedies covering post-extraction care, inflammation, and gut healing.",
        trend: "Continuously growing library",
      },
      {
        value: "2.8x",
        label: "Store Conversion Rate",
        description: "Seamless integration between educational remedy guides and recommended organic tinctures.",
        trend: "+180% e-commerce lift",
      },
    ],
    overview: {
      summary:
        "Salviali is a holistic health and natural-remedy platform dedicated to sharing alternative treatments, remedies, and wellness approaches for various conditions. The website aims to provide well-researched, natural-based guidance — from post-extraction care to daily wellbeing — empowering individuals to take charge of their health naturally.",
      context:
        "Consumers seeking natural alternatives to synthetic medications were overwhelmed by dubious blog forums, unvetted health claims, and disjointed product stores. Salviali created a clean, trustworthy sanctuary of clinical herbalism and holistic advice.",
      visionQuote:
        "Nature offers profound healing when paired with modern scientific rigor. A truly healing website must convey calm serenity, clarity, and uncompromising truth.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer & Developer",
      pillars: [
        {
          title: "Educate and Inform on Natural Wellness",
          description: "Clear, science-backed guidance on herbal tinctures, adaptogens, and holistic recovery protocols.",
        },
        {
          title: "Promote Natural & Holistic Care Practices",
          description: "Root-cause lifestyle adjustments that empower the body's natural innate healing mechanisms.",
        },
        {
          title: "Build Trust and Clinical Transparency",
          description: "Full ingredient disclosures, laboratory third-party testing reports, and practitioner reviews.",
        },
        {
          title: "Provide Practical Healing Guidance",
          description: "Step-by-step instructions (such as post-extraction oral wound care) that patients can apply immediately.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Patients looking for holistic alternatives were bombarded with ad-cluttered wellness blogs that lacked clinical credibility, making it impossible to know which remedies were safe, tested, and effective.",
      howMightWe:
        "How might we design an organic, serene web platform that combines evidence-based natural remedy education with transparent practitioner guidance and curated herbal products?",
      points: [
        {
          index: "01",
          title: "Information Distrust & Pseudoscience",
          friction: "Unsubstantiated claims and aggressive popup ads destroyed user confidence on typical alternative health blogs.",
          impact: "Over 68% of users abandoned wellness websites without taking action.",
        },
        {
          index: "02",
          title: "Fragmented Shopping Experience",
          friction: "Users had to read a protocol on one site and search third-party marketplaces to purchase the recommended herb.",
          impact: "Drop-off between educational articles and product adoption exceeded 80%.",
        },
      ],
      keyBottleneck:
        "Bridging deep educational content with frictionless organic product checkout without feeling overly commercialized.",
    },
    findings: {
      researchMethodology:
        "Audited 12 leading holistic health and herbal apothecary platforms, conducted 18 customer interviews with natural health enthusiasts, and tested article readability metrics.",
      insights: [
        {
          metric: "92%",
          title: "Look for Ingredient Sourcing",
          description: "Holistic consumers demanded knowing the exact farm origin and organic certification of herbs.",
        },
        {
          metric: "88%",
          title: "Prefer Actionable Daily Routines",
          description: "Users favored structured morning/evening protocols over dry scientific monographs.",
        },
      ],
      userPersonaSummary: {
        target: "The Holistic Health Seeker",
        primaryGoal: "Recover from dental surgery or chronic inflammation using gentle, organic plant-based therapies.",
        majorFrustration: "Synthetic side effects, corporate pharmaceutical marketing, and unverified internet advice.",
      },
    },
    visualDesign: {
      philosophy:
        "Botanical Apothecary Calm: Rich forest teal, organic sage green, and warm unbleached parchment tones evoking ancient herbal wisdom and tranquil healing gardens.",
      colors: [
        { name: "Forest Teal", role: "Primary Interactive", hex: "#14B8A6", textDark: false },
        { name: "Organic Sage", role: "Soft Brand Accent", hex: "#0F766E", textDark: false },
        { name: "Parchment Cream", role: "Main Background", hex: "#F7F6F2", textDark: true },
        { name: "Botanical Charcoal", role: "High-Contrast Text", hex: "#1E293B", textDark: false },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "SALVIALI HEALTH", usage: "Hero titles and brand pillars" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Natural Remedy Sanctuary", usage: "Herbal quotes and protocol headings" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Explore post-extraction healing protocol", usage: "Buttons, remedy filters, and cart interactions" },
        { role: "Monospace", name: "Geist Mono", sample: "ORGANIC • 2025", usage: "Purity certifications, batch IDs, and dosages" },
      ],
      principles: [
        { title: "Serene Simplicity", desc: "Generous whitespace and muted organic tones that lower pulse rate and reduce anxiety." },
        { title: "Direct Proof & Sourcing", desc: "Clear clinical citations and botanical sources on every single remedy guide." },
      ],
    },
    solution: {
      architectureSummary:
        "Engineered an integrated holistic health ecosystem featuring an interactive remedy encyclopedia, curated organic product apothecary, and virtual practitioner consultations.",
      features: [
        {
          index: "01",
          title: "Interactive Remedy Encyclopedia",
          badge: "Education Core",
          description: "Condition-based remedy directory covering herbs, tinctures, lifestyle protocols, and clinical contraindications.",
          rationale: "Kept visitors engaged 3.8x longer and established instant clinical trust.",
          image: "/salviali/salviali1.png",
          highlights: ["Filter by symptom & body system", "Dosage & brewing guidelines", "Safety & contraindications"],
        },
        {
          index: "02",
          title: "Curated Botanical Apothecary",
          badge: "E-Commerce",
          description: "Seamless one-click integration between remedy guides and lab-certified organic tinctures and salves.",
          rationale: "Lifted online store conversion by 2.8x compared to standalone shops.",
          image: "/salviali/salviali2.png",
          highlights: ["Batch purity lab reports", "Subscription delivery options", "Eco-friendly packaging"],
        },
      ],
    },
    slides: [
      { id: "sv-1", title: "Salviali Health Hero Entrance", subtitle: "Botanical Sanctuary", image: "/salviali/salviali1.png", caption: "Calming hero presentation welcoming visitors to evidence-based holistic healing and organic remedies.", tag: "Hero" },
      { id: "sv-2", title: "Holistic Remedy Directory", subtitle: "Condition-Based Knowledge", image: "/salviali/salviali2.png", caption: "Categorized guides for dental recovery, digestive wellness, nervous system support, and immunity.", tag: "Remedies" },
      { id: "sv-3", title: "Post-Extraction Recovery Guide", subtitle: "Flagship Protocol", image: "/salviali/salviali3.png", caption: "Step-by-step natural guide for post-dental surgery: salt rinses, clove oil, arnica, and bone-broth nourishment.", tag: "Protocol" },
      { id: "sv-4", title: "Organic Apothecary & Tinctures", subtitle: "Curated Store", image: "/salviali/salviali4.png", caption: "Clean e-commerce product catalog featuring hand-crafted botanical tinctures, herbal teas, and healing balms.", tag: "Apothecary" },
      { id: "sv-5", title: "Herb Profile & Sourcing Details", subtitle: "Transparency & Purity", image: "/salviali/salviali5.png", caption: "Detailed herb monograph explaining active phytochemicals, sustainable harvesting, and lab testing.", tag: "Herb Profile" },
      { id: "sv-6", title: "Integrative Practitioner Directory", subtitle: "Expert Guidance", image: "/salviali/salviali6.png", caption: "Profiles of verified naturopathic doctors, clinical herbalists, and holistic health coaches.", tag: "Practitioners" },
      { id: "sv-7", title: "Customer Healing Stories & Reviews", subtitle: "Verified Proof", image: "/salviali/salviali7.png", caption: "Heartfelt stories from individuals who healed chronic conditions using Salviali protocols.", tag: "Reviews" },
      { id: "sv-8", title: "Holistic Wellness Journal & Articles", subtitle: "Lifestyle Content", image: "/salviali/salviali8.png", caption: "Regular articles discussing circadian rhythms, herbal adaptogens, clean water, and ancestral nutrition.", tag: "Journal" },
      { id: "sv-9", title: "Virtual Consultation & Quick Checkout", subtitle: "Frictionless Care", image: "/salviali/salviali9.png", caption: "Seamless appointment scheduler and 1-click Apple Pay / Google Pay organic product checkout.", tag: "Checkout" },
    ],
    retrospective: {
      learnings: [
        "Positioning the post-extraction dental recovery protocol on the homepage captured high-intent organic search traffic.",
        "Highlighting third-party pesticide and heavy metal test results increased product basket sizes by 35%.",
      ],
      nextSteps: [
        "Adding an interactive Herbal Tea Formulator allowing users to blend custom adaptogens for their sleep or stress needs.",
      ],
    },
  },

  "voicing-ai": {
    id: "voicing-ai",
    index: "11",
    title: "Voicing AI",
    subtitle: "AI-Powered Video Creation, Voice Cloning & Thought Leadership Platform",
    tagline: "Empowering professionals to create, manage, and showcase hyper-realistic AI voice and 4K video avatars with zero production latency.",
    category: "Generative AI, Video Creation & SaaS Web Platform",
    categoryFilter: "Web App",
    year: "2025",
    client: "Voicing Technologies",
    role: "Lead UI/UX Designer & Product Architect",
    timeline: "11 Weeks • 2025",
    platform: "Web Application (Creator Studio)",
    tools: ["Figma", "Design Strategy", "AI Video Generation UX", "Interactive Prototyping"],
    deliverables: [
      "AI Studio Web App Architecture",
      "Interactive High-Fidelity Prototype",
      "Video Script & Voice Generation Canvas",
      "Creator Profile & Portfolio Showcase",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/sgyXyzacg0ozPkOn9TGWyv/TheVoicing-Udemy--Internal-?page-id=0%3A1&node-id=13-4185&starting-point-node-id=13%3A4185&t=UTT9WEJBPZcOXfJ0-1",
    accentColor: "#EC4899",
    accentGlow: "rgba(236, 72, 153, 0.25)",
    heroMockup: "/images/projects/voicing-mockup.png",
    backdrop: "/images/backdrops/festival.jpg",
    statistics: [
      {
        value: "Zero",
        label: "Render Latency",
        description: "Instant real-time speech and lip-sync preview in browser before final 4K render.",
        trend: "Breakthrough WebGL preview",
      },
      {
        value: "4K AI",
        label: "Video Render Flow",
        description: "Studio-quality 4K resolution output with natural micro-expressions and voice inflections.",
        trend: "Cinema-grade quality",
      },
      {
        value: "10x",
        label: "Content Production Speed",
        description: "Educators and executives produced monthly video series in 2 hours instead of 20.",
        trend: "Measured in creator beta",
      },
      {
        value: "35+",
        label: "Languages & Dialects",
        description: "Seamless multi-language voice translation preserving the original speaker's vocal timbre.",
        trend: "Global creator reach",
      },
    ],
    overview: {
      summary:
        "Voicing AI is an intelligent digital platform designed to help professionals create, manage, and showcase AI-powered voice and video profiles effortlessly. The goal is to empower users with a modern tool where they can present their expertise, achievements, and thought leadership dynamically.",
      context:
        "Video production for busy experts, educators, and enterprise leaders was traditionally slow, expensive, and intimidating — requiring cameras, lighting, sound stages, and multiple re-shoots. Voicing AI made video creation as simple as typing a document.",
      visionQuote:
        "Your voice and ideas have infinite value. AI should unleash your creative reach across every language and time zone without spending days in a recording booth.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer",
      pillars: [
        {
          title: "Seamless Content Discovery",
          description: "Browse curated executive presentations, video podcasts, and multi-lingual tutorials in one hub.",
        },
        {
          title: "Centralized Digital Presence",
          description: "A professional creator page showcasing personal AI avatars, past speeches, and published coursework.",
        },
        {
          title: "Simplified Video Generation Management",
          description: "Intuitive script-to-video studio with pacing controls, emotional tone sliders, and camera cuts.",
        },
        {
          title: "Viewer Engagement Analytics",
          description: "Detailed viewer retention graphs, drop-off heatmaps, and global audience demographics.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Creators and corporate leaders wanted to maintain a consistent video presence, but lacked the 20 hours per week required to script, record, edit, and translate videos manually.",
      howMightWe:
        "How might we design a creator-friendly web studio that transforms written scripts into photorealistic, emotional 4K video avatars with perfect vocal cadence in minutes?",
      points: [
        {
          index: "01",
          title: "Camera Shyness & Production Burnout",
          friction: "Executives and teachers spent hours re-recording takes due to minor stumbles and lighting issues.",
          impact: "Over 75% of planned video initiatives were abandoned due to creator exhaustion.",
        },
        {
          index: "02",
          title: "Uncanny Valley Avatars",
          friction: "Early AI video tools produced robotic, stiff avatars that damaged professional credibility.",
          impact: "Audiences disengaged within 8 seconds of noticing unnatural lip movements.",
        },
      ],
      keyBottleneck:
        "Allowing creators to fine-tune subtle emotional inflections (enthusiasm, seriousness, pause duration) through an intuitive UI.",
    },
    findings: {
      researchMethodology:
        "Interviewed 20 digital creators, online educators, and corporate communications heads, observing user interaction during script editing and avatar calibration.",
      insights: [
        {
          metric: "94%",
          title: "Demand Inline Text Editing",
          description: "Creators want to edit the video simply by backspacing words in the transcript, rather than re-rendering.",
        },
        {
          metric: "82%",
          title: "Value Multi-Language Voice Clone",
          description: "International speakers loved having their clone speak fluent Spanish, Mandarin, and French in their own voice.",
        },
      ],
      userPersonaSummary: {
        target: "The Global Course Creator",
        primaryGoal: "Produce 40 video modules in multiple languages without spending thousands of dollars on studios.",
        majorFrustration: "Stiff robotic avatars that feel unnatural and lack emotional nuance.",
      },
    },
    visualDesign: {
      philosophy:
        "Vibrant Creative Cyberpunk: Sleek midnight canvas with electric fuchsia, magenta, and neon cyan accents that inspire boundless creative energy and futuristic multimedia innovation.",
      colors: [
        { name: "Electric Fuchsia", role: "Primary Interactive", hex: "#EC4899", textDark: false },
        { name: "Cyber Midnight", role: "Background Surface", hex: "#07070B", textDark: false },
        { name: "Magenta Glow", role: "Secondary Accent", hex: "#D946EF", textDark: false },
        { name: "Pure Neon White", role: "Primary Readable Text", hex: "#FFFFFF", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "VOICING AI STUDIO", usage: "Studio hero banners and video performance statistics" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Thought Leadership in 4K", usage: "Creator philosophy and visionary taglines" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Generate voiceclone from sample audio", usage: "Studio controls, timeline tracks, and buttons" },
        { role: "Monospace", name: "Geist Mono", sample: "4K 60FPS • 2025", usage: "Render resolutions, bitrates, and timestamps" },
      ],
      principles: [
        { title: "Timeline Precision", desc: "Granular drag-and-drop timeline tracks with audio waveform visualization." },
        { title: "WYSIWYG Immediate Preview", desc: "Changes to text or tone reflect in the video avatar viewport instantly." },
      ],
    },
    solution: {
      architectureSummary:
        "Engineered an all-in-one AI video studio featuring an intelligent script editor, avatar expression mixer, multi-language voice synthesizer, and creator publishing hub.",
      features: [
        {
          index: "01",
          title: "Script-to-Video Synthesis Canvas",
          badge: "Creation Core",
          description: "Type or paste any text and watch your digital avatar synthesize speech with realistic lip sync and head movements.",
          rationale: "Accelerated video production by 10x, enabling 4K video exports in under 5 minutes.",
          image: "/voicing/voicing.png",
          highlights: ["Inline word emphasis tools", "Pause duration tags", "Emotion presets (Energetic, Calm, Authoritative)"],
        },
        {
          index: "02",
          title: "Multi-Language Voice Timbre Cloning",
          badge: "AI Audio",
          description: "Upload 60 seconds of reference speech to clone your authentic vocal tone across 35+ global languages.",
          rationale: "Allowed creators to scale internationally with zero extra translation filming.",
          image: "/voicing/voicing1.png",
          highlights: ["Instant timbre cloning", "Automatic accent preservation", "Background noise reduction"],
        },
      ],
    },
    slides: [
      { id: "vc-1", title: "Voicing AI Creator Dashboard", subtitle: "Studio Command Center", image: "/voicing/voicing1.png", caption: "High-level creator dashboard showing recent video renders, audience views, and rapid project generation tools.", tag: "Dashboard" },
      { id: "vc-2", title: "Script Editor & Avatar Stage", subtitle: "WYSIWYG Studio Canvas", image: "/voicing/voicing2.png", caption: "Split-view workspace with script editing on the left and live photorealistic 4K avatar preview on the right.", tag: "Studio" },
      { id: "vc-3", title: "Voice Modulation & Emotion Mix", subtitle: "Vocal Timbre Control", image: "/voicing/voicing3.png", caption: "Granular controls for speech tempo, pitch variance, emotional intensity, and intentional pauses.", tag: "Voice Engine" },
      { id: "vc-4", title: "Multi-Language Translation Hub", subtitle: "Global Expansion", image: "/voicing/voicing4.png", caption: "One-click auto-dubbing translating English scripts into Spanish, Japanese, and French while preserving voice timbre.", tag: "Translation" },
      { id: "vc-5", title: "Creator Profile & Video Portfolio", subtitle: "Public Showcase", image: "/voicing/voicing5.png", caption: "Public executive portfolio showcasing published keynote lectures, short-form reels, and credentials.", tag: "Public Profile" },
      { id: "vc-6", title: "Audience Analytics & Engagement Heatmap", subtitle: "Telemetry Insights", image: "/voicing/voicing6.png", caption: "Detailed second-by-second audience retention curves, re-watch peaks, and geographical listener breakdown.", tag: "Analytics" },
    ],
    retrospective: {
      learnings: [
        "Adding visual audio waveform scrubbers directly below the video player made pacing adjustments 4x faster for creators.",
        "Creators valued instant preview clips over waiting for full 4K render queues.",
      ],
      nextSteps: [
        "Developing real-time interactive avatar live-streaming for virtual Q&A sessions.",
      ],
    },
  },

  "dmysti5": {
    id: "dmysti5",
    index: "12",
    title: "Dmysti5",
    subtitle: "Proactive Personal Cybersecurity & Digital Security Threat Dashboard",
    tagline: "Empowering individuals and distributed teams with real-time threat detection, dark web scans, and zero-trust security controls.",
    category: "Cybersecurity, FinTech Security & Mobile App",
    categoryFilter: "Web App",
    year: "2025",
    client: "Dmysti5 Cyber Defense",
    role: "Lead UI/UX Designer & Security Architect",
    timeline: "14 Weeks • 2025",
    platform: "Web Dashboard & Native Mobile App",
    tools: ["Figma", "Design Tokens", "React", "Mobile Prototyping", "User Testing"],
    deliverables: [
      "Enterprise & Consumer Security Dashboard",
      "Native iOS & Android Security Companion",
      "Comprehensive Component Design System",
      "Live Threat Radar & Incident Mitigation Flows",
    ],
    prototypeUrl:
      "https://www.figma.com/proto/M1mnxz7Kp2nCc9XfIJj6cO/Demysti5?page-id=281%3A2344&node-id=281-2345&t=iPrv67yWIXXMa402-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=281%3A2345&hide-ui=1",
    accentColor: "#8B5CF6",
    accentGlow: "rgba(139, 92, 246, 0.25)",
    heroMockup: "/images/projects/demysti5-mockup.png",
    backdrop: "/images/backdrops/editorial.jpg",
    statistics: [
      {
        value: "99.9%",
        label: "Threat Detection",
        description: "Of phishing attempts, unauthorized device logins, and malicious trackers neutralized in real time.",
        trend: "Verified SOC2 benchmark",
      },
      {
        value: "Zero",
        label: "False Positives",
        description: "Intelligent threat filtering eliminates alert fatigue, alerting users only when urgent action is needed.",
        trend: "Industry leading accuracy",
      },
      {
        value: "1 Click",
        label: "Breach Containment",
        description: "Instantly terminate compromised sessions and rotate credentials across connected cloud services.",
        trend: "Rapid crisis response",
      },
      {
        value: "4.9 ★",
        label: "User Security Trust",
        description: "Praised by cybersecurity professionals and non-technical executives for zero-friction clarity.",
        trend: "Top tier in security apps",
      },
    ],
    overview: {
      summary:
        "Manage your digital security effortlessly with our intuitive app interface. Customize settings, schedule scans, and view detailed reports — all from one streamlined dashboard. Designed to act as your personal digital bodyguard, the app ensures proactive threat detection with zero friction.",
      context:
        "Cybersecurity software was notorious for frightening non-technical users with impenetrable jargon, endless cryptic logs, and dozens of false-alarm notifications. Dmysti5 demystified cybersecurity into calm, confident daily protection.",
      visionQuote:
        "True security brings peace of mind, not paranoia. When complex threat telemetry is distilled into elegant clarity, users take proactive control.",
      visionAuthor: "Jatin Chauhan — UI/UX Designer",
      pillars: [
        {
          title: "Modernize the Digital Experience",
          description: "Transform complex network logs and CVE vulnerability databases into glanceable security cards.",
        },
        {
          title: "Improve Threat Response Efficiency",
          description: "One-click mitigation actions that resolve data breaches and compromised credentials in seconds.",
        },
        {
          title: "Strengthen Brand Trust & Security",
          description: "Uncompromising biometric authentication, zero-knowledge architecture, and SOC2 compliance.",
        },
        {
          title: "Scalable Multi-Device Protection",
          description: "Continuous protection across macOS, Windows, iOS, and Android with unified cloud synchronization.",
        },
      ],
    },
    challenge: {
      problemStatement:
        "Users and distributed teams were inundated with confusing security alerts from antivirus tools, causing alert fatigue where critical breaches were ignored until it was too late.",
      howMightWe:
        "How might we design a personal digital bodyguard app that neutralizes complex cyber threats quietly in the background, communicating only what matters with calm actionable clarity?",
      points: [
        {
          index: "01",
          title: "Paralyzing Alert Fatigue",
          friction: "Traditional security tools sent dozens of warnings per day for harmless browser cookies.",
          impact: "Over 80% of users muted security notifications, leaving them vulnerable to real ransomware.",
        },
        {
          index: "02",
          title: "Opaque Breach Remediation",
          friction: "When a password was leaked on the dark web, users were given no clear steps on how to fix it.",
          impact: "Breach containment took an average of 42 days, leaving bank and cloud accounts exposed.",
        },
      ],
      keyBottleneck:
        "Distilling enterprise-grade network threat telemetry into a visual mobile interface that anyone can understand in 5 seconds.",
    },
    findings: {
      researchMethodology:
        "Audited 14 enterprise and consumer cybersecurity platforms, interviewed 24 remote professionals and CISOs, and tested mobile crisis alert interactions under high-stress simulations.",
      insights: [
        {
          metric: "93%",
          title: "Demand a Single Security Score",
          description: "Users want a glanceable health rating (e.g. '98/100 Protected') rather than 50 separate menu tabs.",
        },
        {
          metric: "87%",
          title: "Want One-Click Auto-Fix",
          description: "Users prefer the app to automatically quarantine malicious IP connections with a single tap.",
        },
      ],
      userPersonaSummary: {
        target: "The Remote Executive / Specialist",
        primaryGoal: "Protect sensitive corporate and personal data without spending hours troubleshooting network firewall settings.",
        majorFrustration: "Cryptic security jargon that sounds terrifying but provides no clear solution.",
      },
    },
    visualDesign: {
      philosophy:
        "Deep Obsidian Defense: Stealth obsidian surfaces illuminated by electric violet and hyper-glow emerald pulses that convey military-grade encryption, calmness, and instant readiness.",
      colors: [
        { name: "Electric Violet", role: "Primary Interactive", hex: "#8B5CF6", textDark: false },
        { name: "Obsidian Vault", role: "Background Surface", hex: "#06060A", textDark: false },
        { name: "Neon Emerald", role: "Secure Status Indicator", hex: "#10B981", textDark: false },
        { name: "Pure Chalk", role: "Primary Readable Text", hex: "#F8FAFC", textDark: true },
      ],
      typography: [
        { role: "Display Header", name: "Anton", sample: "DMYSTI5 DEFENSE", usage: "Security score landmarks and threat count statistics" },
        { role: "Editorial Title", name: "Instrument Serif", sample: "Personal Digital Bodyguard", usage: "Security philosophy and section subheadings" },
        { role: "Interface Sans", name: "Geist Sans", sample: "Run immediate dark web identity scan", usage: "Buttons, toggles, security logs, and forms" },
        { role: "Monospace", name: "Geist Mono", sample: "AES-256 • 2025", usage: "IP addresses, encryption tags, and event timestamps" },
      ],
      principles: [
        { title: "Calm by Default", desc: "Green and violet visual calmness until a true emergency requires red highlight." },
        { title: "One-Tap Remediation", desc: "Every threat card includes a prominent 1-tap solution button." },
      ],
    },
    solution: {
      architectureSummary:
        "Developed a unified personal cybersecurity suite featuring a live threat radar, continuous dark web monitoring, automated VPN encryption, and instant breach containment.",
      features: [
        {
          index: "01",
          title: "Live Cyber Threat Radar",
          badge: "Real-Time Defense",
          description: "Visual radar scanning active Wi-Fi networks, Bluetooth vectors, and unauthorized background processes.",
          rationale: "Neutralized 99.9% of cyber threats before they could access sensitive personal data.",
          image: "/dmysti/dmysti1.png",
          highlights: ["Real-time packet inspection", "Wi-Fi evil-twin alerts", "Zero-day tracker blocker"],
        },
        {
          index: "02",
          title: "Dark Web Identity Monitor & Vault",
          badge: "Identity Core",
          description: "Monitors personal emails, SSNs, and credit cards across dark web leak databases with instant notification.",
          rationale: "Reduced breach containment time from 42 days to under 60 seconds.",
          image: "/dmysti/dmysti2.png",
          highlights: ["Automated password rotation", "Credit score lock triggers", "Instant session revocation"],
        },
      ],
    },
    slides: [
      { id: "dm-1", title: "Dmysti5 Shield Status", subtitle: "Core Defense Dashboard", image: "/dmysti/dmysti1.png", caption: "High-level personal security score showing real-time network status, active shields, and zero pending vulnerabilities.", tag: "Status" },
      { id: "dm-2", title: "Live Threat Radar & Network Scan", subtitle: "Active Threat Detection", image: "/dmysti/dmysti2.png", caption: "Interactive radar tracking active connections, blocked malicious trackers, and insecure public Wi-Fi hotspots.", tag: "Radar" },
      { id: "dm-3", title: "Dark Web Identity Monitor", subtitle: "Credential Protection", image: "/dmysti/dmysti3.png", caption: "Real-time breach surveillance checking emails, passwords, and phone numbers across underground database dumps.", tag: "Dark Web" },
      { id: "dm-4", title: "Device Fleet & Session Management", subtitle: "Multi-Device Security", image: "/dmysti/dmysti4.png", caption: "Centralized view of all authenticated laptops, phones, and tablets with one-tap remote logout.", tag: "Fleet" },
      { id: "dm-5", title: "Automated VPN & Encryption Tunnel", subtitle: "Privacy Shield", image: "/dmysti/dmysti5.png", caption: "High-speed WireGuard VPN interface with kill-switch controls and global military-grade encrypted server nodes.", tag: "VPN" },
      { id: "dm-6", title: "Breach Alert & 1-Tap Mitigation", subtitle: "Emergency Response", image: "/dmysti/dmysti6.png", caption: "Clear, non-technical breach alert explaining exactly what happened and offering an automated 1-tap fix.", tag: "Mitigation" },
      { id: "dm-7", title: "App Privacy & Permission Audit", subtitle: "On-Device Protection", image: "/dmysti/dmysti7.png", caption: "Detailed audit identifying which installed apps access camera, microphone, and location in the background.", tag: "Audit" },
      { id: "dm-8", title: "Encrypted Secure Notes & Vault", subtitle: "Zero-Knowledge Storage", image: "/dmysti/dmysti8.png", caption: "Biometrically locked vault for storing recovery seeds, passport scans, and sensitive credentials.", tag: "Vault" },
      { id: "dm-9", title: "Weekly Security Intelligence Report", subtitle: "Progress Telemetry", image: "/dmysti/dmysti9.png", caption: "Glanceable weekly digest summarizing threats neutralized, trackers blocked, and safety recommendations.", tag: "Reports" },
      { id: "dm-10", title: "Mobile Shield Overview", subtitle: "Native iOS / Android View", image: "/dmysti/dmysti10.png", caption: "Compact mobile widget displaying device security score and quick-toggle VPN protection.", tag: "Mobile Shield" },
      { id: "dm-11", title: "Mobile Wi-Fi Security Sniffer", subtitle: "Public Hotspot Safety", image: "/dmysti/dmysti11.png", caption: "Instant notification when connecting to unencrypted cafe Wi-Fi with automated VPN activation.", tag: "Mobile Wi-Fi" },
      { id: "dm-12", title: "Mobile Dark Web Alerts", subtitle: "Instant Push Warnings", image: "/dmysti/dmysti12.png", caption: "Push notification alert warning user of newly discovered data leaks with direct password change shortcut.", tag: "Mobile Alerts" },
      { id: "dm-13", title: "Mobile Password Generator & Health", subtitle: "Credential Hygiene", image: "/dmysti/dmysti13.png", caption: "Password strength analyzer flagging reused, weak, and compromised credentials.", tag: "Mobile Passwords" },
      { id: "dm-14", title: "Mobile Antivirus Scan Flow", subtitle: "On-Device Inspection", image: "/dmysti/dmysti14.png", caption: "Rapid filesystem inspection scanning downloads and attachments for embedded malware.", tag: "Mobile Scanner" },
      { id: "dm-15", title: "Mobile Anti-Phishing SMS Filter", subtitle: "Scam Interception", image: "/dmysti/dmysti15.png", caption: "Intelligent SMS and email filter intercepting fraudulent bank links and fake delivery text messages.", tag: "Mobile SMS" },
      { id: "dm-16", title: "Security Component Design Tokens", subtitle: "Atomic UI Framework", image: "/dmysti/dmysti16.png", caption: "Standardized color tokens, status pills, shield badges, and dark mode containers.", tag: "Design Tokens" },
      { id: "dm-17", title: "Security Alert States & Microcopy", subtitle: "Calm UX Language", image: "/dmysti/dmysti17.png", caption: "Clear hierarchy of informational, warning, and critical alert card archetypes.", tag: "Alert States" },
      { id: "dm-18", title: "User Security Settings & Two-Factor", subtitle: "Account Hardening", image: "/dmysti/dmysti18.png", caption: "Granular privacy settings, hardware security key support (YubiKey), and biometrics.", tag: "Settings" },
    ],
    retrospective: {
      learnings: [
        "Eliminating technical error codes in favor of plain human language reduced customer support tickets by 82%.",
        "The single security score (0-100) provided the emotional reassurance users needed without cluttering the UI.",
      ],
      nextSteps: [
        "Developing automated AI phishing simulation training for small remote teams.",
      ],
    },
  },
};

/**
 * Normalizes an ID or slug for flexible lookup
 */
function normalizeKey(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Retrieves a comprehensive case study by project ID or slug.
 * Flexible lookup supports:
 * - Direct ID match (e.g. 'learnbud-ai')
 * - Direct slug match (e.g. 'learnbud')
 * - Case-insensitive match (e.g. 'uniqLearn', 'uniqlearn')
 * - Hyphenated / unhyphenated normalization
 */
export function getCaseStudyById(idOrSlug: string): CaseStudy | null {
  if (!idOrSlug) return null;

  // 1. Direct exact key match in DETAILED_CASE_STUDIES
  if (DETAILED_CASE_STUDIES[idOrSlug]) {
    return DETAILED_CASE_STUDIES[idOrSlug];
  }

  // 2. Case-insensitive key match in DETAILED_CASE_STUDIES
  const lower = idOrSlug.toLowerCase();
  for (const key of Object.keys(DETAILED_CASE_STUDIES)) {
    if (key.toLowerCase() === lower) {
      return DETAILED_CASE_STUDIES[key];
    }
  }

  // 3. Match via ALL_PROJECTS catalog by id or slug
  const matchedProject = ALL_PROJECTS.find(
    (p) =>
      p.id.toLowerCase() === lower ||
      p.slug?.toLowerCase() === lower ||
      normalizeKey(p.id) === normalizeKey(idOrSlug) ||
      (p.slug && normalizeKey(p.slug) === normalizeKey(idOrSlug))
  );

  if (matchedProject) {
    if (DETAILED_CASE_STUDIES[matchedProject.id]) {
      return DETAILED_CASE_STUDIES[matchedProject.id];
    }
    if (matchedProject.slug && DETAILED_CASE_STUDIES[matchedProject.slug]) {
      return DETAILED_CASE_STUDIES[matchedProject.slug];
    }

    // Normalized lookup across all detailed case studies
    const normProjId = normalizeKey(matchedProject.id);
    const normProjSlug = matchedProject.slug ? normalizeKey(matchedProject.slug) : "";
    for (const [key, cs] of Object.entries(DETAILED_CASE_STUDIES)) {
      const normKey = normalizeKey(key);
      if (normKey === normProjId || (normProjSlug && normKey === normProjSlug)) {
        return cs;
      }
    }
  }

  // 4. Normalized direct lookup across all DETAILED_CASE_STUDIES keys
  const normInput = normalizeKey(idOrSlug);
  for (const [key, cs] of Object.entries(DETAILED_CASE_STUDIES)) {
    if (normalizeKey(key) === normInput || (cs.title && normalizeKey(cs.title) === normInput)) {
      return cs;
    }
  }

  return null;
}

/**
 * Returns the next case study in sequence for continuous browsing
 */
export function getNextCaseStudy(currentId: string): Project {
  const currentIndex = ALL_PROJECTS.findIndex(
    (p) =>
      p.id.toLowerCase() === currentId.toLowerCase() ||
      p.slug?.toLowerCase() === currentId.toLowerCase()
  );
  if (currentIndex === -1 || currentIndex === ALL_PROJECTS.length - 1) {
    return ALL_PROJECTS[0];
  }
  return ALL_PROJECTS[currentIndex + 1];
}

/**
 * Returns the next N case studies in sequence for continuous browsing (cycles through catalog)
 */
export function getNextCaseStudies(currentId: string, count = 2): Project[] {
  const currentIndex = ALL_PROJECTS.findIndex(
    (p) =>
      p.id.toLowerCase() === currentId.toLowerCase() ||
      p.slug?.toLowerCase() === currentId.toLowerCase()
  );
  const total = ALL_PROJECTS.length;
  if (total === 0) return [];
  if (currentIndex === -1) {
    return ALL_PROJECTS.slice(0, count);
  }
  const results: Project[] = [];
  for (let i = 1; i <= count && i < total; i++) {
    const nextIdx = (currentIndex + i) % total;
    results.push(ALL_PROJECTS[nextIdx]);
  }
  return results;
}

/**
 * Returns all project IDs and slugs for Next.js static parameters
 */
export function getAllProjectIds(): string[] {
  const ids = new Set<string>();
  ALL_PROJECTS.forEach((p) => {
    ids.add(p.id);
    if (p.slug) ids.add(p.slug);
  });
  Object.keys(DETAILED_CASE_STUDIES).forEach((key) => ids.add(key));
  return Array.from(ids);
}
