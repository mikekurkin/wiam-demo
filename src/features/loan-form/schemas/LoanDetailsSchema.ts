import { z } from 'zod';

export const LoanDetailsSchema = z.object({
  sum: z.preprocess(Number, z.number().min(200).max(1000).multipleOf(100)),
  period: z.preprocess(Number, z.number().min(10).max(30).multipleOf(1)),
});

export type LoanDetails = z.infer<typeof LoanDetailsSchema>;
