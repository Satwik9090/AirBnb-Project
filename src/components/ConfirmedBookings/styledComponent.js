import styled from 'styled-components';

export const ConfirmedBookingsContainer = styled.div`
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

export const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #222;
  margin: 0 0 25px;

  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

export const BookingCard = styled.div`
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

export const BookingInfo = styled.div`
  h3 {
    font-size: 19px;
    color: #222;
    margin: 0 0 16px;
    overflow-wrap: anywhere;
  }

  p {
    font-size: 14px;
    color: #555;
    margin: 10px 0;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  @media (max-width: 480px) {
    h3 {
      font-size: 17px;
    }

    p {
      font-size: 13px;
    }
  }
`;

export const StatusLabel = styled.span`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 20px;
  background: #e5f7eb;
  color: #16803c;
  font-size: 12px;
  font-weight: 700;
  margin-top: 10px;
`;

export const EmptyMessage = styled.p`
  color: #777;
  font-size: 15px;
  text-align: center;
  padding: 25px 10px;
`;
