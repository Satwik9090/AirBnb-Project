import styled from 'styled-components';

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  z-index: 1000;
  overflow-y: auto;

  @media (max-width: 480px) {
    padding: 8px;
    align-items: center;
  }
`;

export const ModalContent = styled.div`
  background: #fff;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 30px;
  border-radius: 14px;
  box-sizing: border-box;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);

  @media (max-width: 1200px) {
    max-width: 500px;
  }

  @media (max-width: 768px) {
    max-width: 480px;
    padding: 25px;
  }

  @media (max-width: 480px) {
    max-width: 100%;
    max-height: 94vh;
    padding: 20px 16px;
    border-radius: 12px;
  }

  @media (max-width: 320px) {
    padding: 16px 12px;
  }

  @media (min-width: 1600px) {
    max-width: 580px;
    padding: 35px;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 25px;

  h2 {
    font-size: 22px;
    color: #222;
    margin: 0 0 8px;
  }

  p {
    font-size: 13px;
    color: #888;
    margin: 0;
    line-height: 1.5;
  }

  @media (max-width: 768px) {
    margin-bottom: 22px;

    h2 {
      font-size: 20px;
    }
  }

  @media (max-width: 480px) {
    margin-bottom: 20px;

    h2 {
      font-size: 18px;
    }

    p {
      font-size: 12px;
    }
  }

  @media (min-width: 1600px) {
    h2 {
      font-size: 24px;
    }

    p {
      font-size: 14px;
    }
  }
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  color: #777;
  font-size: 28px;
  cursor: pointer;
  line-height: 1;
  flex-shrink: 0;

  &:hover {
    color: #ff385c;
  }

  @media (max-width: 480px) {
    font-size: 25px;
  }
`;

export const ListingForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 17px;

  .form-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
  }

  .error-message {
    color: #d93025;
    font-size: 13px;
    margin: 0;
  }

  @media (max-width: 768px) {
    gap: 15px;

    .form-row {
      gap: 12px;
    }
  }

  @media (max-width: 480px) {
    gap: 14px;

    .form-row {
      grid-template-columns: 1fr;
      gap: 14px;
    }
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;

  label {
    font-size: 13px;
    font-weight: 600;
    color: #444;
  }

  @media (max-width: 480px) {
    gap: 6px;

    label {
      font-size: 12px;
    }
  }

  @media (min-width: 1600px) {
    label {
      font-size: 14px;
    }
  }
`;

export const FormInput = styled.input`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border 0.2s;

  &:focus {
    border-color: #ff385c;
  }

  &::placeholder {
    color: #aaa;
  }

  @media (max-width: 480px) {
    padding: 11px;
    font-size: 13px;
  }

  @media (max-width: 320px) {
    padding: 10px;
    font-size: 12px;
  }

  @media (min-width: 1600px) {
    padding: 14px;
    font-size: 15px;
  }
`;

export const FormTextarea = styled.textarea`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  min-height: 100px;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  resize: vertical;
  outline: none;
  font-family: inherit;

  &:focus {
    border-color: #ff385c;
  }

  &::placeholder {
    color: #aaa;
  }

  @media (max-width: 480px) {
    min-height: 85px;
    padding: 11px;
    font-size: 13px;
  }

  @media (min-width: 1600px) {
    min-height: 120px;
    padding: 14px;
    font-size: 15px;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 14px;
  background: #ff385c;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 5px;

  &:hover {
    background: #e31c5f;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    padding: 13px;
    font-size: 14px;
  }

  @media (min-width: 1600px) {
    padding: 16px;
    font-size: 16px;
  }
`;
