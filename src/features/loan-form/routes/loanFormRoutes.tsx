import { Navigate, Route } from 'react-router';
import { steps } from '../steps';

export const loanFormRoutes = () => {
  return (
    <>
      <Route index element={<Navigate to={steps.at(0)?.path ?? '/'} replace />} />
      {steps.map(step => (
        <Route path={step.path} element={<step.Element />} />
      ))}
    </>
  );
};
