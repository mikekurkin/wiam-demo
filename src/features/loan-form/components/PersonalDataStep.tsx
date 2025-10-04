import { Form } from 'react-bootstrap';
import { SelectInput } from '../../../shared/ui/SelectInput';
import { TextInput } from '../../../shared/ui/TextInput';

export const PersonalDataStep = () => {
  return (
    <Form>
      <TextInput label='Телефон' id='phoneNumber' type='tel' />
      <TextInput label='Имя' id='firstName' />
      <TextInput label='Фамилия' id='lastName' />
      <SelectInput label='Пол' id='gender'>
        <option value='m'>Мужской</option>
        <option value='f'>Женский</option>
      </SelectInput>
    </Form>
  );
};
