// import { useCallback, useState } from 'react';
import { useEffect, useState } from 'react';
import { Button, Card, CardBody, CardFooter, CardTitle, Col, Container, Row } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { steps } from './steps';

export type OutletContextType = { externalJobsList: string[]; jobListIsLoading: boolean };

export const LoanForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeStepIdx = steps.findIndex(step => location.pathname.endsWith(step.path));

  const [externalJobsList, setExternalJobsList] = useState<string[]>([]);
  const [jobListIsLoading, setJobListIsLoading] = useState(false);

  useEffect(() => {
    setJobListIsLoading(true);
    fetch('https://dummyjson.com/products/category-list')
      .then(res => res.json()) //todo: validate with zod
      .then(setExternalJobsList)
      .then(() => setJobListIsLoading(false));
  }, []);

  const handleStepChange = (newStepIdx: number) => {
    const newStep = steps.at(newStepIdx);
    if (newStep === undefined) return;
    // console.log(methods.getValues());
    navigate(newStep.path);
  };

  const handlePrevStep = () => handleStepChange(activeStepIdx - 1);
  const handleNextStep = () => handleStepChange(activeStepIdx + 1);

  const methods = useForm({
    mode: 'onBlur',
  });

  return (
    <Container fluid>
      <Card style={{ width: '24rem', height: '28rem' }}>
        <FormProvider {...methods}>
          <CardTitle className='m-4 mb-1'>Loan Form</CardTitle>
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
    </Container>
  );
};
