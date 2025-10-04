import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import { RangeInput } from '../../../shared/ui/RangeInput';

interface LoanDetailsForm {
  loan: {
    sum: number;
    period: number;
  };
}

export const LoanDetailsStep = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<LoanDetailsForm>();

  return (
    <Form noValidate>
      <RangeInput
        id='loanSum'
        label='Сумма'
        step='100'
        min='200'
        max='1000'
        valueFormatter={n => `$\u202f${n.toLocaleString()}`}
        {...register('loan.sum', {
          required: 'Поле обязательно для заполнения',
          min: { value: 200, message: 'Не должно быть меньше 200' },
          max: { value: 1000, message: 'Не должно быть больше 1000' },
        })}
        error={errors.loan?.sum}
      />
      <RangeInput
        id='loanPeriod'
        label='Срок'
        step='1'
        min='10'
        max='30'
        valueFormatter={n => `${n.toLocaleString()} дней`}
        {...register('loan.period', {
          required: 'Поле обязательно для заполнения',
          min: { value: 10, message: 'Не должно быть меньше 10' },
          max: { value: 30, message: 'Не должно быть больше 30' },
        })}
        error={errors.loan?.period}
      />
    </Form>
  );
};
