import { Navigate, Route, Routes } from 'react-router';
import { JobDetailsStep } from '../features/loan-form/components/JobDetailsStep';
import { LoanDetailsStep } from '../features/loan-form/components/LoanDetailsStep';
import { PersonalDataStep } from '../features/loan-form/components/PersonalDataStep';
import { FormPage } from '../pages/FormPage';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route index element={<Navigate to='form' replace />} />
      <Route path='form/' element={<FormPage />}>
        <Route index element={<Navigate to='personal' replace />} />
        <Route path='personal' element={<PersonalDataStep />} />
        <Route path='job' element={<JobDetailsStep />} />
        <Route path='loan' element={<LoanDetailsStep />} />
      </Route>
    </Routes>
  );
};
