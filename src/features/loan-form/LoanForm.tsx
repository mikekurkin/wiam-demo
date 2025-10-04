// import { useCallback, useState } from 'react';
import { useEffect, useState } from 'react';
import { Button, Card, CardBody, CardFooter, CardTitle, Col, Container, Row } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { SuccessModal } from './components/SuccessModal';
import { steps } from './steps';

export type OutletContextType = { externalJobsList: string[]; jobListIsLoading: boolean };

export const LoanForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeStepIdx = steps.findIndex(step => location.pathname.endsWith(step.path));

  const [externalJobsList, setExternalJobsList] = useState<string[]>([]);
  const [jobListIsLoading, setJobListIsLoading] = useState(false);

  const [sentData, setSentData] = useState({});
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setJobListIsLoading(true);
    fetch('https://dummyjson.com/products/category-list')
      .then(res => res.json()) //todo: validate with zod
      .then(setExternalJobsList)
      .then(() => setJobListIsLoading(false));
  }, []);

  const methods = useForm({
    mode: 'onBlur',
  });

  const handleStepChange = (newStepIdx: number) => {
    if (newStepIdx === steps.length) handleSubmit(methods.getValues());
    const newStep = steps.at(newStepIdx);
    if (newStep === undefined) return;
    navigate(newStep.path);
  };

  const handlePrevStep = () => handleStepChange(activeStepIdx - 1);
  const handleNextStep = async () => {
    const isValid = await methods.trigger();
    if (!isValid) return;

    handleStepChange(activeStepIdx + 1);
  };

  const handleSubmit = data => {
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
      <SuccessModal data={sentData} show={showModal} handleClose={() => setShowModal(false)} />
    </Container>
  );
};
