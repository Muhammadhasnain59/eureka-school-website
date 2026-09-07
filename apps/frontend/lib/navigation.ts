// Single source of truth for site navigation — Header, MegaMenu,
// MobileNav, and Footer all read from here so link data never drifts
// between components.

export interface NavColumn {
  heading: string;
  links: string[];
}

export interface NavMegaItem {
  label: string;
  href: string;
  columns: NavColumn[];
}

export interface NavSimpleItem {
  label: string;
  href: string;
}

export const NAV_MEGA: NavMegaItem[] = [
  {
    label: "Programs",
    href: "/programs",
    columns: [
      {
        heading: "Early Years & Montessori",
        links: ["Montessori", "Play Group", "Nursery", "Prep / KG"],
      },
      {
        heading: "Primary & Secondary",
        links: ["Primary (Grades 1–5)", "Middle School (Grades 6–8)", "Secondary (Grades 9–10)"],
      },
      {
        heading: "Program Highlights",
        links: ["Bookless Learning", "Islamic Character", "Cognitive Development", "Future-Ready Skills"],
      },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    columns: [
      {
        heading: "Class Levels",
        links: [
          "Montessori & Preschool",
          "Primary School (Grades 1–5)",
          "Middle School (Grades 6–8)",
          "Secondary School (Grades 9–10)",
        ],
      },
      {
        heading: "Core Curriculum",
        links: ["English", "Mathematics", "Science", "Urdu", "Islamiyat", "Computer Science"],
      },
      {
        heading: "Beyond the Classroom",
        links: ["Language & Expression", "Discovery & Innovation", "Character & Leadership"],
      },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    columns: [
      {
        heading: "Our Foundation",
        links: ["Our Philosophy", "Iman — Purpose", "Ilm — Knowledge", "Ihsan — Excellence"],
      },
      {
        heading: "Who We Are",
        links: ["The Eureka Advantage", "The Eureka Child", "Learning Beyond Memorisation"],
      },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    columns: [
      {
        heading: "Getting Started",
        links: ["Admissions Process", "Fee Structure", "Visit Our Campus", "Apply Now"],
      },
    ],
  },
];

export const NAV_SIMPLE: NavSimpleItem[] = [
  { label: "Worksheets", href: "/worksheets" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: NavColumn[] = [
  {
    heading: "Programs",
    links: ["Montessori", "Play Group", "Nursery", "Prep / KG", "Primary (Grades 1–5)", "Secondary (Grades 6–10)"],
  },
  { heading: "About", links: ["Our Philosophy", "Iman · Ilm · Ihsan", "The Eureka Advantage", "The Eureka Child"] },
  { heading: "Resources", links: ["Worksheets & Hub", "Academics", "Admissions", "Blog"] },
  { heading: "Other", links: ["Privacy", "Terms of Use", "FAQs", "Contact Us"] },
];

export const PROGRAMS = [
  "Montessori",
  "Play Group",
  "Nursery",
  "Prep / KG",
  "Primary (Grades 1–5)",
  "Middle School (Grades 6–8)",
  "Secondary (Grades 9–10)",
] as const;
