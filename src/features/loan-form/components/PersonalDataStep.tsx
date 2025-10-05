import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import { SelectInput } from '../../../shared/ui/SelectInput';
import { TextInput } from '../../../shared/ui/TextInput';
import type { LoanFormData } from '../schemas/FormDataSchema';

export const PersonalDataStep = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<LoanFormData>();

  return (
    <Form>
      <TextInput
        label='Телефон'
        placeholder='0XXX XXX XXX'
        inputMode='numeric'
        type='tel'
        {...register('personal.phoneNumber')}
        error={errors.personal?.phoneNumber}
        onInput={e => {
          e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
        }}
      />
      <TextInput label='Имя' {...register('personal.firstName')} error={errors.personal?.firstName} />
      <TextInput label='Фамилия' {...register('personal.lastName')} error={errors.personal?.lastName} />
      <SelectInput label='Пол' {...register('personal.gender')} error={errors.personal?.gender}>
        <option value='m'>Мужской</option>
        <option value='f'>Женский</option>
      </SelectInput>
    </Form>
  );
};
