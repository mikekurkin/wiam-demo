import { FloatingLabel, Form } from 'react-bootstrap';
import type { FieldError } from 'react-hook-form';

interface SelectInputProps extends React.ComponentProps<typeof Form.Select> {
  id?: string;
  label?: string;
  error?: FieldError;
}

export const SelectInput = ({ id, label, error, ...rest }: SelectInputProps) => {
  return (
    <FloatingLabel className='mb-3' controlId={id} label={label}>
      <Form.Select isInvalid={!!error} {...rest} />
      {error && (
        <Form.Control.Feedback tooltip type='invalid'>
          {error.message?.toString()}
        </Form.Control.Feedback>
      )}
    </FloatingLabel>
  );
};
