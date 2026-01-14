'use client';

import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Modal = styled.div`
  background: white;
  width: 90%;
  max-width: 500px;
  border-radius: 16px;
  padding: 24px;
`;

const Close = styled.button`
  border: none;
  background: none;
  font-size: 18px;
  cursor: pointer;
  float: right;
`;

interface Props {
  title: string;
  explain30: string;
  interview: string;
  onClose: () => void;
}

export default function InterviewModal({
  title,
  explain30,
  interview,
  onClose
}: Props) {
  return (
    <Overlay onClick={onClose}>
      <Modal onClick={e => e.stopPropagation()}>
        <Close onClick={onClose}>✖</Close>

        <h2>{title} – Interview Q&A</h2>

        <h4>Explain in 30 seconds</h4>
        <p>{explain30}</p>

        <h4>Interview Answer</h4>
        <p>{interview}</p>
      </Modal>
    </Overlay>
  );
}
