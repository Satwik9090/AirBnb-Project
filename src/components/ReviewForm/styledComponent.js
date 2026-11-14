import styled from 'styled-components';

export const ReviewFormContainer = styled.form`
  width: 100%;
  max-width: 650px;
  box-sizing: border-box;
  margin-top: 35px;
  padding: 28px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 12px;

  @media (max-width: 768px) {
    padding: 22px;
    margin-top: 28px;
  }

  @media (max-width: 480px) {
    padding: 17px;
    margin-top: 22px;
    border-radius: 10px;
  }
`;

export const FormHeading = styled.h2`
  margin: 0 0 22px;
  color: #222;
  font-size: 22px;
  font-weight: 600;

  @media (max-width: 480px) {
    font-size: 19px;
    margin-bottom: 18px;
  }
`;

export const FormLabel = styled.label`
  display: block;
  margin: 18px 0 8px;
  color: #333;
  font-size: 14px;
  font-weight: 600;
`;

export const BookingSelect = styled.select`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 12px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  background: #fff;
  color: #333;
  font-size: 14px;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus {
    border-color: #222;
    box-shadow: 0 0 0 3px rgba(34, 34, 34, 0.08);
  }
`;

export const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin: 5px 0 18px;
`;

export const StarButton = styled.button`
  padding: 2px;
  border: none;
  background: transparent;
  color: ${({ $active }) => ($active ? '#f5a623' : '#cccccc')};
  font-size: 30px;
  line-height: 1;
  cursor: pointer;
  transition:
    color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    color: #f5a623;
    transform: scale(1.12);
  }

  &:focus-visible {
    outline: 2px solid #222;
    outline-offset: 3px;
    border-radius: 4px;
  }

  @media (max-width: 480px) {
    font-size: 27px;
  }
`;

export const ReviewTextarea = styled.textarea`
  display: block;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 13px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  background: #fff;
  color: #333;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.6;
  resize: vertical;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus {
    border-color: #222;
    box-shadow: 0 0 0 3px rgba(34, 34, 34, 0.08);
  }

  &::placeholder {
    color: #999;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    padding: 11px;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  margin-top: 20px;
  padding: 13px;
  border: none;
  border-radius: 8px;
  background: #ff385c;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover:not(:disabled) {
    background: #e31c5f;
    transform: translateY(-1px);
  }

  &:disabled {
    background: #cccccc;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    padding: 12px;
    font-size: 14px;
  }
`;

/* Inline success and error messages */

export const FormMessage = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  margin-top: 16px;
  padding: 12px 14px;
  border: 1px solid
    ${({ $error, $success }) =>
      $error ? '#f2c7c4' : $success ? '#b9dfc5' : '#d7e5f5'};
  border-radius: 9px;
  background: ${({ $error, $success }) =>
    $error ? '#fff5f4' : $success ? '#f1faf4' : '#f4f8fd'};
  color: ${({ $error, $success }) =>
    $error ? '#b42318' : $success ? '#18713b' : '#35658f'};
  font-size: 13px;
  line-height: 1.6;

  span {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 19px;
    height: 19px;
    margin-top: 1px;
    border-radius: 50%;
    background: ${({ $error, $success }) =>
      $error ? '#fce4e2' : $success ? '#d9f1e1' : '#e2edf9'};
    font-size: 12px;
    font-weight: 700;
  }
`;

/* Standalone messages: loading, empty state and API errors */

export const StateCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  max-width: 650px;
  margin: 30px auto 0;
  padding: 30px 24px;
  text-align: center;
  border: 1px solid
    ${({ $variant }) => ($variant === 'error' ? '#f2d4d1' : '#e8e8e8')};
  border-radius: 12px;
  background: ${({ $variant }) => ($variant === 'error' ? '#fff8f7' : '#fafafa')};

  @media (max-width: 480px) {
    padding: 25px 17px;
    margin-top: 22px;
  }
`;

export const StateIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 43px;
  height: 43px;
  margin-bottom: 13px;
  border-radius: 50%;
  background: ${({ $variant }) =>
    $variant === 'error' ? '#fde8e6' : '#eeeeee'};
  color: ${({ $variant }) => ($variant === 'error' ? '#c0392b' : '#555')};
  font-size: 25px;
  font-weight: 500;
`;

export const StateTitle = styled.h3`
  margin: 0 0 7px;
  color: #222;
  font-size: 16px;
  font-weight: 600;
`;

export const StateDescription = styled.p`
  max-width: 390px;
  margin: 0;
  color: #717171;
  font-size: 13px;
  line-height: 1.7;
`;
