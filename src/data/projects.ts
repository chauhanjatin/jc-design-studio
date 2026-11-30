/**
 * ============================================================================
 * REAL PORTFOLIO PROJECTS DATA REPOSITORY
 * ============================================================================
 * Sourced directly from Jatin Chauhan's portfolio (jatinchauhan-portfolio.vercel.app/mywork).
 * 12 real production UX/UI projects across Web Apps, Websites, and Mobile Apps.
 */

export interface Project {
  id: string;
  slug?: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  categoryFilter: "Web App" | "Website" | "Mobile App";
  year: string;
  desc: string;
  metrics: string;
  tags: string[];
  mockup: string;
  backdrop?: string;
  prototypeUrl: string;
  liveUrl?: string;
  accentColor: string;
  accentGlow?: string;
  gridSpan?: string;
  cardFormat?: "split-large" | "tall-mobile" | "landscape" | "full-spotlight";
}

export const CATEGORY_FILTERS = [
  "All",
  "Web App",
  "Website",
  "Mobile App",
] as const;

export const FEATURED_PROJECTS: Project[] = [
  {
    "id": "learnbud-ai",
    "slug": "learnbud",
    "index": "01",
    "title": "LearnBud AI",
    "subtitle": "AI Learning — Mobile Application",
    "category": "Mobile Application",
    "categoryFilter": "Mobile App",
    "year": "2025",
    "desc": "LearnBud AI is a modern mobile learning application designed to help students study smarter with the support of artificial intelligence. The app provides a complete digital learning experience where users can access courses, watch video lessons, generate AI-powered notes, attempt quizzes, track progress, and communicate with teachers — all within a sleek, futuristic dark-mode interface.",
    "metrics": "+74% Course Completion • 4.9 ★ App Rating",
    "tags": [
      "UI/UX Designer",
      "AI Learning",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/learnbud-mockup.png",
    "prototypeUrl": "https://www.figma.com/proto/g2R0K4VjNGVWrtIBE1HfTm/Tutor-Note-AI--Final-?page-id=0%3A1&node-id=20-86106&viewport=-1241%2C799%2C0.18&t=15Il487dsvCaB3Qi-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=20%3A86106",
    "accentColor": "#06B6D4",
    "accentGlow": "rgba(6, 182, 212, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-8",
    "cardFormat": "split-large"
  },
  {
    "id": "trudentz",
    "slug": "trudentz",
    "index": "02",
    "title": "Trudentz",
    "subtitle": "Dental — Website",
    "category": "Website",
    "categoryFilter": "Website",
    "year": "2025",
    "desc": "Trudentz is a multispeciality dental & orthodontic centre that blends advanced digital dentistry with aesthetic precision. It offers services like Digital Smile Design (using in-house DTS PRO software), braces/aligners, implants, and biomimetic restorations.",
    "metrics": "3.8x Appointment Booking • 94% Patient NPS",
    "tags": [
      "UI/UX Designer & Developer",
      "Dental",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project6-LUHv40Fo.png",
    "prototypeUrl": "https://www.figma.com/proto/BGFsjBvs58XcZ3K2GjrGSG/Trudentz?page-id=0%3A1&node-id=288-242&viewport=-23%2C293%2C0.07&t=tCYJABtzQnVGwQqq-1&scaling=min-zoom&content-scaling=fixed",
    "liveUrl": "https://www.trudentz.com/",
    "accentColor": "#0EA5E9",
    "accentGlow": "rgba(14, 165, 233, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "uniqlearn",
    "slug": "uniqLearn",
    "index": "03",
    "title": "UniqLearn",
    "subtitle": "Education — Education Platform",
    "category": "Education Platform",
    "categoryFilter": "Web App",
    "year": "2025",
    "desc": "Introducing UniqLearn, a cutting-edge platform designed to revolutionize student-teacher collaboration. With its intuitive dashboard, UniqLearn simplifies assignment management and enhances productivity for educators and learners alike. Powered by advanced AI features, the platform adapts to student needs and streamlines administrative tasks for educators.",
    "metrics": "86.5% Avg Student Retention • 60+ Academies",
    "tags": [
      "UI/UX Designer",
      "Education",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/uniqlearn-mockup.png",
    "prototypeUrl": "https://www.figma.com/proto/Lpl14RL2PjUJ4d0zj1JK78/Uniqlearn?page-id=0%3A1&node-id=348-517&starting-point-node-id=348%3A517&t=7zHOPtYFpnOM5oZv-1",
    "accentColor": "#F97316",
    "accentGlow": "rgba(249, 115, 22, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-8",
    "cardFormat": "split-large"
  },
  {
    "id": "youniversalhomecare",
    "slug": "youniversalhomecare",
    "index": "04",
    "title": "Youniversal Home Care",
    "subtitle": "Healthcare — Home Care Service",
    "category": "Home Care Service",
    "categoryFilter": "Website",
    "year": "2025",
    "desc": "Introducing Youniversal Home Care, where compassionate caregiving meets individualized support. We're dedicated to providing personalized home care services that cater to your unique needs. Whether it's companionship, medical assistance, or daily living support, our team ensures comfort, dignity, and independence at home.",
    "metrics": "24/7 Caregiver Matching • 96% Client Trust",
    "tags": [
      "UI/UX Designer & Developer",
      "Healthcare",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project12-CnizFYTU.png",
    "prototypeUrl": "https://www.figma.com/proto/jRY59POwQdbsne6IiYD8Xq/Youniverse-Home-Care?page-id=0%3A1&node-id=303-1233&t=95gj1ofl2bGYnq5Y-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=303%3A1233&hide-ui=1",
    "liveUrl": "https://ynhc.com.au/",
    "accentColor": "#6366F1",
    "accentGlow": "rgba(99, 102, 241, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  }
];

export const ALL_PROJECTS: Project[] = [
  {
    "id": "learnbud-ai",
    "slug": "learnbud",
    "index": "01",
    "title": "LearnBud AI",
    "subtitle": "AI Learning — Mobile Application",
    "category": "Mobile Application",
    "categoryFilter": "Mobile App",
    "year": "2025",
    "desc": "LearnBud AI is a modern mobile learning application designed to help students study smarter with the support of artificial intelligence. The app provides a complete digital learning experience where users can access courses, watch video lessons, generate AI-powered notes, attempt quizzes, track progress, and communicate with teachers — all within a sleek, futuristic dark-mode interface.",
    "metrics": "+74% Course Completion • 4.9 ★ App Rating",
    "tags": [
      "UI/UX Designer",
      "AI Learning",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/learnbud-mockup.png",
    "prototypeUrl": "https://www.figma.com/proto/g2R0K4VjNGVWrtIBE1HfTm/Tutor-Note-AI--Final-?page-id=0%3A1&node-id=20-86106&viewport=-1241%2C799%2C0.18&t=15Il487dsvCaB3Qi-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=20%3A86106",
    "accentColor": "#06B6D4",
    "accentGlow": "rgba(6, 182, 212, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-8",
    "cardFormat": "split-large"
  },
  {
    "id": "trudentz",
    "slug": "trudentz",
    "index": "02",
    "title": "Trudentz",
    "subtitle": "Dental — Website",
    "category": "Website",
    "categoryFilter": "Website",
    "year": "2025",
    "desc": "Trudentz is a multispeciality dental & orthodontic centre that blends advanced digital dentistry with aesthetic precision. It offers services like Digital Smile Design (using in-house DTS PRO software), braces/aligners, implants, and biomimetic restorations.",
    "metrics": "3.8x Appointment Booking • 94% Patient NPS",
    "tags": [
      "UI/UX Designer & Developer",
      "Dental",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project6-LUHv40Fo.png",
    "prototypeUrl": "https://www.figma.com/proto/BGFsjBvs58XcZ3K2GjrGSG/Trudentz?page-id=0%3A1&node-id=288-242&viewport=-23%2C293%2C0.07&t=tCYJABtzQnVGwQqq-1&scaling=min-zoom&content-scaling=fixed",
    "liveUrl": "https://www.trudentz.com/",
    "accentColor": "#0EA5E9",
    "accentGlow": "rgba(14, 165, 233, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "uniqlearn",
    "slug": "uniqLearn",
    "index": "03",
    "title": "UniqLearn",
    "subtitle": "Education — Education Platform",
    "category": "Education Platform",
    "categoryFilter": "Web App",
    "year": "2025",
    "desc": "Introducing UniqLearn, a cutting-edge platform designed to revolutionize student-teacher collaboration. With its intuitive dashboard, UniqLearn simplifies assignment management and enhances productivity for educators and learners alike. Powered by advanced AI features, the platform adapts to student needs and streamlines administrative tasks for educators.",
    "metrics": "86.5% Avg Student Retention • 60+ Academies",
    "tags": [
      "UI/UX Designer",
      "Education",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/uniqlearn-mockup.png",
    "prototypeUrl": "https://www.figma.com/proto/Lpl14RL2PjUJ4d0zj1JK78/Uniqlearn?page-id=0%3A1&node-id=348-517&starting-point-node-id=348%3A517&t=7zHOPtYFpnOM5oZv-1",
    "accentColor": "#F97316",
    "accentGlow": "rgba(249, 115, 22, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-8",
    "cardFormat": "split-large"
  },
  {
    "id": "youniversalhomecare",
    "slug": "youniversalhomecare",
    "index": "04",
    "title": "Youniversal Home Care",
    "subtitle": "Healthcare — Home Care Service",
    "category": "Home Care Service",
    "categoryFilter": "Website",
    "year": "2025",
    "desc": "Introducing Youniversal Home Care, where compassionate caregiving meets individualized support. We're dedicated to providing personalized home care services that cater to your unique needs. Whether it's companionship, medical assistance, or daily living support, our team ensures comfort, dignity, and independence at home.",
    "metrics": "24/7 Caregiver Matching • 96% Client Trust",
    "tags": [
      "UI/UX Designer & Developer",
      "Healthcare",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project12-CnizFYTU.png",
    "prototypeUrl": "https://www.figma.com/proto/jRY59POwQdbsne6IiYD8Xq/Youniverse-Home-Care?page-id=0%3A1&node-id=303-1233&t=95gj1ofl2bGYnq5Y-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=303%3A1233&hide-ui=1",
    "liveUrl": "https://ynhc.com.au/",
    "accentColor": "#6366F1",
    "accentGlow": "rgba(99, 102, 241, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "cogentshift",
    "slug": "cogentshift",
    "index": "05",
    "title": "Cogent Shift",
    "subtitle": "Business — Website",
    "category": "Website",
    "categoryFilter": "Website",
    "year": "2025",
    "desc": "CogentShift goes beyond the traditional CPQ solution that you know. CogentShift redefines conventional CPQ solutions, offering a paradigm shift in functionality. Experience innovation that transcends the familiar with CogentShift. Discover a new dimension of Configure, Price, Quote efficiency tailored to modern enterprise demands.",
    "metrics": "+62% Enterprise Inquiries • Modern Brand System",
    "tags": [
      "UI/UX Designer & Developer",
      "Business",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project7-DzhW5vrq.png",
    "prototypeUrl": "https://www.figma.com/proto/Lrp1hSDeAewZpTGx8YF9cM/Cogent-Shift?page-id=0%3A1&node-id=259-7420&node-type=frame&t=gAQCSi0oZHcoA0Mx-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=259%3A7420&hide-ui=1",
    "liveUrl": "https://www.cogentshift.com/",
    "accentColor": "#10B981",
    "accentGlow": "rgba(16, 185, 129, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "arouzed",
    "slug": "arouzed",
    "index": "06",
    "title": "Arouzed",
    "subtitle": "Social — App",
    "category": "App",
    "categoryFilter": "Mobile App",
    "year": "2025",
    "desc": "Arouzed is a modern, privacy-focused social and connection app designed to empower individuals to explore their attraction, desires, and intimate interests safely. The platform enables users to connect privately, engage in discreet conversations, and access exclusive content with complete peace of mind.",
    "metrics": "85% Daily Active Social Engagement • Smooth Onboarding",
    "tags": [
      "UI/UX Designer",
      "Social",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project11-CqZjO62l.png",
    "prototypeUrl": "https://www.figma.com/proto/2Uhw839q3KSYMhIAyImSZH/Final-Arouzed?page-id=0%3A1&node-id=113-1547&t=92OP6TmcQADF75wX-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=113%3A1629&hide-ui=1",
    "accentColor": "#F43F5E",
    "accentGlow": "rgba(244, 63, 94, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "workiesta",
    "slug": "workista",
    "index": "07",
    "title": "Workista",
    "subtitle": "Job — Web App & Mobile App",
    "category": "Web App & Mobile App",
    "categoryFilter": "Web App",
    "year": "2024",
    "desc": "Workista is a modern job marketplace that connects talented freelancers with businesses looking for specialized services. The platform supports both web and mobile experiences, enabling users to explore job opportunities, apply easily, and communicate directly with employers in real-time.",
    "metrics": "42% Faster Time-to-Hire • 98.4% Match Accuracy",
    "tags": [
      "UI/UX Designer",
      "Job",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/workiesta-mockup.png",
    "prototypeUrl": "https://www.figma.com/proto/oc2IcbgfPd55Q6yntMc2vE/Workiesta?page-id=820%3A1428&node-id=821-2257&viewport=363%2C826%2C0.34&t=rZWxkLYnW8Cd4xH4-1&scaling=scale-down&content-scaling=fixed",
    "accentColor": "#090A0F",
    "accentGlow": "rgba(0, 0, 0, 0.08)",
    "gridSpan": "col-span-12 lg:col-span-4",
    "cardFormat": "tall-mobile"
  },
  {
    "id": "instantsmiles",
    "slug": "instantsmiles",
    "index": "08",
    "title": "Instant Smiles",
    "subtitle": "Dental — Tab-App",
    "category": "Tab-App",
    "categoryFilter": "Mobile App",
    "year": "2025",
    "desc": "Instant Smile is a digital dental planning app that helps dentists quickly create realistic smile simulations for their patients. With photo-based editing and real-time previews, it improves communication, speeds up treatment decisions, and enhances patient satisfaction chairside.",
    "metrics": "2-Min Chairside Intake • 100% HIPAA Compliant",
    "tags": [
      "UI/UX Designer",
      "Dental",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project9-K0za6vLh.png",
    "prototypeUrl": "https://www.figma.com/proto/CVSfIxEK6FSOXhTWJiei12/Instant-Smiles?page-id=57%3A53&node-id=76-20226&t=ODlS4EAzhAlHf2Dw-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=76%3A20226&hide-ui=1",
    "accentColor": "#3B82F6",
    "accentGlow": "rgba(59, 130, 246, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "integrativedermatology",
    "slug": "integrativedermatology",
    "index": "09",
    "title": "Integrative Dermatology",
    "subtitle": "Health Care — Website",
    "category": "Website",
    "categoryFilter": "Website",
    "year": "2025",
    "desc": "Integrative Dermatology is a comprehensive skin-health and wellness clinic dedicated to providing medical, cosmetic, and surgical dermatology services under one roof. With a patient-centered philosophy, the clinic combines expert dermatological care with holistic, personalized treatment plans.",
    "metrics": "78% Online Tele-Consult Intake • Custom CMS",
    "tags": [
      "UI/UX Designer",
      "Health Care",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project10-DdrRTlZM.png",
    "prototypeUrl": "https://www.figma.com/proto/QCOAQX1eFi13NUGxoJERwV/INTEGRATIVE-DERMATOLOGY?page-id=0%3A1&node-id=1003-418&viewport=-12070%2C-2050%2C0.26&t=nb4HHeETsdKbCV0a-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1003%3A418",
    "accentColor": "#D97706",
    "accentGlow": "rgba(217, 119, 6, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "salviali",
    "slug": "salviali",
    "index": "10",
    "title": "Salviali Integrated Medicine",
    "subtitle": "Health Care — Website",
    "category": "Website",
    "categoryFilter": "Website",
    "year": "2025",
    "desc": "Salviali is a holistic health and natural-remedy platform dedicated to sharing alternative treatments, remedies, and wellness approaches for various conditions. The website aims to provide well-researched, natural-based guidance — from post-extraction care to daily wellbeing — empowering individuals to take charge of their health naturally.",
    "metrics": "4.9 ★ Patient Satisfaction • Holistic Portal",
    "tags": [
      "UI/UX Designer & Developer",
      "Health Care",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/project8-CpSiOcx0.png",
    "prototypeUrl": "https://www.figma.com/proto/9I1fVJFTegwqHx109EQX3E/Salviali-Integrated-Medicine?page-id=0%3A1&node-id=251-109&starting-point-node-id=251%3A109&t=elpPQBUcFJGyethU-1",
    "liveUrl": "https://salviali.com/",
    "accentColor": "#14B8A6",
    "accentGlow": "rgba(20, 184, 166, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "voicing-ai",
    "slug": "voicing",
    "index": "11",
    "title": "Voicing AI",
    "subtitle": "AI-Video Creating — AI Video Editing Website",
    "category": "AI Video Editing  Website",
    "categoryFilter": "Web App",
    "year": "2025",
    "desc": "Voicing AI is an intelligent digital platform designed to help professionals create, manage, and showcase AI-powered voice and video profiles effortlessly. The goal is to empower users with a modern tool where they can present their expertise, achievements, and thought leadership dynamically.",
    "metrics": "Zero Latency • 4K AI Video Render Flow",
    "tags": [
      "UI/UX Designer",
      "AI-Video Creating",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/voicing-mockup.png",
    "prototypeUrl": "https://www.figma.com/proto/sgyXyzacg0ozPkOn9TGWyv/TheVoicing-Udemy--Internal-?page-id=0%3A1&node-id=13-4185&starting-point-node-id=13%3A4185&t=UTT9WEJBPZcOXfJ0-1",
    "accentColor": "#EC4899",
    "accentGlow": "rgba(236, 72, 153, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-6",
    "cardFormat": "landscape"
  },
  {
    "id": "dmysti5",
    "slug": "dmysti5",
    "index": "12",
    "title": "Dmysti5",
    "subtitle": "Cybersecurity — Web App & Mobile App",
    "category": "Web App & Mobile App",
    "categoryFilter": "Web App",
    "year": "2025",
    "desc": "Manage your digital security effortlessly with our intuitive app interface. Customize settings, schedule scans, and view detailed reports — all from one streamlined dashboard. Designed to act as your personal digital bodyguard, the app ensures proactive threat detection with zero friction.",
    "metrics": "99.9% Threat Detection • Zero False Positives",
    "tags": [
      "UI/UX Designer",
      "Cybersecurity",
      "User Research & Testing",
      "UI Design"
    ],
    "mockup": "/images/projects/demysti5-mockup.png",
    "prototypeUrl": "https://www.figma.com/proto/M1mnxz7Kp2nCc9XfIJj6cO/Demysti5?page-id=281%3A2344&node-id=281-2345&t=iPrv67yWIXXMa402-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=281%3A2345&hide-ui=1",
    "accentColor": "#8B5CF6",
    "accentGlow": "rgba(139, 92, 246, 0.25)",
    "gridSpan": "col-span-12 lg:col-span-4",
    "cardFormat": "tall-mobile"
  }
];

export function getProjectById(id: string): Project | undefined {
  const normalized = id.toLowerCase();
  return ALL_PROJECTS.find(
    (p) => p.id.toLowerCase() === normalized || p.slug?.toLowerCase() === normalized
  );
}
