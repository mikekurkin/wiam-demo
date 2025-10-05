import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Button, Card, CardBody, CardFooter, CardTitle, Col, Container, Row } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { SuccessModal } from './components/SuccessModal';
import { LoanFormDataSchema, type LoanFormData } from './schemas/FormDataSchema';
import { steps } from './steps';

export type OutletContextType = { externalJobsList: string[]; jobListIsLoading: boolean };

export const LoanForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeStepIdx = steps.findIndex(step => location.pathname.endsWith(step.path));

  const [externalJobsList, setExternalJobsList] = useState<string[]>([]);
  const [jobListIsLoading, setJobListIsLoading] = useState(false);

  const [sentData, setSentData] = useState<LoanFormData | undefined>();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setJobListIsLoading(true);
    fetch('https://dummyjson.com/products/category-list')
      .then(res => res.json()) //todo: validate with zod
      .then(setExternalJobsList)
      .then(() => setJobListIsLoading(false));
  }, []);

  const methods = useForm({
    resolver: zodResolver(LoanFormDataSchema),
  });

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

  const handleSubmit = (data: LoanFormData) => {
    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: `${data?.personal?.firstName} ${data?.personal?.lastName}` }),
    })
      .then(res => res.json())
      .then(() => {
        console.log(`Sent:`, data);
        setSentData(data);
        setShowModal(true);
      });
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
                  {activeStepIdx < steps.length - 1 ? 'Далее' : 'Отправить'}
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
