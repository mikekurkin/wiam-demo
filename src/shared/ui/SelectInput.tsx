import { FloatingLabel, Form } from 'react-bootstrap';

interface SelectInputProps extends React.ComponentProps<typeof Form.Select> {
  id?: string;
  label?: string;
}

export const SelectInput = ({ id, label, ...rest }: SelectInputProps) => {
  return (
    <FloatingLabel className='mb-3' controlId={id} label={label}>
      <Form.Select {...rest} />
    </FloatingLabel>
  );
};
