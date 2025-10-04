import { Form } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import { SelectInput } from '../../../shared/ui/SelectInput';
import { TextInput } from '../../../shared/ui/TextInput';

interface PersonalDataForm {
  personal: {
    phoneNumber: string;
    firstName: string;
    lastName: string;
    gender: string;
  };
}

export const PersonalDataStep = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<PersonalDataForm>();

  return (
    <Form>
      <TextInput
        label='Телефон'
        id='phoneNumber'
        placeholder='0XXX XXX XXX'
        inputMode='numeric'
        type='tel'
        {...register('personal.phoneNumber', {
          required: 'Поле обязательно для заполнения',
          pattern: { value: /0\d{9}/, message: 'Формат 0XXX XXX XXX' },
        })}
        error={errors.personal?.phoneNumber}
        onInput={e => {
          e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
        }}
      />
      <TextInput
        label='Имя'
        id='firstName'
        {...register('personal.firstName', { required: 'Поле обязательно для заполнения' })}
        error={errors.personal?.firstName}
      />
      <TextInput
        label='Фамилия'
        id='lastName'
        {...register('personal.lastName', { required: 'Поле обязательно для заполнения' })}
        error={errors.personal?.lastName}
      />
      <SelectInput
        label='Пол'
        id='gender'
        {...register('personal.gender', { required: 'Поле обязательно для заполнения' })}
        error={errors.personal?.gender}
      >
        <option value='m'>Мужской</option>
        <option value='f'>Женский</option>
      </SelectInput>
    </Form>
  );
};
