import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

// Main page container
export const LoginFormContainer = styled.div`
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: clamp(12px, 4vw, 40px);
  background: #f7f7f7;
`;

// Login and signup form
export const FormContainer = styled.form`
  width: 100%;
  max-width: 440px;
  padding: clamp(22px, 5vw, 40px);
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08);

  h1 {
    font-size: clamp(22px, 4vw, 28px);
    font-weight: 700;
    color: #222222;
    margin: 0 0 30px;
    text-align: center;
    line-height: 1.3;
  }

  > div {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
  }

  label {
    font-size: clamp(13px, 1.5vw, 15px);
    font-weight: 600;
    color: #484848;
    margin-bottom: 8px;
  }

  input {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 14px 16px;
    border: 1px solid #b0b0b0;
    border-radius: 10px;
    font-size: 15px;
    color: #222222;
    outline: none;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;

    &::placeholder {
      color: #999999;
    }

    &:focus {
      border-color: #ff385c;
      box-shadow: 0 0 0 3px rgba(255, 56, 92, 0.12);
    }
  }

  > p {
    text-align: center;
    font-size: clamp(12px, 1.5vw, 14px);
    color: #717171;
    margin: 24px 0 0;
    line-height: 1.6;
  }

  > p button {
    border: none;
    background: none;
    color: #ff385c;
    font-size: inherit;
    font-weight: 700;
    cursor: pointer;
    margin-left: 5px;

    &:hover {
      text-decoration: underline;
    }
  }

  /* Extra small devices */
  @media (max-width: 360px) {
    padding: 22px 16px;
    border-radius: 12px;

    h1 {
      margin-bottom: 22px;
    }

    input {
      padding: 12px;
      font-size: 14px;
    }
  }

  /* Small devices */
  @media (min-width: 361px) and (max-width: 575px) {
    max-width: 400px;
  }

  /* Tablets */
  @media (min-width: 576px) and (max-width: 767px) {
    max-width: 420px;
  }

  /* Large tablets and small laptops */
  @media (min-width: 768px) and (max-width: 991px) {
    max-width: 440px;
  }

  /* Laptops and desktops */
  @media (min-width: 992px) and (max-width: 1199px) {
    max-width: 440px;
  }

  /* Extra large screens */
  @media (min-width: 1200px) {
    max-width: 460px;
    padding: 42px;
  }
`;

export const LoginHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 30px;
  width: 100%;

  @media (max-width: 360px) {
    gap: 8px;
  }
`;

export const AirbnbLogo = styled.img`
  width: clamp(35px, 8vw, 48px);
  height: auto;
  object-fit: contain;
  flex-shrink: 0;
`;

export const LoginHeading = styled.h1`
  font-size: clamp(22px, 4vw, 28px);
  font-weight: 700;
  color: #222222;
  margin: 0;
  text-align: center;
`;

export const InputField = styled.input`
  width: 100%;
  height: 50px;
  box-sizing: border-box;
  padding: 0 16px;
  font-size: 15px;
  font-family: inherit;
  color: #222222;

  /* Airbnb-inspired appearance */
  background-color: #ffffff;
  border: 1px solid #dddddd;
  border-radius: 10px;

  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &::placeholder {
    color: #999999;
  }

  &:hover {
    border-color: #b0b0b0;
  }

  &:focus {
    border-color: #ff385c;
    box-shadow: 0 0 0 3px rgba(255, 56, 92, 0.1);
  }

  &:disabled {
    background-color: #f7f7f7;
    cursor: not-allowed;
    opacity: 0.7;
  }

  @media (max-width: 360px) {
    height: 46px;
    font-size: 14px;
    padding: 0 12px;
  }
`;

// Submit button
export const LoginButton = styled.button`
  width: 100%;
  min-height: 48px;
  padding: 14px 16px;
  margin-top: 8px;
  border: none;
  border-radius: 10px;

  background: linear-gradient(90deg, #ff385c, #e61e4d);
  color: #ffffff;

  font-size: 16px;
  font-weight: 700;

  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s,
    opacity 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 14px rgba(255, 56, 92, 0.3);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 3px solid rgba(255, 56, 92, 0.3);
    outline-offset: 3px;
  }

  @media (max-width: 360px) {
    font-size: 14px;
    min-height: 44px;
  }

  @media (min-width: 1200px) {
    min-height: 52px;
  }
`;

// Error message
export const ErrorMessage = styled.p`
  color: #d93025;
  background: #fff0f0;
  border: 1px solid #ffd6d6;
  border-radius: 8px;
  padding: 12px;
  margin-top: 16px;
  font-size: 13px;
  text-align: center;
  overflow-wrap: anywhere;
`;

// Loading button content
export const ButtonLoader = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
`;

// Loading spinner
export const Spinner = styled.span`
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;
