import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
const valid = { name: 'Ana Lima', email: 'ana@company.com', company: 'Acme', process: 'Copying orders between tools', consent: true, language: 'en', website: '' };
describe('contact form rules', () => {
  it('accepts a complete inquiry', () => expect(contactSchema.safeParse(valid).success).toBe(true));
  it('requires privacy consent', () => expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it('rejects an invalid email', () => expect(contactSchema.safeParse({ ...valid, email: 'nope' }).success).toBe(false));
  it('rejects the filled bot trap', () => expect(contactSchema.safeParse({ ...valid, website: 'x' }).success).toBe(false));
});
