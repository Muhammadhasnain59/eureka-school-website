import { z } from "zod";

export const catalogQuerySchema = z.object({
  q: z.string().optional(),
  subject: z.string().optional(),
  grade: z.string().optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
});

export type CatalogQuery = z.infer<typeof catalogQuerySchema>;

export interface SubjectDTO {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  color: string;
  topicCount: number;
}

export interface GradeDTO {
  id: string;
  name: string;
  slug: string;
  levelNumber: number;
}

export interface WorksheetItemDTO {
  id: string;
  title: string;
  slug: string;
  pdfUrl: string;
  fileSize: string;
  pageCount: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  hasAnswerKey: boolean;
}

export interface TopicCategoryDTO {
  id: string;
  title: string;
  slug: string;
  description: string;
  resourceCount: number;
  subjectSlug: string;
  subjectName: string;
  gradeSlug?: string | null;
  gradeName?: string | null;
}

export interface TopicDetailDTO extends TopicCategoryDTO {
  skills: string[];
  learningObjectives: string[];
  worksheets: WorksheetItemDTO[];
  relatedTopics: TopicCategoryDTO[];
}
