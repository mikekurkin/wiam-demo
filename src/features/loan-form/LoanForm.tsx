import { Button, Card, CardBody, CardFooter, CardTitle, Col, Container, Row } from 'react-bootstrap';
import { Outlet, useNavigate } from 'react-router';

export const LoanForm = () => {
  const navigate = useNavigate();

  return (
    <Container style={{ width: '24rem', height: '28rem' }} fluid>
      <Card>
        <CardTitle className='m-4 mb-1'>Loan Form</CardTitle>
        <CardBody>
          <Outlet />
        </CardBody>
        <CardFooter>
          <Row className='d-flex flex-row justify-content-between align-items-center mb-1'>
            <Col xs='auto'>
              <Button variant='secondary' onClick={() => navigate('/form/personal')}>
                Назад
              </Button>
            </Col>
            <Col xs='auto'>
              <Button variant='primary' onClick={() => navigate('/form/loan')}>
                Далее
              </Button>
            </Col>
          </Row>
        </CardFooter>
      </Card>
    </Container>
  );
};
