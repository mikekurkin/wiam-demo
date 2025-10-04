import { JobDetailsStep } from './components/JobDetailsStep';
import { LoanDetailsStep } from './components/LoanDetailsStep';
import { PersonalDataStep } from './components/PersonalDataStep';

export const steps = [
  { path: 'personal', Element: PersonalDataStep },
  { path: 'job', Element: JobDetailsStep },
  { path: 'loan', Element: LoanDetailsStep },
];
