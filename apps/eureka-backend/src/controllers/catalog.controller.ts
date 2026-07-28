import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { SubjectDTO, GradeDTO, TopicCategoryDTO, TopicDetailDTO, WorksheetItemDTO } from "@eureka/shared";

const SEED_SUBJECTS: SubjectDTO[] = [
  {
    id: "sub-1",
    name: "Mathematics",
    slug: "mathematics",
    icon: "Calculator",
    description: "Numbers, counting, arithmetic, place value, geometry, and problem solving.",
    color: "from-[#12233f] to-indigo-900",
    topicCount: 45,
  },
  {
    id: "sub-2",
    name: "English & Language",
    slug: "english",
    icon: "BookOpen",
    description: "Phonics, reading comprehension, creative writing, and public speaking skills.",
    color: "from-[#9c2b3d] to-rose-900",
    topicCount: 38,
  },
  {
    id: "sub-3",
    name: "Islamiyat & Iman",
    slug: "islamiyat",
    icon: "GraduationCap",
    description: "Iman, Ilm, Ihsan, Prophet stories, Quranic Arabic, Akhlaq, and Islamic character.",
    color: "from-[#b8924f] to-amber-800",
    topicCount: 32,
  },
  {
    id: "sub-4",
    name: "Science & Discovery",
    slug: "science",
    icon: "Sparkles",
    description: "Scientific exploration, ecosystems, physical science, and project-based inquiry.",
    color: "from-emerald-700 to-teal-900",
    topicCount: 28,
  },
  {
    id: "sub-5",
    name: "Computer Science & Digital Learning",
    slug: "computer-science",
    icon: "PenTool",
    description: "Technology with purpose, digital literacy, logical thinking, and creative problem solving.",
    color: "from-sky-700 to-blue-900",
    topicCount: 20,
  },
  {
    id: "sub-6",
    name: "Urdu Language & Adab",
    slug: "urdu",
    icon: "BookOpen",
    description: "Huroof-e-Tahajji, vocabulary, creative writing, and Urdu expression.",
    color: "from-purple-800 to-indigo-950",
    topicCount: 25,
  },
];

const SEED_GRADES: GradeDTO[] = [
  { id: "g-0", name: "Play Group", slug: "play-group", levelNumber: 0 },
  { id: "g-1", name: "Nursery", slug: "nursery", levelNumber: 1 },
  { id: "g-2", name: "Prep", slug: "prep", levelNumber: 2 },
  { id: "g-3", name: "Grade 1", slug: "grade-1", levelNumber: 3 },
  { id: "g-4", name: "Grade 2", slug: "grade-2", levelNumber: 4 },
  { id: "g-5", name: "Grade 3", slug: "grade-3", levelNumber: 5 },
  { id: "g-6", name: "Grade 4", slug: "grade-4", levelNumber: 6 },
  { id: "g-7", name: "Grade 5", slug: "grade-5", levelNumber: 7 },
];

const SEED_TOPICS: TopicCategoryDTO[] = [
  {
    id: "top-1",
    title: "Numbers & Counting (Bookless Learning)",
    slug: "numbers-counting",
    description: "Visual counting, number bonds, and pattern recognition without physical textbook load.",
    resourceCount: 24,
    subjectSlug: "mathematics",
    subjectName: "Mathematics",
    gradeSlug: "play-group",
    gradeName: "Play Group",
  },
  {
    id: "top-2",
    title: "Mental Math & Problem Solving",
    slug: "mental-math-problem-solving",
    description: "Cognitive development through rapid mental arithmetic and inquiry-based word problems.",
    resourceCount: 30,
    subjectSlug: "mathematics",
    subjectName: "Mathematics",
    gradeSlug: "grade-1",
    gradeName: "Grade 1",
  },
  {
    id: "top-3",
    title: "Phonics & Early Reading",
    slug: "phonics-early-reading",
    description: "Consonant-vowel blends, sight words, and expressive reading aloud.",
    resourceCount: 28,
    subjectSlug: "english",
    subjectName: "English & Language",
    gradeSlug: "nursery",
    gradeName: "Nursery",
  },
  {
    id: "top-4",
    title: "Creative Writing & Public Speaking",
    slug: "creative-writing-public-speaking",
    description: "Expressing ideas clearly, essay structuring, and confident presentation skills.",
    resourceCount: 22,
    subjectSlug: "english",
    subjectName: "English & Language",
    gradeSlug: "grade-3",
    gradeName: "Grade 3",
  },
  {
    id: "top-5",
    title: "Stories of the Prophets & Moral Character",
    slug: "prophets-stories-character",
    description: "Learning responsibility, accountability, and compassion inspired by the Qur'an & Sunnah.",
    resourceCount: 25,
    subjectSlug: "islamiyat",
    subjectName: "Islamiyat & Iman",
    gradeSlug: "prep",
    gradeName: "Prep",
  },
  {
    id: "top-6",
    title: "Iman, Ilm & Ihsan in Everyday Life",
    slug: "iman-ilm-ihsan-everyday",
    description: "Connecting Islamic ethics, gratitude, and pursuit of excellence to real-world situations.",
    resourceCount: 19,
    subjectSlug: "islamiyat",
    subjectName: "Islamiyat & Iman",
    gradeSlug: "grade-2",
    gradeName: "Grade 2",
  },
  {
    id: "top-7",
    title: "Scientific Exploration & Living Things",
    slug: "scientific-exploration-living-things",
    description: "Investigating nature, plant life cycles, animal habitats, and environmental care.",
    resourceCount: 26,
    subjectSlug: "science",
    subjectName: "Science & Discovery",
    gradeSlug: "grade-2",
    gradeName: "Grade 2",
  },
  {
    id: "top-8",
    title: "Digital Literacy & Logic Building",
    slug: "digital-literacy-logic",
    description: "Technology with purpose: algorithmic thinking, digital safety, and creative projects.",
    resourceCount: 18,
    subjectSlug: "computer-science",
    subjectName: "Computer Science & Digital Learning",
    gradeSlug: "grade-3",
    gradeName: "Grade 3",
  },
  {
    id: "top-9",
    title: "Huroof-e-Tahajji & Urdu Expression",
    slug: "huroof-e-tahajji-expression",
    description: "Urdu alphabet recognition, vocabulary building, and conversational fluency.",
    resourceCount: 20,
    subjectSlug: "urdu",
    subjectName: "Urdu Language & Adab",
    gradeSlug: "prep",
    gradeName: "Prep",
  },
];

// Sample PDF resources for topic detail views
const SAMPLE_WORKSHEETS: Record<string, WorksheetItemDTO[]> = {
  default: [
    {
      id: "ws-101",
      title: "Practice Worksheet 1 — Primary Concepts",
      slug: "practice-worksheet-1",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      fileSize: "1.2 MB",
      pageCount: 2,
      difficulty: "Beginner",
      hasAnswerKey: true,
    },
    {
      id: "ws-102",
      title: "Practice Worksheet 2 — Advanced Exercises",
      slug: "practice-worksheet-2",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      fileSize: "1.8 MB",
      pageCount: 3,
      difficulty: "Intermediate",
      hasAnswerKey: true,
    },
    {
      id: "ws-103",
      title: "Teacher Guide & Comprehensive Answer Key",
      slug: "teacher-guide-answer-key",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      fileSize: "2.4 MB",
      pageCount: 4,
      difficulty: "Advanced",
      hasAnswerKey: true,
    },
  ],
};

export async function getSubjects(_req: Request, res: Response) {
  try {
    const dbSubjects = await prisma.subject.findMany({
      include: { _count: { select: { categories: true } } },
    });

    if (dbSubjects.length > 0) {
      const formatted: SubjectDTO[] = dbSubjects.map((s) => ({
        id: s.id,
        name: s.name,
        slug: s.slug,
        icon: s.icon,
        description: s.description,
        color: s.color,
        topicCount: s._count.categories,
      }));
      return res.json({ ok: true, data: formatted });
    }
  } catch {
    // Fallback
  }

  res.json({ ok: true, data: SEED_SUBJECTS });
}

export async function getGrades(_req: Request, res: Response) {
  try {
    const dbGrades = await prisma.grade.findMany({ orderBy: { levelNumber: "asc" } });

    if (dbGrades.length > 0) {
      const formatted: GradeDTO[] = dbGrades.map((g) => ({
        id: g.id,
        name: g.name,
        slug: g.slug,
        levelNumber: g.levelNumber,
      }));
      return res.json({ ok: true, data: formatted });
    }
  } catch {
    // Fallback
  }

  res.json({ ok: true, data: SEED_GRADES });
}

export async function getTopics(req: Request, res: Response) {
  const { q, subject, grade } = req.query as { q?: string; subject?: string; grade?: string };

  let results = SEED_TOPICS;

  if (subject && subject !== "all") {
    results = results.filter((t) => t.subjectSlug === subject);
  }

  if (grade && grade !== "all") {
    results = results.filter((t) => t.gradeSlug === grade);
  }

  if (q && q.trim().length > 0) {
    const query = q.trim().toLowerCase();
    results = results.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.subjectName.toLowerCase().includes(query)
    );
  }

  res.json({ ok: true, data: results, total: results.length });
}

export async function getTopicBySlug(req: Request, res: Response) {
  const { slug } = req.params;

  const topic = SEED_TOPICS.find((t) => t.slug === slug) || SEED_TOPICS[0];

  const detail: TopicDetailDTO = {
    ...topic,
    skills: ["Bookless Learning", "Critical Thinking", "Character Building", "Inquiry-Based Learning"],
    learningObjectives: [
      "Develop independent problem-solving and analytical reasoning.",
      "Apply core academic principles to real-world everyday situations.",
      "Strengthen foundational understanding inspired by Iman, Ilm, and Ihsan.",
    ],
    worksheets: SAMPLE_WORKSHEETS[slug] || SAMPLE_WORKSHEETS.default,
    relatedTopics: SEED_TOPICS.filter((t) => t.slug !== topic.slug).slice(0, 3),
  };

  res.json({ ok: true, data: detail });
}
