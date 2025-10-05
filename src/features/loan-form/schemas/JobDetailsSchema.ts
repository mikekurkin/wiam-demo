import { z } from 'zod';

export const JobDetailsSchema = z.object({
  jobPlace: z.string().nonempty(),
  address: z.string().nonempty(),
});

export type JobDetails = z.infer<typeof JobDetailsSchema>;
