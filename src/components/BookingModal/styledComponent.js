import styled from 'styled-components';

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.55);
`;

export const ModalContent = styled.div`
  width: 100%;
  max-width: 450px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 25px;
  border-radius: 14px;
  background: #fff;
  color: #222;
  box-sizing: border-box;
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;

  h2 {
    margin: 0;
    font-size: 22px;
  }
`;

export const CloseButton = styled.button`
  border: none;
  background: transparent;
  color: #222;
  font-size: 28px;
  cursor: pointer;
`;

export const BookingForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;

  .error-message {
    color: #d93025;
    font-size: 14px;
  }

  .review-message {
    color: #16803c;
    font-size: 14px;
    line-height: 1.5;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: 14px;
    font-weight: 600;
  }
`;

export const FormInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-sizing: border-box;
  font-size: 15px;
  background: #fff;
  color: #222;

  &:focus {
    outline: none;
    border-color: #222;
  }
`;

export const GuestSelect = styled.select`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  color: #222;
  font-size: 15px;
`;

export const BookingSummary = styled.div`
  padding: 20px;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  background: #fff;

  h3 {
    margin: 0 0 18px;
    font-size: 19px;
    color: #222;
  }

  p {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin: 12px 0;
    font-size: 14px;
    color: #555;
  }

  strong {
    display: block;
    margin-top: 15px;
    font-size: 17px;
    color: #222;
  }

  hr {
    border: none;
    border-top: 1px solid #eee;
    margin: 15px 0;
  }

  .booking-status {
    display: inline-block;
    padding: 6px 12px;
    border-radius: 20px;
    background: #fff3cd;
    color: #856404;
    font-size: 13px;
    font-weight: 600;
  }

  .confirmation-message {
    margin-top: 18px;
    padding: 12px;
    border-radius: 8px;
    background: #f7f7f7;
    color: #555;
    line-height: 1.5;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  background: #ff385c;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover:not(:disabled) {
    background: #e31c5f;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;
