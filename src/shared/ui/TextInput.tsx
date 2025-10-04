import { FloatingLabel, Form } from 'react-bootstrap';

interface TextInputProps extends React.ComponentProps<typeof Form.Control> {
  id?: string;
  label?: string;
}

export const TextInput = ({ id, label, type = 'text', placeholder = '', ...rest }: TextInputProps) => {
  return (
    <FloatingLabel className='mb-3' controlId={id} label={label}>
      <Form.Control type={type} placeholder={placeholder} size='lg' {...rest} />
    </FloatingLabel>
  );
};
