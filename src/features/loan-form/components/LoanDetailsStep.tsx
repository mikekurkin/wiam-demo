import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import { RangeInput } from '../../../shared/ui/RangeInput';

export const LoanDetailsStep = () => {
  const {
    register,
    // formState: { errors },
  } = useFormContext();

  return (
    <Form>
      <RangeInput id='loanSum' label='Сумма' step='100' min='200' max='1000' {...register('loan.sum')} />
      <RangeInput id='loanPeriod' label='Срок' step='1' min='10' max='30' {...register('loan.period')} />
    </Form>
  );
};
