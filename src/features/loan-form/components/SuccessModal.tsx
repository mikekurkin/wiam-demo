import { Modal } from 'react-bootstrap';

type SuccessModalProps = {
  data: any;
  show: boolean;
  handleClose: () => void;
};

export const SuccessModal = ({ data, show, handleClose }: SuccessModalProps) => {
  return (
    <Modal show={show} onHide={handleClose} backdrop='static'>
      <Modal.Header closeButton>
        <Modal.Title>Успех!</Modal.Title>
      </Modal.Header>
      <Modal.Body>{`Поздравляем, ${data?.personal?.lastName} ${
        data?.personal?.firstName
      }. Вам одобрена сумма $\u202f${data?.loan?.sum?.toLocaleString()} на ${data?.loan?.period} дней.`}</Modal.Body>
    </Modal>
  );
};
