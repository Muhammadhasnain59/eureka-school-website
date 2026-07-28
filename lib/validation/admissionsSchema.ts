import { z } from "zod";

// Mirrors eureka-school-api's src/validation/admissionsSchema.ts exactly.
// Keeping both in sync means the frontend gives instant UX feedback while
// the backend still re-validates everything itself (never trust the client).
export const admissionsSchema = z.object({
  childName: z.string().min(2, "Child's name is required").max(120),
  parentName: z.string().min(2, "Parent/guardian name is required").max(120),
  phone: z.string().min(7, "Enter a valid phone number").max(30),
  email: z.string().email("Enter a valid email address"),
  program: z.enum(["Play Group", "Nursery", "Prep", "Primary"], {
    errorMap: () => ({ message: "Select a program" }),
  }),
  message: z.string().max(2000).optional(),
  website: z.string().max(0).optional(), // honeypot — must stay empty, kept hidden in the UI
  turnstileToken: z.string().min(1, "Please complete the verification"),
});

export type AdmissionsFormValues = z.infer<typeof admissionsSchema>;
