import { z } from 'zod';

export const JobsResponseSchema = z.array(z.string());

export type JobsResponse = z.infer<typeof JobsResponseSchema>;
