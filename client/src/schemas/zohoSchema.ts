import { z } from 'zod';

export const zohoFormSchema = z.object({
  account_name: z.string().min(2, 'Company name is too short'),
  website: z.string().url('Invalid URL format'),
  phone: z.string().min(7, 'Phone number is too short').max(20, 'Phone number is too long'),
  deal_name: z.string().min(2, 'Deal name is too short'),
  deal_stage: z.enum(['Qualification', 'Needs Analysis', 'Proposal/Price Quote', 'Closed Won'], {
    message: 'Please select a valid pipeline stage',
  }),
});

export type ZohoFormData = z.infer<typeof zohoFormSchema>;
