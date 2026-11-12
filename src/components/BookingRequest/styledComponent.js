import styled from 'styled-components';

export const RequestsContainer = styled.div`
  width: 100%;
  box-sizing: border-box;
  margin-top: 40px;
  padding: 30px;
  background: #f8f8f8;
  border-radius: 14px;

  @media (max-width: 768px) {
    padding: 22px;
    margin-top: 30px;
  }

  @media (max-width: 480px) {
    padding: 16px;
    margin-top: 24px;
    border-radius: 10px;
  }
`;

export const RequestCard = styled.div`
  width: 100%;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  @media (max-width: 768px) {
    padding: 20px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`;

export const RequestDetails = styled.div`
  p {
    font-size: 14px;
    color: #555;
    margin: 10px 0;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  @media (max-width: 480px) {
    p {
      font-size: 13px;
    }
  }
`;

export const Status = styled.span`
  display: inline-block;
  margin-top: 10px;
`;

export const StatusLabel = styled.span`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 20px;
  background: #fff2dc;
  color: #a66300;
  font-size: 12px;
  font-weight: 700;
  margin-top: 10px;
`;

export const Message = styled.p`
  color: #777;
  font-size: 15px;
  text-align: center;
  padding: 25px 10px;
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 22px;

  button {
    padding: 11px 22px;
    border: none;
    border-radius: 7px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  button:first-child {
    background: #008a05;
    color: #fff;
  }

  button:last-child {
    background: #f1f1f1;
    color: #333;
  }

  button:hover {
    opacity: 0.85;
  }

  @media (max-width: 480px) {
    flex-direction: column;

    button {
      width: 100%;
    }
  }
`;
