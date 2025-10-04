import { FloatingLabel, Form } from 'react-bootstrap';
import type { FieldError } from 'react-hook-form';

interface TextInputProps extends React.ComponentProps<typeof Form.Control> {
  id?: string;
  label?: string;
  error?: FieldError;
}

export const TextInput = ({ id, label, type = 'text', placeholder = '', error, ...rest }: TextInputProps) => {
  return (
    <FloatingLabel className='mb-4' controlId={id} label={label}>
      <Form.Control type={type} placeholder={placeholder} size='lg' isInvalid={!!error} {...rest} />
      {error && (
        <Form.Control.Feedback tooltip type='invalid'>
          {error.message?.toString()}
        </Form.Control.Feedback>
      )}
    </FloatingLabel>
  );
};
