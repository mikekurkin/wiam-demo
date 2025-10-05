import React from 'react';
import { z } from 'zod';
import { JobDetailsSchema } from './JobDetailsSchema';
import { LoanDetailsSchema } from './LoanDetailsSchema';
import { PersonalDataSchema } from './PersonalDataSchema';

export const LoanFormDataSchema = z.object({
  personal: PersonalDataSchema,
  job: JobDetailsSchema,
  loan: LoanDetailsSchema,
});

export type LoanFormData = z.infer<typeof LoanFormDataSchema>;

export type StepsList = { path: keyof LoanFormData; Element: () => React.ReactElement }[];
