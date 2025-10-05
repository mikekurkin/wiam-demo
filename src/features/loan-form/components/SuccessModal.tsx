import { Modal } from 'react-bootstrap';
import type { LoanFormData } from '../schemas/FormDataSchema';

type SuccessModalProps = {
  data: LoanFormData;
  show: boolean;
  handleClose: () => void;
};

export const SuccessModal = ({
  data: {
    personal: { firstName, lastName },
    loan: { sum, period },
  },
  show,
  handleClose,
}: SuccessModalProps) => {
  return (
    <Modal show={show} onHide={handleClose} backdrop='static'>
      <Modal.Header closeButton>
        <Modal.Title>Успех!</Modal.Title>
      </Modal.Header>
      <Modal.Body>{`Поздравляем, ${lastName} ${firstName}. Вам одобрена сумма $\u202f${sum.toLocaleString()} на ${period} дней.`}</Modal.Body>
    </Modal>
  );
};
