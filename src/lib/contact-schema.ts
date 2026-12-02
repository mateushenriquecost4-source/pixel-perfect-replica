import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  company: z.string().trim().min(2).max(150),
  process: z.string().trim().min(10).max(2000),
  consent: z.boolean().refine(value => value === true),
  language: z.enum(['en', 'pt']),
  website: z.string().max(0),
});
export type ContactInput = z.infer<typeof contactSchema>;
