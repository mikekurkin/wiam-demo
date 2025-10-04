import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import { SelectInput } from '../../../shared/ui/SelectInput';
import { TextInput } from '../../../shared/ui/TextInput';

export const PersonalDataStep = () => {
  const {
    register,
    // formState: { errors },
  } = useFormContext();

  return (
    <Form>
      <TextInput
        label='Телефон'
        id='phoneNumber'
        placeholder='0XXX XXX XXX'
        type='tel'
        {...register('personal.phoneNumber')}
      />
      <TextInput label='Имя' id='firstName' {...register('personal.firstName')} />
      <TextInput label='Фамилия' id='lastName' {...register('personal.lastName')} />
      <SelectInput label='Пол' id='gender' {...register('personal.gender')}>
        <option value='m'>Мужской</option>
        <option value='f'>Женский</option>
      </SelectInput>
    </Form>
  );
};
