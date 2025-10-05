import { JobDetailsStep } from './components/JobDetailsStep';
import { LoanDetailsStep } from './components/LoanDetailsStep';
import { PersonalDataStep } from './components/PersonalDataStep';
import type { StepsList } from './schemas/FormDataSchema';

export const steps: StepsList = [
  { path: 'personal', Element: PersonalDataStep },
  { path: 'job', Element: JobDetailsStep },
  { path: 'loan', Element: LoanDetailsStep },
];
