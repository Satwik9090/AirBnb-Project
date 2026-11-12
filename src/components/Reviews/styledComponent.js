import styled from 'styled-components';

export const ReviewsContainer = styled.section`
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  margin-top: 45px;
  padding: 30px 0;
  border-top: 1px solid #e5e5e5;
  color: #222;

  @media (max-width: 768px) {
    margin-top: 30px;
    padding: 25px 0;
  }

  @media (max-width: 480px) {
    margin-top: 25px;
    padding: 20px 0;
  }
`;

export const ReviewsHeading = styled.h2`
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 25px;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 20px;
    margin-bottom: 20px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
    margin-bottom: 15px;
  }
`;

export const ReviewsList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 35px;
  row-gap: 15px;
  width: 100%;

  @media (max-width: 768px) {
    column-gap: 20px;
    row-gap: 10px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const ReviewCard = styled.div`
  min-width: 0;
  padding: 20px 0;
  border-bottom: 1px solid #eeeeee;
  overflow-wrap: anywhere;

  @media (max-width: 600px) {
    padding: 16px 0;
  }

  @media (max-width: 480px) {
    padding: 14px 0;
  }
`;

export const GuestName = styled.h3`
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 7px;
  overflow-wrap: anywhere;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

export const Rating = styled.p`
  color: #222;
  font-size: 16px;
  letter-spacing: 2px;
  margin: 0 0 12px;

  @media (max-width: 480px) {
    font-size: 15px;
    margin-bottom: 9px;
  }
`;

export const ReviewComment = styled.p`
  color: #555;
  font-size: 14px;
  line-height: 1.7;
  margin: 0 0 10px;
  overflow-wrap: anywhere;
  word-break: normal;

  @media (max-width: 480px) {
    font-size: 13px;
    line-height: 1.6;
  }
`;

export const ReviewDate = styled.p`
  color: #888;
  font-size: 12px;
  margin: 0;

  @media (max-width: 480px) {
    font-size: 11px;
  }
`;

export const EmptyMessage = styled.p`
  color: #717171;
  font-size: 14px;
  line-height: 1.6;
  margin-top: 15px;

  @media (max-width: 480px) {
    font-size: 13px;
  }
`;
