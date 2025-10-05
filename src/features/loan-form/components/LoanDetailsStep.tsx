import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import { RangeInput } from '../../../shared/ui/RangeInput';
import { type LoanFormData } from '../schemas/FormDataSchema';

export const LoanDetailsStep = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<LoanFormData>();

  return (
    <Form noValidate>
      <RangeInput
        label='Сумма'
        step='100'
        min='200'
        max='1000'
        valueFormatter={n => `$\u202f${n.toLocaleString()}`}
        {...register('loan.sum')}
        error={errors.loan?.sum}
      />
      <RangeInput
        label='Срок'
        step='1'
        min='10'
        max='30'
        valueFormatter={n => `${n.toLocaleString()} дней`}
        {...register('loan.period')}
        error={errors.loan?.period}
      />
    </Form>
  );
};
