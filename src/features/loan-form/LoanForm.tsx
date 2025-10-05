import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Button, Card, CardBody, CardFooter, CardTitle, Col, Container, Row } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { fetchJobsList } from './api/jobs';
import { submitLoanForm } from './api/submitForm';
import { SuccessModal } from './components/SuccessModal';
import { LoanFormDataSchema, type LoanFormData } from './schemas/FormDataSchema';
import { steps } from './steps';

// This project uses:
// `react-hook-form` - for minimal‑boilerplate form state management
// `zod` - for type-safe schema validation
// `@hookform/resolvers/zod` - to connect `react-hook-form` with `zod` for form fields validation

export type OutletContextType = { externalJobsList: string[]; jobListIsLoading: boolean };

export const LoanForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeStepIdx = steps.findIndex(step => location.pathname.endsWith(step.path));

  const [externalJobsList, setExternalJobsList] = useState<string[]>([]);
  const [jobListIsLoading, setJobListIsLoading] = useState(false);

  const [sentData, setSentData] = useState<LoanFormData | undefined>();
  const [showModal, setShowModal] = useState(false);

  const methods = useForm({
    resolver: zodResolver(LoanFormDataSchema),
  });

  useEffect(() => {
    setJobListIsLoading(true);
    fetchJobsList()
      .then(setExternalJobsList)
      .catch(err => console.error('Error while fetching jobs list:', err))
      .finally(() => setJobListIsLoading(false));
  }, []);

  const handleSubmit = (data: LoanFormData) => {
    submitLoanForm(data)
      .then(() => {
        setSentData(data);
        setShowModal(true);
      })
      .catch(err => console.error('Error while submitting loan form:', err));
  };

  const handlePrevStep = () => {
    const newStep = steps.at(activeStepIdx - 1);
    if (newStep) navigate(newStep.path);
  };

  const handleNextStep = async () => {
    const newStepIdx = activeStepIdx + 1;

    if (newStepIdx === steps.length) {
      // On last step, validate entire form
      // If for some reason there are errors on previous steps,
      // navigate to step with error
      await methods.trigger();
      const invalidSteps = Object.keys(methods.formState.errors) as (keyof typeof methods.formState.errors)[];
      if (invalidSteps.length > 0) navigate(invalidSteps[0]);
      else handleSubmit(methods.getValues());
      return;
    }

    const isValid = await methods.trigger(steps.at(activeStepIdx)?.path);
    if (!isValid) return;

    const newStep = steps.at(newStepIdx);
    if (newStep === undefined) return;
    navigate(newStep.path);
  };

  return (
    <Container fluid>
      <Card style={{ width: '24rem', height: '30rem' }}>
        <FormProvider {...methods}>
          <CardTitle className='m-4 mb-1'>Заявка на получение займа</CardTitle>
          <CardBody>
            <Outlet context={{ externalJobsList, jobListIsLoading } satisfies OutletContextType} />
          </CardBody>
          <CardFooter>
            <Row className='d-flex flex-row justify-content-between align-items-center mb-1'>
              <Col xs='auto'>
                {activeStepIdx > 0 && (
                  <Button variant='secondary' onClick={handlePrevStep}>
                    Назад
                  </Button>
                )}
              </Col>
              <Col xs='auto'>
                <Button variant='primary' onClick={handleNextStep}>
                  {activeStepIdx < steps.length - 1 ? 'Далее' : 'Подать заявку'}
                </Button>
              </Col>
            </Row>
          </CardFooter>
        </FormProvider>
      </Card>
      {sentData && <SuccessModal data={sentData} show={showModal} handleClose={() => setShowModal(false)} />}
    </Container>
  );
};
