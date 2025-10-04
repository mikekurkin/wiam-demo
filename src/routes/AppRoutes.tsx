import { Navigate, Route, Routes } from 'react-router';
import { loanFormRoutes } from '../features/loan-form/routes/LoanFormRoutes';
import { FormPage } from '../pages/FormPage';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route index element={<Navigate to='form' replace />} />
      <Route path='form/' element={<FormPage />}>
        {loanFormRoutes()}
      </Route>
    </Routes>
  );
};
