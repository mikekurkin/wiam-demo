import { z } from 'zod';

export const LoanResponseSchema = z.object({
  id: z.number(),
});

export type LoanResponse = z.infer<typeof LoanResponseSchema>;
