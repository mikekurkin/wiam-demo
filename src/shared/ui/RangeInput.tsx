import { useState } from 'react';
import { Col, Form, Row } from 'react-bootstrap';

interface RangeInputProps extends React.ComponentProps<typeof Form.Range> {
  id?: string;
  label?: string;
  valueFormatter?: (value: number) => string;
}

export const RangeInput = ({ id, label, defaultValue, min, valueFormatter = String, ...rest }: RangeInputProps) => {
  const [value, setValue] = useState(defaultValue ? Number(defaultValue) : Number(min));

  return (
    <Form.Group className='mb-3' controlId={id}>
      <Row className='d-flex flex-row justify-content-between align-items-center mb-1'>
        <Col>{label && <Form.Label className='mb-0'>{label}</Form.Label>}</Col>
        <Col xs='auto'>
          <Form.Text>{valueFormatter(value)}</Form.Text>
        </Col>
      </Row>
      <Form.Range value={value} onChange={e => setValue(Number(e.target.value))} min={min} {...rest} />
    </Form.Group>
  );
};
