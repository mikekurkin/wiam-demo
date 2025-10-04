import { Form } from 'react-bootstrap';
import { RangeInput } from '../../../shared/ui/RangeInput';

export const LoanDetailsStep = () => {
  return (
    <Form>
      <RangeInput id='loanSum' label='Сумма' step='100' min='200' max='1000' />
      <RangeInput id='loanPeriod' label='Срок' step='1' min='10' max='30' />
    </Form>
  );
};
