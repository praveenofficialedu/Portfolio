export type Category = "all" | "smm" | "design" | "uiux";
export type GalleryFilter = "all" | "lynx" | "faceprep" | "uiux" | "print";

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  categories: Exclude<Category, "all">[];
  coverImage: string;
  sampleImages: { src: string; label: string }[];
  summary: string;
  kpis: string[];
  problem: string;
  strategy: string;
  execution: string[];
  tools: string[];
}

export interface DesignWorkItem {
  id: string;
  title: string;
  clientOrCategory: string;
  filterGroup: Exclude<GalleryFilter, "all">;
  imageSrc: string;
  format: string;
}

export interface PdfResource {
  title: string;
  category: string;
  url: string;
}

export interface SkillGroup {
  title: string;
  accent: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export const PROFILE = {
  name: "PRAVEEN J A",
  headline: "Social Media Manager & Graphic Designer",
  phone: "+91 7397141010",
  email: "praveenofficial.edu@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/praveen-jayaprabhu-870684248/",
  behanceUrl: "https://www.behance.net/praveenabi",
  driveFolderUrl:
    "https://drive.google.com/drive/folders/1Zn5dnFl0kJpbgQRLetDg5-cJNe4Gy0Fa",
  location: "Chennai & Coimbatore, India",
  availability: "Open for Social Media & Creative Design Roles",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "lynx-eye",
    title: "Multi-Client Social & Meta Ads Growth",
    subtitle: "LYNX EYE DIGITAL MARKETING",
    role: "Social Media Manager",
    period: "Jul 2025 – Present",
    categories: ["smm", "design"],
    coverImage: "/works/lynx-cosmic-tny.png",
    sampleImages: [
      { src: "/works/lynx-cosmic-tny.png", label: "Cosmic TNY Campaign" },
      { src: "/works/lynx-penguin-trend.png", label: "Penguin Trend Post" },
      { src: "/works/lynx-projexa-pongal.png", label: "Projexa Festive Creative" },
      { src: "/works/lynx-treatz-pongal.png", label: "Treatz Brand Poster" },
      { src: "/works/lynx-saleem.png", label: "Saleem Brand Visual" },
      { src: "/works/lynx-story.png", label: "Instagram Story Series" },
    ],
    summary:
      "End-to-end social media management across diverse client accounts (Cosmic, Projexa, Treatz, Saleem)—combining trend-jacking visuals, festive campaigns, and Meta Ads lead generation.",
    kpis: ["Meta Ads Lead Gen", "Multi-Client Strategy", "Trend & Festive Reels"],
    problem:
      "Multiple client brands across food, retail, and tech needed distinct visual voices, timely festive/trend creatives, and measurable lead-generation ROI.",
    strategy:
      "Built industry-tailored monthly content calendars, paired cultural/trend hooks with crisp brand typography, and backed organic reach with Meta Ads Manager campaigns.",
    execution: [
      "Managed end-to-end social calendars, creative coordination, and publishing across diverse client accounts.",
      "Designed trend-reactive posts (Penguin Trend) and high-impact festive campaigns (Pongal & Tamil New Year).",
      "Launched and analyzed Meta Ads Manager campaigns using Meta Insights & Google Analytics.",
    ],
    tools: ["Meta Ads Manager", "Meta Business Suite", "Adobe Photoshop", "Canva", "Meta Insights"],
  },
  {
    id: "face-prep",
    title: "Instagram & LinkedIn Campus Campaigns",
    subtitle: "FACE PREP • COIMBATORE",
    role: "Junior Content Writer (Graphic Design Focus)",
    period: "Dec 2024 – May 2025",
    categories: ["smm", "design"],
    coverImage: "/works/face-alliance.jpg",
    sampleImages: [
      { src: "/works/face-alliance.jpg", label: "Alliance University" },
      { src: "/works/face-asb.jpg", label: "ASB Campaign" },
      { src: "/works/face-linkedin.jpg", label: "LinkedIn Growth Post" },
      { src: "/works/face-ig1.jpg", label: "Instagram Post Series" },
      { src: "/works/face-whatsapp.jpg", label: "WhatsApp Campaign" },
      { src: "/works/face-tamil-new-year.jpg", label: "Festive Campaign" },
    ],
    summary:
      "Crafted brand-aligned Instagram, LinkedIn, and WhatsApp campaign visuals for university collaborations (Alliance, ASB, S-VYASA) while tracking engagement metrics.",
    kpis: ["20+ Campaign Creatives", "Multi-Channel Visuals", "Engagement Analytics"],
    problem:
      "Needed scroll-stopping, on-brand educational and university-partner visuals across Instagram, LinkedIn, and WhatsApp that maintained strict brand consistency.",
    strategy:
      "Standardized typography hierarchy and modular campaign templates tailored to student & campus audiences, pairing high-clarity graphics with consistent scheduling.",
    execution: [
      "Produced campaign graphics for partner institutions including Alliance University, ASB, and S-VYASA.",
      "Designed multi-channel creatives spanning Instagram posts, LinkedIn follow banners, and WhatsApp campaigns.",
      "Tracked engagement metrics closely with the content team to refine high-performing visual formats.",
    ],
    tools: ["Adobe Photoshop", "Canva", "Figma", "Instagram Insights"],
  },
  {
    id: "musike-ui",
    title: "Musike & Smart Room App UI Redesigns",
    subtitle: "FIGMA UI/UX CASE STUDIES",
    role: "UI/UX Designer",
    period: "Personal & Internship Works",
    categories: ["uiux", "design"],
    coverImage: "/works/musike-ui.png",
    sampleImages: [
      { src: "/works/musike-ui.png", label: "Musike Music App UI" },
      { src: "/works/smart-room-ui.png", label: "Smart Room Controller UI" },
    ],
    summary:
      "Redesigned the Musike music streaming app and designed a Smart Room Controller interface in Figma—focusing on intuitive navigation, visual hierarchy, and seamless usability.",
    kpis: ["Musike Streaming UI", "Smart Room IoT UI", "Figma Prototypes"],
    problem:
      "Fragmented discovery flows in music apps and complex IoT device controls create friction for everyday mobile users.",
    strategy:
      "Simplified user flows and crafted clean, high-contrast mobile interfaces with thumb-friendly controls and clear visual state feedback.",
    execution: [
      "Mapped user flows and wireframes in Figma to streamline music discovery and playback.",
      "Designed the Smart Room Controller mobile interface for intuitive lighting, climate, and room automation.",
      "Maintained component consistency and interactive prototype states across screens.",
    ],
    tools: ["Figma", "Adobe Photoshop", "Sketch", "Wireframing", "Prototyping"],
  },
  {
    id: "freelance-print",
    title: "Book Covers, Newsletters & Event Print",
    subtitle: "FREELANCE & COMMUNITY DESIGN",
    role: "Freelance Graphic Designer",
    period: "Ongoing",
    categories: ["design"],
    coverImage: "/works/church-harvest25.png",
    sampleImages: [
      { src: "/works/church-harvest25.png", label: "Harvest '25 Event Poster" },
      { src: "/works/lynx-pongal.png", label: "Festive Poster Design" },
    ],
    summary:
      "Designed academic book covers (Deva Chemistry & Science), multi-page editorial newsletters, event posters (Harvest '25), and community flyers.",
    kpis: ["Book Cover Design", "Editorial Newsletters", "Event Posters"],
    problem:
      "Educational publishers and community organizations needed print-ready book covers, structured newsletters, and vibrant event posters.",
    strategy:
      "Applied print-ready typography, grid alignment, and expressive color storytelling tailored to each publication and event theme.",
    execution: [
      "Designed Deva Chemistry & Deva Science academic book covers.",
      "Laid out structured multi-page Newsletters and community event collateral (Harvest '25, Youth Menu, Sunday Class).",
      "Delivered print-ready PDFs and high-resolution social adaptations.",
    ],
    tools: ["Adobe Photoshop", "Canva", "Figma", "Print Layout"],
  },
];

export const DESIGN_WORKS: DesignWorkItem[] = [
  {
    id: "dw-1",
    title: "Cosmic Tamil New Year",
    clientOrCategory: "Lynx Eye • Client Social",
    filterGroup: "lynx",
    imageSrc: "/works/lynx-cosmic-tny.png",
    format: "Social Post",
  },
  {
    id: "dw-2",
    title: "Penguin Trend Creative",
    clientOrCategory: "Lynx Eye • Trend Marketing",
    filterGroup: "lynx",
    imageSrc: "/works/lynx-penguin-trend.png",
    format: "Trend Post",
  },
  {
    id: "dw-3",
    title: "Projexa Pongal Poster",
    clientOrCategory: "Lynx Eye • Festive Campaign",
    filterGroup: "lynx",
    imageSrc: "/works/lynx-projexa-pongal.png",
    format: "Festive Poster",
  },
  {
    id: "dw-4",
    title: "Treatz Pongal Poster",
    clientOrCategory: "Lynx Eye • F&B Brand",
    filterGroup: "lynx",
    imageSrc: "/works/lynx-treatz-pongal.png",
    format: "Brand Creative",
  },
  {
    id: "dw-5",
    title: "Saleem Brand Visual",
    clientOrCategory: "Lynx Eye • Client Campaign",
    filterGroup: "lynx",
    imageSrc: "/works/lynx-saleem.png",
    format: "Social Post",
  },
  {
    id: "dw-6",
    title: "Instagram Story Layout",
    clientOrCategory: "Lynx Eye • Stories",
    filterGroup: "lynx",
    imageSrc: "/works/lynx-story.png",
    format: "9:16 Story",
  },
  {
    id: "dw-7",
    title: "Alliance University Campaign",
    clientOrCategory: "FACE Prep • Campus",
    filterGroup: "faceprep",
    imageSrc: "/works/face-alliance.jpg",
    format: "Campaign Graphic",
  },
  {
    id: "dw-8",
    title: "ASB Campaign Visual",
    clientOrCategory: "FACE Prep • Campus",
    filterGroup: "faceprep",
    imageSrc: "/works/face-asb.jpg",
    format: "Instagram Ad",
  },
  {
    id: "dw-9",
    title: "LinkedIn Follow Banner",
    clientOrCategory: "FACE Prep • LinkedIn",
    filterGroup: "faceprep",
    imageSrc: "/works/face-linkedin.jpg",
    format: "LinkedIn Post",
  },
  {
    id: "dw-10",
    title: "WhatsApp Promo Creative",
    clientOrCategory: "FACE Prep • Direct",
    filterGroup: "faceprep",
    imageSrc: "/works/face-whatsapp.jpg",
    format: "WhatsApp Flyer",
  },
  {
    id: "dw-11",
    title: "Instagram Feed Post #40",
    clientOrCategory: "FACE Prep • Instagram",
    filterGroup: "faceprep",
    imageSrc: "/works/face-ig40.jpg",
    format: "Feed Post",
  },
  {
    id: "dw-12",
    title: "Musike Music App UI",
    clientOrCategory: "App UI/UX • Figma",
    filterGroup: "uiux",
    imageSrc: "/works/musike-ui.png",
    format: "Mobile UI Redesign",
  },
  {
    id: "dw-13",
    title: "Smart Room Controller UI",
    clientOrCategory: "App UI/UX • Figma",
    filterGroup: "uiux",
    imageSrc: "/works/smart-room-ui.png",
    format: "IoT Mobile UI",
  },
  {
    id: "dw-14",
    title: "Harvest '25 Event Poster",
    clientOrCategory: "Community & Event Print",
    filterGroup: "print",
    imageSrc: "/works/church-harvest25.png",
    format: "Event Poster",
  },
];

export const PDF_RESOURCES: PdfResource[] = [
  {
    title: "Praveen UI Design Portfolio (PDF)",
    category: "UI/UX Case Study",
    url: "https://drive.google.com/file/d/14EbvmTFdH0sJxM9NWwOYsoKbtESrA6rP/view",
  },
  {
    title: "Deva Chemistry Book Cover",
    category: "Book Cover Design",
    url: "https://drive.google.com/file/d/1n1Ijua4e4oFcUhwBfBH-SJQbzcMyvsnn/view",
  },
  {
    title: "Deva Science Book Cover",
    category: "Book Cover Design",
    url: "https://drive.google.com/file/d/10UjtXTy-dW6MKw1rbMGNdDpE19O-Uhnd/view",
  },
  {
    title: "Editorial Newsletter Design",
    category: "Newsletter Layout",
    url: "https://drive.google.com/file/d/1_K8aMG2EQO4NG7_u8ytIYnBae7__-9F3/view",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Social Media & Marketing",
    accent: "#5E439F",
    items: [
      "Social Media Strategy",
      "Content Planning & Calendars",
      "Meta Ads Manager",
      "Meta Business Suite",
      "Lead Generation",
      "Brand Management",
    ],
  },
  {
    title: "Design & Creative Tools",
    accent: "#E85D75",
    items: [
      "Figma (UI/UX)",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "Adobe Firefly",
      "Canva",
      "Sketch",
    ],
  },
  {
    title: "AI, SEO & Analytics",
    accent: "#0F9D7A",
    items: [
      "ChatGPT / Claude / Gemini",
      "Perplexity AI & ElevenLabs",
      "SEMrush & Google Trends",
      "Competitor & Keyword Research",
      "Meta Insights",
      "Google Analytics",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Social Media Manager",
    company: "Lynx Eye Digital Marketing",
    location: "Chennai",
    period: "July 2025 – Present",
    highlights: [
      "Manage multiple client accounts across diverse industries end-to-end.",
      "Execute social strategy, content planning, brand management, and Meta Ads for lead generation.",
      "Drive brand visibility, audience engagement, and measurable business growth.",
    ],
  },
  {
    role: "Junior Content Writer (Graphic Design Focus)",
    company: "FACE Prep",
    location: "Coimbatore",
    period: "Dec 2024 – May 2025",
    highlights: [
      "Produced engaging social media visuals and campaign graphics for Instagram aligned with brand tone.",
      "Managed content scheduling, online presence, and analyzed engagement metrics.",
    ],
  },
  {
    role: "UI/UX Designing Intern",
    company: "IDM TECH PARK",
    location: "Coimbatore",
    period: "08 Jan 2024 – 24 Jan 2024",
    highlights: [
      "Hands-on wireframing, prototyping, and user flow improvements in Figma, Photoshop, and Sketch.",
      "Maintained visual design consistency and collaborated on usability enhancements.",
    ],
  },
];

export const CERTIFICATES = [
  "Digital Marketing — NSE Academy (Naan Mudhalvan Program)",
  "UI/UX Designing — InGage (Naan Mudhalvan Program)",
  "Intro to Graphic Design with Photoshop — Great Learning",
];

export const EDUCATION = [
  {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Jai Shriram Engineering College, Tirupur",
    period: "2021 – 2025",
    score: "78%",
  },
  {
    degree: "HSC (Higher Secondary)",
    institution: "Bishop Ubagaraswamy Higher Secondary School, Tirupur",
    period: "2020 – 2021",
    score: "69%",
  },
];
