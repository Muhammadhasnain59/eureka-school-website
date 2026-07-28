import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(120),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().max(150).optional(),
  message: z.string().min(5, "Message is too short").max(2000),
  website: z.string().max(0).optional(), // honeypot
  turnstileToken: z.string().min(1, "Please complete the verification"),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactFormValues = ContactInput;
