import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Col, Form, Row } from 'react-bootstrap';
import type { FieldError } from 'react-hook-form';

interface RangeInputProps extends React.ComponentProps<typeof Form.Range> {
  id?: string;
  label?: string;
  error?: FieldError;
  valueFormatter?: (value: number) => string;
}

export const RangeInput = ({
  id,
  label,
  error,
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
      <Form.Range
        className={error ? 'is-invalid' : ''}
        defaultValue={displayValue}
        min={min}
        onInput={updateDisplayValue}
        {...rest}
        ref={internalRef}
      />
      {error && <Form.Control.Feedback type='invalid'>{error.message?.toString()}</Form.Control.Feedback>}
    </Form.Group>
  );
};
