import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Col, Form, Row } from 'react-bootstrap';

interface RangeInputProps extends React.ComponentProps<typeof Form.Range> {
  id?: string;
  label?: string;
  valueFormatter?: (value: number) => string;
}

export const RangeInput = ({
  id,
  label,
  defaultValue,
  value,
  min,
  ref = null,
  valueFormatter = String,
  ...rest
}: RangeInputProps) => {
  const internalRef = useRef<HTMLInputElement>(null);
  const [displayValue, setDisplayValue] = useState(Number(value ? value : defaultValue ? defaultValue : min));

  useImperativeHandle(ref, () => internalRef.current as HTMLInputElement);

  const updateDisplayValue = () => {
    if (internalRef.current) {
      setDisplayValue(Number(internalRef.current.value));
    }
  };

  useEffect(updateDisplayValue, []);

  return (
    <Form.Group className='mb-3' controlId={id}>
      <Row className='d-flex flex-row justify-content-between align-items-center mb-1'>
        <Col>{label && <Form.Label className='mb-0'>{label}</Form.Label>}</Col>
        <Col xs='auto'>
          <Form.Text>{valueFormatter(displayValue)}</Form.Text>
        </Col>
      </Row>
      <Form.Range defaultValue={displayValue} min={min} onInput={updateDisplayValue} {...rest} ref={internalRef} />
    </Form.Group>
  );
};
